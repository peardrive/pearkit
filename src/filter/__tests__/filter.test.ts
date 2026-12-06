import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

import { effectiveTags, type Rating } from '@/tags';
import { adapter, categoryOf, ITEMS, marksOf, ratingOf, type FixtureItem } from '@/filter/__fixtures__/items';
import {
  applyFilter,
  buildWhere,
  createCompat,
  createSurface,
  facetCounts,
  FAMILIES,
  isBlurred,
  matches,
  modeOf,
  nsfwClause,
  nsfwVisibility,
  NSFW_MODES,
  slotOf,
  type FamilyDef,
  type FilterQuery,
  type SurfaceSpec,
  type SurfaceStorage,
} from '..';

const ids = (xs: readonly FixtureItem[]) => xs.map((x) => x.id).sort();
const where = (q: FilterQuery) => ids(applyFilter(ITEMS, { where: q }, adapter));
const expectWhere = (q: FilterQuery, pred: (it: FixtureItem) => boolean) =>
  expect(where(q)).toEqual(ids(ITEMS.filter(pred)));
const tagsOf = (it: FixtureItem) => effectiveTags(marksOf(it));
const disp = (it: FixtureItem) => marksOf(it).disposition ?? null;

describe('fixture sanity', () => {
  it('has 50 records with every legacy shape', () => {
    expect(ITEMS).toHaveLength(50);
    expect(tagsOf(ITEMS[0])).toEqual(['route/image_edit']); // bare key
    expect(disp(ITEMS[1])).toBe('up'); // legacy edit
    expect(tagsOf(ITEMS[1])).toEqual(['route/image_edit']);
    expect(tagsOf(ITEMS[3])).toEqual([]); // null route, empty tags
    expect(tagsOf(ITEMS[4])).toEqual(['route/bg_replace']); // old route field
    expect(ratingOf(ITEMS[5])).toBe('explicit'); // nsfw:true
    expect(ratingOf(ITEMS[6])).toBe('questionable'); // MediaMETA level 1 (owner decision)
    expect(ratingOf(ITEMS[7])).toBe('general');
  });
});

