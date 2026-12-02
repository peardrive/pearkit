# Tags and filters

One tag model and one filter model, for every app. A movie player is a GUI over `{"tags":{"$under":"kind/movie"}}`; GenBuddy's review is a GUI over `kind/image` and `kind/video` with its own facets. Both modules are headless: no DOM, no React, no storage of their own. The host supplies item keys, adapters and persistence. Plan and audit: GenBuddy's doc _One Tag Model, One Filter_ (2026-11-21).

## pearkit/tags

A tag is one string: `namespace/segment[/segment…]`, lowercase ASCII letters, digits, `_`, `-`, `.`; at least two segments. The first segment is the namespace and must be registered; deeper segments are hierarchy (`entity/character/jessica`). Obsidian's `/` nesting, booru's namespaces.

| Namespace  | Kind                | Values                                                                                          |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------- |
| `route/`   | closed, host-served | stage-type keys: `image_edit`, `video_gen`, …                                                   |
| `rating/`  | closed              | `general`, `sensitive`, `questionable`, `explicit` (Danbooru)                                   |
| `kind/`    | closed, extend it   | `image`, `video`, `audio`, `screenshot`, `recording`, `camera`, `saved`, `note`, `document`     |
| `role/`    | closed              | `output`, `intermediate`, `mask`, `poster`, `seed`, `face`, `body`, `outfit`, `angle`, `cutout` |
| `family/`  | closed, host-served | `wan/wan22`, `minimax/minimaxh3`, `ltx`                                                         |
| `entity/`  | closed, host-served | `character/<slug>`, `location/<slug>`, `object/<slug>`, `style/<slug>`                          |
| `project/` | closed, host-served | `<project-slug>` (an association, never containment)                                            |
| `content/` | open                | machine vocabulary (booru tags) with confidence                                                 |
| `user/`    | open                | anything                                                                                        |

_Closed_ means the allowed values come from a registry, not that the tag is read-only. A host-served closed namespace without values accepts any path until the host supplies them (`createTagRegistry({ namespaces: [{ name: 'route', kind: 'closed', values: () => stageTypes }] })`).

**Records and marks.** A tag sits on an item through a record `{ tag, source, confidence?, by?, at? }` with `source` one of `user | model | derived | import`. The human layer on one item is its _marks_: `{ disposition, viewedAt, notes, tags: TagRecord[], verdicts }`. Disposition (`up | done | down`) is a field, not a tag: it has side effects. `dispNorm()` is the one normalizer (`edit` and `keep` read as `up`, `discard` as `down`).

A machine tag is never deleted. A human removes it with a verdict of −1 (`removeTag`), and effective confidence is `clamp(confidence + verdict, 0, 1.5)` (MediaMETA's rule). `effectiveTags(marks)` is what the filter sees.

**Reading today's stores** (transitional, until each store writes the record): `fromGenBuddyReview` (bare `image_edit` → `route/image_edit`, legacy `edit` → Keep + `route/image_edit`), `fromMediaMeta` (`[tag, conf]` → `content/…`, level 0/1/2 → `rating/general|questionable|explicit`), `ratingFromBoolean`, `ratingFromCivitaiLevel`, `maxRating` (the inherited floor), `familyTag`, `fromPearDrivePhoto`.

**Exports** to other people's software: `toXmp` / `fromXmp` (Lightroom's `lr:hierarchicalSubject` with `|` plus `dc:subject` leaves), `toPearmeta` / `fromPearmeta` (MediaMETA pairs plus the verdict layer), `toNip32` / `fromNip32` (a Nostr kind 1985 label event: `L` = namespace, `l` = path, target `e | p | a | r | t`, or a NIP-73 `i` id such as `podcast:item:guid:…`).

## pearkit/filter

A filter is JSON: `{ text?, where?, sort? }`. `where` is the MongoDB subset `$eq $ne $in $nin $all $exists $gt $gte $lt $lte $and $or $not`, plus two tag operators: `$under` (any tag at or below a path) and `$untagged` (no tag in a namespace). A bare value means `$eq`; a primitive against an array field matches any element.

```json
{
  "text": "jessica",
  "where": {
    "disposition": { "$in": ["up", "done"] },
    "tags": { "$under": "route/image_edit" },
    "superseded": false,
    "rating": { "$nin": ["questionable", "explicit"] }
  },
  "sort": ["mtime", "desc"]
}
```

Fields come from an **adapter**, registered once per item type: `{ key(item), get(item, field), text?(item) }`. The evaluator never reads an item's own shape. `applyFilter(items, filter, adapter)` is array in, array out, and never scans another list per item: adapters that need a join read an index rebuilt only when its source array is replaced.

**Facets as data.** A surface is a spec: `{ id, facets, defaults, persist }`. Facet kinds: `enum` (options on unless turned off, or off unless turned on with `defaultOn: false`), `tags` (one chip per tag in a namespace plus an _untagged_ bucket), `toggle` (`whenOff`: a clause applied while off, e.g. `superseded: false`; `whenOn`: one applied while on, e.g. `verdict: 'ok'` for a "compatible only" switch), `nsfw` (reads the global mode). A facet with `onlyWhen` (a query) speaks about those items only: the others pass it untouched, its options come from them and its counts tally them — GenBuddy's route-tag axis is for kept items, so a tag left on a discarded item never hides or counts. `facetCounts` runs the evaluator once per facet with that facet's own clause removed, so a chip's count always answers "how many if I turn this on". `setFacet(key, state)` replaces one facet's state for a host's per-open defaults.

**NSFW is a facet.** `hide` removes `questionable` and `explicit`; `blur` keeps them and `isBlurred()` says which tiles blur; `show` does nothing. `sensitive` is never gated. An unrated item passes every mode.

**Compatibility is a derived field** from THE family table, `FAMILIES` in `filter/families.ts` (family, label, group, modality, version, slots, aliases, match patterns). A host attaches the one thing only it knows, which engines run each family, and serves the result (GenBuddy: the planner's `families.list`). `createCompat(families)` then answers everything: `compat(subject, ctx)` → `ok | warn | bad` (same family ok, same group warn: a WAN 2.1 LoRA on a 2.2 model loads and drifts; different group bad; modality mismatch bad; unknown warn; wrong slot or wrong i2v/t2v mode warn), `familyOf(nameOrPath)` (labels, aliases, then the patterns in table order; replaces every folder and filename regex), `labelOf`, `tagOf`, `forEngine(engine)` → the ok and warn family lists. The patterns are regex source strings in the subset JavaScript and Python share, so prompt-intel compiles the same table with `re`. `modeOf(text)` and `slotOf(text)` read a LoRA's i2v/t2v mode and WAN 2.2 high/low slot from any text, one rule each.

**A surface in code.**

```ts
const review = createSurface(REVIEW_SPEC, {
  adapter: outputAdapter,
  storage: localStorageAdapter,
  storageKey: 'gb_filter_review',
  nsfwMode: () => settings.nsfw,
});
review.load();
review.toggleOption('tags', 'route/image_edit');
const shown = review.apply(items);
const counts = review.counts(items); // { tags: { 'route/image_edit': 18, '': 48 }, category: {...}, superseded: { on: 4 } }
```

Selection is not the filter's business: a surface hides, it never selects or deselects (owner law, 2026-11-21).

## Tests

`npx vitest run --project unit`: the grammar (accept and reject), the registry, verdict arithmetic, every operator against a 50-record fixture in today's legacy shapes, the facet-count law for every facet of three surface specs, the documented defaults including the edit-stage default, the NSFW mode table and the compatibility table.
