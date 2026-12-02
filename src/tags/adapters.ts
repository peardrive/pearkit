import { isTag, makeTag, slugify } from './grammar';
import { dispNorm, LEGACY_EDIT_TAG } from './marks';
import { RATING_ORDER, type Rating } from './registry';
import type { Marks, TagRecord } from './types';

/**
 * Read-time adapters for the stores as they are written TODAY. They exist only until each store
 * writes the record natively (owner decision 2026-11-21: every store migrates; these are
 * transitional). Writes use the new form from day one.
 */

/** A GenBuddy review.json item: `tags` are bare stage-type keys, `route` is the older single-route field, 'edit' is a legacy disposition. */
export interface GenBuddyReviewItem {
  disposition?: string | null;
  tags?: string[] | null;
  route?: string | null;
  viewedAt?: number | null;
  notes?: string | null;
}

const routeTag = (k: string): string | null => (k.includes('/') ? (isTag(k) ? k : null) : makeTag('route', k));

/** GenBuddy review item → Marks. Bare `image_edit` reads as `route/image_edit`; `edit` with no tags reads as Keep + route/image_edit. */
export function fromGenBuddyReview(
  item: GenBuddyReviewItem | null | undefined,
  opts: { at?: number; by?: string } = {},
): Marks {
  const it = item ?? {};
  const m: Marks = { disposition: dispNorm(it.disposition) };
  if (it.viewedAt) m.viewedAt = it.viewedAt;
  if (it.notes) m.notes = it.notes;
  let keys: string[] = [];
  if (Array.isArray(it.tags) && it.tags.length) keys = it.tags;
  else if (it.route) keys = [it.route];
  else if (it.disposition === 'edit') keys = [LEGACY_EDIT_TAG];
  const tags: TagRecord[] = [];
  for (const k of keys) {
    const t = routeTag(k);
    if (!t || tags.some((r) => r.tag === t)) continue;
    const rec: TagRecord = { tag: t, source: 'user' };
    if (opts.by) rec.by = opts.by;
    if (opts.at) rec.at = opts.at;
    tags.push(rec);
  }
  m.tags = tags;
  return m;
}

/** MediaMETA nsfw_level → rating. Owner 2026-11-21: 0 general · 1 questionable · 2 explicit (`sensitive` has no producer yet). */
export function ratingFromMediaMetaLevel(level: number | null | undefined): Rating | null {
  if (level === 0) return 'general';
  if (level === 1) return 'questionable';
  if (level === 2) return 'explicit';
  return null;
}

/** An NSFW boolean (entities, LoRAs, project / session / stage marks) → rating. */
export function ratingFromBoolean(nsfw: boolean | null | undefined): Rating | null {
  if (nsfw === true) return 'explicit';
  if (nsfw === false) return 'general';
  return null;
}

/** CivitAI nsfwLevel bitmask-ish scale (1 none · 2 soft · 4 mature · 8 X · 16 XXX) → rating. */
export function ratingFromCivitaiLevel(level: number | null | undefined): Rating | null {
  if (level == null) return null;
  if (level >= 8) return 'explicit';
  if (level >= 4) return 'questionable';
  if (level >= 2) return 'sensitive';
  return 'general';
}

/** The highest of several ratings: the inherited floor (a stage inside an explicit project is explicit). */
export function maxRating(...ratings: Array<Rating | null | undefined>): Rating | null {
  let best: Rating | null = null;
  for (const r of ratings) if (r && (!best || RATING_ORDER[r] > RATING_ORDER[best])) best = r;
  return best;
}

export function ratingTag(r: Rating | null | undefined): string | null {
  return r ? `rating/${r}` : null;
}

/** MediaMETA's per-file analysis as exported: `[tag, confidence]` pairs (or objects), verdicts, user adds, nsfw_level. */
export interface MediaMetaAnalysis {
  tags?: Array<[string, number] | { tag: string; confidence: number }> | null;
  nsfw_level?: number | null;
  tag_verdicts?: Record<string, number> | null;
  tag_user_adds?: string[] | null;
  by?: string;
  at?: number;
}

/** MediaMETA analysis → Marks: machine tags land in content/, user adds in content/ as user records, the level as a derived rating tag. */
export function fromMediaMeta(a: MediaMetaAnalysis | null | undefined): Marks {
  const x = a ?? {};
  const tags: TagRecord[] = [];
  const verdicts: Record<string, number> = {};
  const content = (t: string) => makeTag('content', t);
  for (const e of x.tags ?? []) {
    const [tag, confidence] = Array.isArray(e) ? e : [e.tag, e.confidence];
    if (!slugify(tag)) continue;
    const rec: TagRecord = { tag: content(tag), source: 'model', confidence };
    if (x.by) rec.by = x.by;
    if (x.at) rec.at = x.at;
    tags.push(rec);
  }
  for (const t of x.tag_user_adds ?? [])
    if (slugify(t)) tags.push({ tag: content(t), source: 'user', ...(x.at ? { at: x.at } : {}) });
  for (const [t, v] of Object.entries(x.tag_verdicts ?? {})) if (slugify(t) && v) verdicts[content(t)] = v;
  const rating = ratingFromMediaMetaLevel(x.nsfw_level);
  if (rating) tags.push({ tag: `rating/${rating}`, source: 'derived', by: 'mediameta' });
  const m: Marks = { tags };
  if (Object.keys(verdicts).length) m.verdicts = verdicts;
  return m;
}

/** lora-manager's derived family → 'family/<group>/<family>' ('family/<group>' when they coincide or family is missing). */
export function familyTag(group: string | null | undefined, family?: string | null): string | null {
  const g = slugify(group ?? '');
  if (!g) return null;
  const f = slugify(family ?? '');
  return f && f !== g ? `family/${g}/${f}` : `family/${g}`;
}

/** A PearDrive `.pearmeta/photos/<year>.json` entry: `k` kind, user `tags`. */
export function fromPearDrivePhoto(p: { k?: string | null; tags?: string[] | null } | null | undefined): Marks {
  const tags: TagRecord[] = [];
  if (p?.k && slugify(p.k)) tags.push({ tag: makeTag('kind', p.k), source: 'derived', by: 'peardrive' });
  for (const t of p?.tags ?? []) if (slugify(t)) tags.push({ tag: makeTag('user', t), source: 'user' });
  return { tags };
}