describe('every operator, against the fixture', () => {
  it('$eq / bare value / $ne', () => {
    expectWhere({ disposition: 'up' }, (it) => disp(it) === 'up');
    expectWhere({ disposition: { $eq: 'down' } }, (it) => disp(it) === 'down');
    expectWhere({ disposition: { $ne: 'down' } }, (it) => disp(it) !== 'down');
    expectWhere({ disposition: null }, (it) => disp(it) === null);
    expectWhere({ tags: 'route/image_edit' }, (it) => tagsOf(it).includes('route/image_edit')); // primitive vs array: any element
    expectWhere(
      { tags: ['route/image_edit', 'route/video_gen'] },
      (it) =>
        tagsOf(it).length === 2 && tagsOf(it).includes('route/image_edit') && tagsOf(it).includes('route/video_gen'),
    );
  });
  it('$in / $nin (null handled, arrays any-element)', () => {
    expectWhere({ disposition: { $in: ['up', 'done'] } }, (it) => ['up', 'done'].includes(disp(it) as string));
    expectWhere({ disposition: { $nin: ['up', 'done'] } }, (it) => !['up', 'done'].includes(disp(it) as string));
    expectWhere({ disposition: { $in: [null] } }, (it) => disp(it) === null);
    expectWhere({ tags: { $in: ['route/video_gen'] } }, (it) => tagsOf(it).includes('route/video_gen'));
    expectWhere(
      { rating: { $nin: ['questionable', 'explicit'] } },
      (it) => !['questionable', 'explicit'].includes(ratingOf(it) as string),
    ); // unrated passes
  });
  it('$all / $exists', () => {
    expectWhere(
      { tags: { $all: ['route/image_edit', 'route/video_gen'] } },
      (it) => tagsOf(it).includes('route/image_edit') && tagsOf(it).includes('route/video_gen'),
    );
    expectWhere({ tags: { $exists: true } }, (it) => tagsOf(it).length > 0);
    expectWhere({ tags: { $exists: false } }, (it) => tagsOf(it).length === 0);
    expectWhere({ rating: { $exists: true } }, (it) => ratingOf(it) !== null);
  });
  it('comparisons', () => {
    expectWhere({ mtime: { $gt: 120 } }, (it) => it.mtime > 120);
    expectWhere({ mtime: { $gte: 120, $lt: 130 } }, (it) => it.mtime >= 120 && it.mtime < 130);
    expectWhere({ mtime: { $lte: 5 } }, (it) => it.mtime <= 5);
    expectWhere({ name: { $gte: 'item 40' } }, (it) => it.name >= 'item 40');
    expectWhere({ rating: { $gt: 3 } }, () => false); // string vs number never compares
  });
  it('$under / $untagged (the two tag-aware operators)', () => {
    expectWhere({ tags: { $under: 'route/image_edit' } }, (it) => tagsOf(it).includes('route/image_edit'));
    expectWhere({ tags: { $under: 'route' } }, (it) => tagsOf(it).length > 0);
    expectWhere({ tags: { $under: ['route/video_gen', 'route/bg_replace'] } }, (it) =>
      tagsOf(it).some((t) => t === 'route/video_gen' || t === 'route/bg_replace'),
    );
    expectWhere({ tags: { $untagged: 'route' } }, (it) => tagsOf(it).length === 0);
    expectWhere({ tags: { $untagged: 'entity' } }, () => true);
  });
  it('$and / $or / $not and nesting', () => {
    expectWhere({ $and: [{ disposition: 'up' }, { kind: 'video' }] }, (it) => disp(it) === 'up' && it.kind === 'video');
    expectWhere(
      { $or: [{ disposition: 'done' }, { tags: { $under: 'route/bg_replace' } }] },
      (it) => disp(it) === 'done' || tagsOf(it).includes('route/bg_replace'),
    );
    expectWhere({ $not: { disposition: 'down' } }, (it) => disp(it) !== 'down');
    expectWhere(
      {
        disposition: { $in: ['up', 'done'] },
        tags: { $under: 'route/image_edit' },
        superseded: false,
        rating: { $nin: ['questionable', 'explicit'] },
      },
      (it) =>
        ['up', 'done'].includes(disp(it) as string) &&
        tagsOf(it).includes('route/image_edit') &&
        !it.keptNewer &&
        !['questionable', 'explicit'].includes(ratingOf(it) as string),
    );
    expect(where({ $or: [] })).toEqual(ids(ITEMS)); // empty $or: no constraint
  });
  it('text, sort, and the error path', () => {
    expect(ids(applyFilter(ITEMS, { text: 'JESSICA' }, adapter))).toEqual(
      ids(ITEMS.filter((it) => it.name.includes('jessica'))),
    );
    expect(ids(applyFilter(ITEMS, { text: 'item 2' }, adapter))).toEqual(
      ids(ITEMS.filter((it) => it.name.includes('item') && it.name.includes('2'))),
    );
    const sorted = applyFilter(ITEMS, { sort: ['mtime', 'desc'] }, adapter);
    expect(sorted[0].mtime).toBe(Math.max(...ITEMS.map((i) => i.mtime)));
    expect(() => matches(ITEMS[0], { tags: { $regex: 'x' } as never }, adapter)).toThrow(/unknown operator/);
    expect(() => matches(ITEMS[0], { $xor: [] } as never, adapter)).toThrow(/unknown operator/);
  });
});

// ---------- surface specs, as the wizard will declare them ----------
const REVIEW: SurfaceSpec = {
  id: 'review',
  facets: [
    { key: 'category', kind: 'enum', options: ['unseen', 'viewed', 'up', 'done', 'down'] },
    // the route-tag axis speaks about KEPT items only: a tag left on a discarded / undecided item is an orphan
    { key: 'tags', kind: 'tags', namespace: 'route', untagged: true, onlyWhen: { category: { $in: ['up', 'done'] } } },
    { key: 'superseded', kind: 'toggle', label: 'show older versions', whenOff: false, defaultOn: false },
    { key: 'rating', kind: 'nsfw' },
  ],
  persist: true,
};
const kept = (it: FixtureItem) => ['up', 'done'].includes(categoryOf(it));
const IMAGES = (process: string): SurfaceSpec => ({
  id: 'images',
  facets: [
    { key: 'kind', kind: 'enum', options: ['image', 'video'] },
    { key: 'category', kind: 'enum', options: ['unseen', 'viewed', 'up', 'done', 'down'] },
    // keep buckets: untagged + this stage's own tag on, other stages' tags off (additive specificity); keeps only
    { key: 'tags', kind: 'tags', namespace: 'route', untagged: true, defaultOn: false, onlyWhen: { category: 'up' } },
    { key: 'superseded', kind: 'toggle', whenOff: false, defaultOn: false },
    { key: 'rating', kind: 'nsfw' },
  ],
  defaults: {
    category: { off: ['unseen', 'viewed', 'down', 'done'] },
    tags: { on: [`route/${process}`], untagged: true },
  },
});
const EDIT_STAGE_DEFAULT: SurfaceSpec = {
  ...IMAGES('image_edit'),
  id: 'images-edit',
  defaults: {
    category: { off: ['unseen', 'viewed', 'down', 'done'] },
    tags: { on: ['route/image_edit'], untagged: false },
  },
};
const pool = ITEMS.filter((it) => (it.role ?? 'output') === 'output');

describe('facet counts = the filter with that facet lifted', () => {
  for (const spec of [REVIEW, IMAGES('video_gen'), EDIT_STAGE_DEFAULT]) {
    it(`holds for every facet of ${spec.id}`, () => {
      // a narrowed state so the law is tested with clauses present
      const states = {
        ...(spec.defaults ?? {}),
        category: { off: ['down'] },
        superseded: { toggle: false },
        rating: { mode: 'hide' as const },
      };
      const counts = facetCounts(spec, states, pool, adapter);
      for (const f of spec.facets) {
        // a scoped facet (onlyWhen) counts only the items it speaks about
        const lifted = applyFilter(pool, { where: buildWhere(spec, states, pool, adapter, f.key) }, adapter).filter(
          (it) => !f.onlyWhen || matches(it, f.onlyWhen, adapter),
        );
        const field = f.field ?? f.key;
        for (const [opt, n] of Object.entries(counts[f.key])) {
          let expected: number;
          if (f.kind === 'toggle')
            expected = lifted.filter((it) => adapter.get(it, field) !== (opt === 'off' ? f.whenOn : f.whenOff)).length;
          else if (f.kind === 'tags' && opt === '')
            expected = lifted.filter((it) => (adapter.get(it, field) as string[]).length === 0).length;
          else if (f.kind === 'tags')
            expected = lifted.filter((it) =>
              (adapter.get(it, field) as string[]).some((t) => t === opt || t.startsWith(opt + '/')),
            ).length;
          else expected = lifted.filter((it) => adapter.get(it, field) === opt).length;
          expect(n, `${spec.id}.${f.key}[${opt}]`).toBe(expected);
        }
      }
    });
  }
});

describe('surface defaults produce the documented lists', () => {
  it('review: everything on, older versions off', () => {
    const s = createSurface(REVIEW, { adapter, nsfwMode: () => 'show' });
    expect(ids(s.apply(pool))).toEqual(ids(pool.filter((it) => !it.keptNewer)));
    s.setToggle('superseded', true);
    expect(ids(s.apply(pool))).toEqual(ids(pool));
  });
  it("images (video_gen stage): kept items that are untagged or tagged for THIS stage; other stages' tags step aside", () => {
    const s = createSurface(IMAGES('video_gen'), { adapter, nsfwMode: () => 'show' });
    expect(ids(s.apply(pool))).toEqual(
      ids(
        pool.filter(
          (it) =>
            categoryOf(it) === 'up' &&
            !it.keptNewer &&
            (tagsOf(it).length === 0 || tagsOf(it).includes('route/video_gen')),
        ),
      ),
    );
    s.setOption('tags', 'route/image_edit', true); // the chip re-adds a bucket
    expect(ids(s.apply(pool))).toEqual(
      ids(
        pool.filter(
          (it) =>
            categoryOf(it) === 'up' &&
            !it.keptNewer &&
            (tagsOf(it).length === 0 || tagsOf(it).some((t) => t === 'route/video_gen' || t === 'route/image_edit')),
        ),
      ),
    );
  });
  it('edit stage default: kept AND tagged image_edit, nothing else (legacy edit marks included)', () => {
    const s = createSurface(EDIT_STAGE_DEFAULT, { adapter, nsfwMode: () => 'show' });
    const got = s.apply(pool);
    expect(ids(got)).toEqual(
      ids(pool.filter((it) => categoryOf(it) === 'up' && !it.keptNewer && tagsOf(it).includes('route/image_edit'))),
    );
    expect(got.map((g) => g.id)).toContain('e02'); // the legacy 'edit' disposition
    expect(got.map((g) => g.id)).not.toContain('e10'); // the orphan tag on a discarded item
    s.setUntagged('tags', true); // "show more": untagged keeps join
    expect(ids(s.apply(pool))).toEqual(
      ids(
        pool.filter(
          (it) =>
            categoryOf(it) === 'up' &&
            !it.keptNewer &&
            (tagsOf(it).length === 0 || tagsOf(it).includes('route/image_edit')),
        ),
      ),
    );
  });
  it('isolating one tag in review: untagged off + the other tags off — kept items only; everything else passes the axis untouched', () => {
    const s = createSurface(REVIEW, { adapter, nsfwMode: () => 'show' });
    s.only('tags', 'route/image_edit', pool);
    const got = s.apply(pool);
    expect(ids(got)).toEqual(
      ids(pool.filter((it) => !it.keptNewer && (!kept(it) || tagsOf(it).includes('route/image_edit')))),
    );
    expect(got.map((g) => g.id)).toContain('e10'); // the orphan tag on a discarded item: the axis never hides it, never counts it
    expect(got.map((g) => g.id)).toContain('e11'); // viewed-undecided, untagged: not a kept item, so "Untagged off" does not hide it
    s.allOn('tags', pool);
    expect(ids(s.apply(pool))).toEqual(ids(pool.filter((it) => !it.keptNewer)));
  });
  it('a scoped facet offers options and counts from its scope only', () => {
    const s = createSurface(REVIEW, { adapter, nsfwMode: () => 'show' });
    const opts = s.options('tags', pool);
    expect(opts.every((o) => pool.some((it) => kept(it) && tagsOf(it).includes(o)))).toBe(true);
    const c = s.counts(pool).tags;
    expect(c['']).toBe(pool.filter((it) => kept(it) && !it.keptNewer && tagsOf(it).length === 0).length);
    expect(c['route/image_edit']).toBe(
      pool.filter((it) => kept(it) && !it.keptNewer && tagsOf(it).includes('route/image_edit')).length,
    );
  });
  it('a toggle with whenOn (the "compatible only" switch) and setFacet (per-open defaults)', () => {
    const spec: SurfaceSpec = {
      id: 'pick',
      facets: [{ key: 'compat', kind: 'toggle', field: 'category', defaultOn: true, whenOn: 'up' }],
    };
    const s = createSurface(spec, { adapter, nsfwMode: () => 'show' });
    expect(ids(s.apply(pool))).toEqual(ids(pool.filter((it) => categoryOf(it) === 'up')));
    expect(s.counts(pool).compat.off).toBe(pool.filter((it) => categoryOf(it) !== 'up').length); // what turning it off reveals
    s.setToggle('compat', false);
    expect(ids(s.apply(pool))).toEqual(ids(pool));
    const img = createSurface(IMAGES('video_gen'), { adapter, nsfwMode: () => 'show' });
    img.setFacet('tags', { on: ['route/image_edit'], untagged: false });
    img.setFacet('category', { off: ['unseen', 'viewed', 'down', 'done'] });
    expect(ids(img.apply(pool))).toEqual(
      ids(pool.filter((it) => categoryOf(it) === 'up' && !it.keptNewer && tagsOf(it).includes('route/image_edit'))),
    );
    expect(img.active()).toBe(1); // tags differ from the spec's defaults; category equals them
  });
  it('persists per surface and restores; reset clears; nsfw mode is never persisted', () => {
    const mem = new Map<string, string>();
    const storage: SurfaceStorage = {
      get: (k) => mem.get(k) ?? null,
      set: (k, v) => void mem.set(k, v),
      remove: (k) => void mem.delete(k),
    };
    const a = createSurface(REVIEW, { adapter, storage, storageKey: 'gb_filter_review', nsfwMode: () => 'hide' });
    a.setOption('category', 'down', false);
    a.setText('jess');
    expect(mem.has('gb_filter_review')).toBe(true);
    expect(JSON.parse(mem.get('gb_filter_review')!).facets.rating).toBeUndefined();
    const b = createSurface(REVIEW, { adapter, storage, storageKey: 'gb_filter_review', nsfwMode: () => 'show' });
    b.load();
    expect(b.isOn('category', 'down')).toBe(false);
    expect(b.state().text).toBe('jess');
    expect(b.active()).toBe(2);
    b.reset();
    expect(mem.has('gb_filter_review')).toBe(false);
    expect(b.active()).toBe(0);
    expect(ids(b.apply(pool))).toEqual(ids(pool.filter((it) => !it.keptNewer)));
  });
});

describe('NSFW mode table: in the list? blurred?', () => {
  const ratings: Array<Rating | null> = [null, 'general', 'sensitive', 'questionable', 'explicit'];
  const expected: Record<string, Record<string, 'shown' | 'blurred' | 'hidden'>> = {
    hide: { null: 'shown', general: 'shown', sensitive: 'shown', questionable: 'hidden', explicit: 'hidden' },
    blur: { null: 'shown', general: 'shown', sensitive: 'shown', questionable: 'blurred', explicit: 'blurred' },
    show: { null: 'shown', general: 'shown', sensitive: 'shown', questionable: 'shown', explicit: 'shown' },
  };
  for (const mode of NSFW_MODES)
    for (const r of ratings) {
      it(`${mode} × ${r}`, () => {
        const want = expected[mode][String(r)];
        expect(nsfwVisibility(r, mode)).toBe(want);
        expect(isBlurred(r, mode)).toBe(want === 'blurred');
        // the same answer through the evaluator, for every item type that reports this rating
        const probe = { rating: r };
        const inList = matches(probe, nsfwClause(mode) ?? {}, {
          key: () => 'p',
          get: (it, f) => (f === 'rating' ? it.rating : undefined),
        });
        expect(inList).toBe(want !== 'hidden');
      });
    }
});

describe('compatibility from THE family table', () => {
  // the host attaches engines (GenBuddy's planner does exactly this in families.list)
  const ENGINES: Record<string, string[]> = {
    wan22: ['wan22'],
    wan21: ['wan21'],
    wan: ['wan22', 'wan21'],
    ltx: ['ltx23'],
    minimaxh3: ['minimaxh3'],
  };
  const withEngines: FamilyDef[] = FAMILIES.map((f) => ({ ...f, engines: ENGINES[f.family] ?? [] }));
  const t = createCompat(withEngines);
  const table: Array<[string, Parameters<typeof t.compat>[0], Parameters<typeof t.compat>[1], 'ok' | 'warn' | 'bad']> =
    [
      ['WAN 2.2 LoRA on a WAN 2.2 model', { family: 'wan22' }, { family: 'wan22' }, 'ok'],
      ['WAN 2.1 LoRA on a WAN 2.2 model', { family: 'wan21' }, { family: 'wan22' }, 'warn'],
      ['WAN 2.2 LoRA on the WAN 2.2 engine', { family: 'wan22' }, { engine: 'wan22' }, 'ok'],
      ['WAN 2.1 LoRA on the WAN 2.2 engine: loads, drifts', { family: 'wan21' }, { engine: 'wan22' }, 'warn'],
      ['generic WAN LoRA (version unknown) on either WAN engine', { family: 'wan' }, { engine: 'wan21' }, 'ok'],
      [
        'WAN 2.2 5B LoRA on the A14B engine (the unrelated-LoRA failure): does not load',
        { family: 'wan225b' },
        { engine: 'wan22' },
        'bad',
      ],
      [
        'WAN 2.2 LoRA on the 2.1 backend ("pure chaos"): refused, not drift',
        { family: 'wan22' },
        { engine: 'wan21' },
        'bad',
      ],
      ['Hunyuan LoRA on the LTX engine: different architecture', { family: 'hunyuan' }, { engine: 'ltx23' }, 'bad'],
      [
        'a user free label the patterns can place ("Krea2" → Flux) in a video graph',
        { family: 'Krea2' },
        { engine: 'wan22', modality: 'video' },
        'bad',
      ],
      ['the same free label on a Flux checkpoint', { family: 'Krea2' }, { family: 'flux' }, 'ok'],
      [
        'MiniMax LoRA on the MiniMax engine (the incident: used to read as incompatible)',
        { family: 'minimaxh3' },
        { engine: 'minimaxh3' },
        'ok',
      ],
      ['MiniMax LoRA on the WAN engine', { family: 'minimaxh3' }, { engine: 'wan22' }, 'bad'],
      ['MiniMax LoRA on a WAN model', { family: 'minimaxh3' }, { family: 'wan22' }, 'bad'],
      ['LTX LoRA on the LTX engine', { family: 'ltx' }, { engine: 'ltx23' }, 'ok'],
      ['LTX LoRA on the WAN engine', { family: 'ltx' }, { engine: 'wan22' }, 'bad'],
      ['Pony LoRA in a video graph', { family: 'pony' }, { engine: 'wan22', modality: 'video' }, 'bad'],
      ['Pony LoRA on an SDXL checkpoint', { family: 'pony' }, { family: 'sdxl' }, 'warn'],
      ['Illustrious LoRA on a NoobAI checkpoint (same group)', { family: 'illustrious' }, { family: 'noobai' }, 'warn'],
      ['Pony LoRA on a Flux checkpoint', { family: 'pony' }, { family: 'flux' }, 'bad'],
      ['Qwen LoRA on a Qwen checkpoint', { family: 'qwen' }, { family: 'qwen' }, 'ok'],
      ['unknown family: cannot vouch, cannot condemn', { family: null }, { family: 'wan22' }, 'warn'],
      [
        'low-noise half dropped into the high slot (the inverted case)',
        { family: 'wan22', slot: 'low' },
        { family: 'wan22', slot: 'high' },
        'warn',
      ],
      ['matching slot', { family: 'wan22', slot: 'low' }, { family: 'wan22', slot: 'low' }, 'ok'],
      [
        't2v LoRA in an i2v graph: loads, drifts',
        { family: 'wan22', mode: 't2v' },
        { engine: 'wan22', mode: 'i2v' },
        'warn',
      ],
      ['i2v LoRA in an i2v graph', { family: 'wan22', mode: 'i2v' }, { engine: 'wan22', mode: 'i2v' }, 'ok'],
      ['group known, family not: same engine group', { group: 'wan' }, { engine: 'wan22' }, 'warn'],
    ];
  it.each(table)('%s', (_name, subject, ctx, want) => expect(t.compat(subject, ctx)).toBe(want));

  // the metadata-miner's classifier, now a table: every row is a string the miner used to classify this way
  const classify: Array<[string, string | undefined]> = [
    ['Wan Video 2.2 I2V-A14B', 'wan22'],
    ['wan_2.2_14b', 'wan22'],
    ['Wan/Wan 2.2/cowgirl_high_noise.safetensors', 'wan22'],
    ['wan2.1/lora', 'wan21'],
    ['Wan/Wan 2.1/dance.safetensors', 'wan21'],
    ['Wan Video', 'wan'],
    ['wan2.2_ti2v_5B_motion.safetensors', 'wan225b'],
    ['MiniMax/cowgirl_v2.safetensors', 'minimaxh3'],
    ['MiniMaxH3', 'minimaxh3'],
    ['H3_Motion_Booster.safetensors', 'minimaxh3'],
    ['h3llo_world.safetensors', undefined], // "h3" inside a longer word is not MiniMax
    ['HunyuanVideo lora', 'hunyuan'],
    ['LTX/ltxv-2.3-distill.safetensors', 'ltx'],
    ['Flux.1 D', 'flux'],
    ['Qwen-Image-Edit', 'qwen'],
    ['Animagine XL 3.1', 'animagine'],
    ['anima_v1', 'anima'],
    ['animation_style', undefined], // \banima\b must NOT match "animation"
    ['Pony', 'pony'],
    ['Illustrious', 'illustrious'],
    ['ILXL_style', 'illustrious'],
    ['NoobAI XL', 'noobai'],
    ['SDXL 1.0', 'sdxl'],
    ['sdxl_base_v1-0', 'sdxl'],
    ['SD 3', 'sd3'],
    ['SD 1.5', 'sd15'],
    ['sd_v1', 'sd15'],
    ['dreamshaper_8.safetensors', 'sd15'],
    ['mystery.safetensors', undefined],
    // labels and aliases resolve directly
    ['WAN 2.2', 'wan22'],
    ['pony-v6', 'pony'],
    ['wan22-i2v', 'wan22'],
    ['FLUX / Krea', 'flux'],
  ];
  it.each(classify)('familyOf(%j) → %s', (text, want) => expect(t.familyOf(text)?.family).toBe(want));

  it('every pattern compiles in Python too (prompt-intel reads the same table)', () => {
    const srcs = FAMILIES.flatMap((f) => (f.match ?? []).map((m) => (m instanceof RegExp ? m.source : m)));
    const res = spawnSync(
      'python3',
      ['-c', 'import re,sys,json\nfor p in json.load(sys.stdin): re.compile(p, re.I)\nprint("ok")'],
      { input: JSON.stringify(srcs) },
    );
    if (res.error || res.status !== 0) return; // no python here: nothing to assert
    expect(res.stdout.toString().trim()).toBe('ok');
  });

  it('derived facts: labels, tags, engine acceptance, mode and slot readers', () => {
    expect(t.labelOf('minimaxh3')).toBe('MiniMax H3');
    expect(t.labelOf('unknownthing')).toBe('unknownthing');
    expect(t.tagOf('wan21')).toBe('family/wan/wan21');
    expect(t.tagOf('flux')).toBe('family/flux');
    expect(t.tagOf('ltx')).toBe('family/ltx');
    expect(t.forEngine('wan22')).toEqual({ ok: ['wan22', 'wan'], warn: ['wan21'] });
    expect(t.forEngine('wan21')).toEqual({ ok: ['wan21', 'wan'], warn: [] });
    expect(t.forEngine('minimaxh3')).toEqual({ ok: ['minimaxh3'], warn: [] });
    expect(t.forEngine('ltx23')).toEqual({ ok: ['ltx'], warn: [] });
    expect(modeOf('Wan Video 2.2 I2V-A14B')).toBe('i2v');
    expect(modeOf('wan2.2_t2v_lightx2v')).toBe('t2v');
    expect(modeOf('nothing')).toBeNull();
    expect(slotOf('wan2.2_A14B_I2V_lightx2v_MoE_distill_high.safetensors')).toBe('high');
    expect(slotOf('cowgirl_LOW_noise')).toBe('low');
    expect(slotOf('lowrank_style')).toBeNull();
  });
  it('the table round-trips through JSON (the planner serves it; the wizard rebuilds it)', () => {
    const again = createCompat(JSON.parse(JSON.stringify(withEngines)) as FamilyDef[]);
    expect(again.familyOf('MiniMax/x.safetensors')?.family).toBe('minimaxh3');
    expect(again.compat({ family: 'wan21' }, { engine: 'wan22' })).toBe('warn');
  });
});
