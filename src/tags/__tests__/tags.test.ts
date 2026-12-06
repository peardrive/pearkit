import { describe, expect, it } from 'vitest';

import {
  addTag,
  ancestors,
  assertTag,
  clearNamespace,
  createTagRegistry,
  dispNorm,
  effectiveConfidence,
  effectiveTags,
  familyTag,
  fromGenBuddyReview,
  fromMediaMeta,
  fromNip32,
  fromPearDrivePhoto,
  fromPearmeta,
  fromXmp,
  hasTagUnder,
  isTag,
  isUnder,
  LEGACY_EDIT_TAG,
  makeTag,
  maxRating,
  normalizeTag,
  parentOf,
  parseTag,
  ratingFromBoolean,
  ratingFromCivitaiLevel,
  ratingFromMediaMetaLevel,
  removeTag,
  setVerdict,
  slugify,
  tagsIn,
  toNip32,
  toPearmeta,
  toXmp,
  type Marks,
} from '..';

describe('tag grammar', () => {
  const accept = [
    'route/image_edit',
    'rating/explicit',
    'content/1girl',
    'entity/character/jessica',
    'family/wan/wan22',
    'user/needs-color-fix',
    'kind/video',
    'a/b.c',
    'x1/y_2',
  ];
  const reject = [
    '',
    'route',
    'Route/image_edit',
    'route/Image Edit',
    'route//x',
    '/route/x',
    'route/x/',
    'route/ümlaut',
    'route/x y',
    ' route/x',
    'route/-x'.replace('-x', '-x') /* leading '-' segment */,
  ];
  it.each(accept)('accepts %s', (t) => expect(isTag(t)).toBe(true));
  it.each(reject)('rejects %j', (t) => expect(isTag(t)).toBe(false));
  it('parses', () => {
    expect(parseTag('entity/character/jessica')).toEqual({
      tag: 'entity/character/jessica',
      namespace: 'entity',
      path: ['character', 'jessica'],
      leaf: 'jessica',
    });
    expect(parseTag('nope')).toBeNull();
    expect(() => assertTag('nope')).toThrow(/not a tag/);
  });
  it('hierarchy helpers', () => {
    expect(parentOf('a/b/c')).toBe('a/b');
    expect(parentOf('a/b')).toBeNull();
    expect(ancestors('a/b/c/d')).toEqual(['a/b', 'a/b/c']);
    expect(isUnder('route/image_edit', 'route')).toBe(true);
    expect(isUnder('route/image_edit', 'route/image_edit')).toBe(true);
    expect(isUnder('route/image_editor', 'route/image_edit')).toBe(false);
    expect(isUnder('rating/explicit', 'route')).toBe(false);
  });
  it('slugify / makeTag / normalizeTag', () => {
    expect(slugify('Needs Color Fix!')).toBe('needs-color-fix');
    expect(slugify('Crème Brûlée')).toBe('creme-brulee');
    expect(slugify('   ')).toBe('');
    expect(makeTag('user', 'Needs Color Fix')).toBe('user/needs-color-fix');
    expect(() => makeTag('user', '!!!')).toThrow();
    expect(normalizeTag('Route / Image Edit')).toBe('route/image-edit');
    expect(normalizeTag('entity|character|Jessica')).toBe('entity/character/jessica');
    expect(normalizeTag('solo')).toBeNull();
  });
});

describe('registry', () => {
  it('rejects unknown namespaces and bad values of closed ones; accepts open and host-served', () => {
    const reg = createTagRegistry();
    expect(reg.validate('rating/explicit')).toEqual({ ok: true });
    expect(reg.validate('rating/mature')).toEqual({ ok: false, reason: 'value' });
    expect(reg.validate('kind/video')).toEqual({ ok: true });
    expect(reg.validate('bogus/thing')).toEqual({ ok: false, reason: 'namespace' });
    expect(reg.validate('not a tag')).toEqual({ ok: false, reason: 'grammar' });
    expect(reg.validate('user/anything-goes')).toEqual({ ok: true });
    expect(reg.validate('content/1girl')).toEqual({ ok: true });
    expect(reg.validate('route/image_edit')).toEqual({ ok: true }); // host-served, no values yet
  });
  it('host supplies the closed values (stage types, entities) as a live function', () => {
    const stageTypes = ['image_edit', 'video_gen'];
    const reg = createTagRegistry({ namespaces: [{ name: 'route', kind: 'closed', values: () => stageTypes }] });
    expect(reg.isValid('route/image_edit')).toBe(true);
    expect(reg.isValid('route/bg_replace')).toBe(false);
    stageTypes.push('bg_replace');
    expect(reg.isValid('route/bg_replace')).toBe(true);
    expect(reg.values('route')).toEqual(['image_edit', 'video_gen', 'bg_replace']);
    expect(reg.values('user')).toEqual([]);
  });
  it('register extends (a movie app adds kind/movie)', () => {
    const reg = createTagRegistry();
    expect(reg.isValid('kind/movie')).toBe(false);
    reg.register({ name: 'kind', kind: 'closed', values: [...reg.values('kind'), 'movie'] });
    expect(reg.isValid('kind/movie')).toBe(true);
    expect(reg.namespaces().map((n) => n.name)).toContain('user');
  });
});

describe('marks: records, verdicts, dispNorm', () => {
  it('dispNorm is the one normalizer', () => {
    expect(dispNorm('edit')).toBe('up');
    expect(dispNorm('keep')).toBe('up');
    expect(dispNorm('discard')).toBe('down');
    expect(dispNorm('up')).toBe('up');
    expect(dispNorm('done')).toBe('done');
    expect(dispNorm('down')).toBe('down');
    expect(dispNorm(null)).toBeNull();
    expect(dispNorm('selected')).toBeNull();
  });
  it('effective confidence: clamp(confidence + verdict, 0, 1.5); user = 1', () => {
    expect(effectiveConfidence({ tag: 'content/blurry', source: 'model', confidence: 0.74 })).toBe(0.74);
    expect(
      effectiveConfidence({ tag: 'content/blurry', source: 'model', confidence: 0.74 }, { 'content/blurry': -1 }),
    ).toBe(0);
    expect(
      effectiveConfidence({ tag: 'content/blurry', source: 'model', confidence: 0.74 }, { 'content/blurry': 1 }),
    ).toBe(1.5);
    expect(effectiveConfidence({ tag: 'user/x', source: 'user' })).toBe(1);
    expect(effectiveConfidence({ tag: 'user/x', source: 'user' }, { 'user/x': -1 })).toBe(0);
  });
  it('add / remove / verdict, immutable, machine tags never deleted', () => {
    let m: Marks = { tags: [{ tag: 'content/blurry', source: 'model', confidence: 0.6 }] };
    const m0 = m;
    m = addTag(m, 'route/image_edit', { at: 5 });
    expect(m0.tags).toHaveLength(1);
    expect(effectiveTags(m)).toEqual(['content/blurry', 'route/image_edit']);
    m = addTag(m, 'route/image_edit', { at: 6 }); // no duplicate
    expect(m.tags!.filter((r) => r.tag === 'route/image_edit')).toHaveLength(1);
    m = removeTag(m, 'content/blurry'); // model tag: silenced, kept
    expect(m.tags!.some((r) => r.tag === 'content/blurry')).toBe(true);
    expect(m.verdicts).toEqual({ 'content/blurry': -1 });
    expect(effectiveTags(m)).toEqual(['route/image_edit']);
    m = addTag(m, 'content/blurry'); // a human re-adds it: the verdict lifts
    expect(m.verdicts).toEqual({});
    expect(effectiveTags(m)).toContain('content/blurry');
    m = removeTag(m, 'route/image_edit'); // user tag: gone
    expect(m.tags!.some((r) => r.tag === 'route/image_edit')).toBe(false);
    m = setVerdict(m, 'content/blurry', 1);
    expect(effectiveConfidence(m.tags![0], m.verdicts)).toBe(1.5);
    m = setVerdict(m, 'content/blurry', 0);
    expect(m.verdicts).toEqual({});
    expect(() => addTag(m, 'nope')).toThrow();
  });
  it('tagsIn / hasTagUnder / clearNamespace', () => {
    let m: Marks = {
      tags: [
        { tag: 'route/image_edit', source: 'user' },
        { tag: 'entity/character/jessica', source: 'derived' },
        { tag: 'route/video_gen', source: 'user' },
      ],
    };
    expect(tagsIn(m, 'route')).toEqual(['route/image_edit', 'route/video_gen']);
    expect(hasTagUnder(m, 'entity/character')).toBe(true);
    expect(hasTagUnder(m, 'entity/location')).toBe(false);
    m = clearNamespace(m, 'route');
    expect(effectiveTags(m)).toEqual(['entity/character/jessica']);
  });
});

describe("read-time adapters (today's stores)", () => {
  it('GenBuddy review: bare keys, old route, legacy edit', () => {
    expect(effectiveTags(fromGenBuddyReview({ disposition: 'up', tags: ['image_edit', 'video_gen'] }))).toEqual([
      'route/image_edit',
      'route/video_gen',
    ]);
    expect(effectiveTags(fromGenBuddyReview({ disposition: 'up', route: 'bg_replace' }))).toEqual(['route/bg_replace']);
    const legacy = fromGenBuddyReview({ disposition: 'edit' });
    expect(legacy.disposition).toBe('up');
    expect(effectiveTags(legacy)).toEqual([LEGACY_EDIT_TAG]);
    expect(effectiveTags(fromGenBuddyReview({ disposition: 'edit', tags: ['video_gen'] }))).toEqual([
      'route/video_gen',
    ]); // explicit tags win
    expect(effectiveTags(fromGenBuddyReview({ disposition: 'up', tags: [], route: null }))).toEqual([]);
    expect(fromGenBuddyReview(null).disposition).toBeNull();
    expect(effectiveTags(fromGenBuddyReview({ disposition: 'up', tags: ['route/image_edit'] }))).toEqual([
      'route/image_edit',
    ]); // already namespaced
  });
  it('ratings: MediaMETA level (1 ⇒ questionable), booleans, CivitAI, the inherited floor', () => {
    expect([0, 1, 2, null, 7].map(ratingFromMediaMetaLevel)).toEqual([
      'general',
      'questionable',
      'explicit',
      null,
      null,
    ]);
    expect([true, false, null].map(ratingFromBoolean)).toEqual(['explicit', 'general', null]);
    expect([1, 2, 4, 8, 16, null].map(ratingFromCivitaiLevel)).toEqual([
      'general',
      'sensitive',
      'questionable',
      'explicit',
      'explicit',
      null,
    ]);
    expect(maxRating('general', null, 'questionable', 'sensitive')).toBe('questionable');
    expect(maxRating(null, undefined)).toBeNull();
  });
  it('MediaMETA analysis → content/ records with verdicts and user adds', () => {
    const m = fromMediaMeta({
      tags: [
        ['1girl', 0.9],
        ['blurry', 0.4],
      ],
      tag_verdicts: { blurry: -1 },
      tag_user_adds: ['Red Dress'],
      nsfw_level: 2,
      by: 'clip',
    });
    expect(effectiveTags(m)).toEqual(['content/1girl', 'content/red-dress', 'rating/explicit']);
    expect(m.verdicts).toEqual({ 'content/blurry': -1 });
  });
  it('LoRA family and PearDrive photo', () => {
    expect(familyTag('wan', 'wan22')).toBe('family/wan/wan22');
    expect(familyTag('ltx', 'ltx')).toBe('family/ltx');
    expect(familyTag(null)).toBeNull();
    expect(effectiveTags(fromPearDrivePhoto({ k: 'screenshot', tags: ['Holiday 2025'] }))).toEqual([
      'kind/screenshot',
      'user/holiday-2025',
    ]);
  });
});

describe('exports', () => {
  it('Lightroom pair round-trips', () => {
    const tags = ['entity/character/jessica', 'route/image_edit', 'user/needs-color-fix'];
    const x = toXmp(tags);
    expect(x.lrHierarchicalSubject).toEqual(['entity|character|jessica', 'route|image_edit', 'user|needs-color-fix']);
    expect(x.dcSubject).toEqual(['jessica', 'image_edit', 'needs-color-fix']);
    expect(fromXmp(x)).toEqual(tags);
    expect(fromXmp({ dcSubject: ['Sunset', 'Beach'] })).toEqual(['user/sunset', 'user/beach']);
  });
  it('pearmeta pairs carry effective confidence and verdicts, and read back', () => {
    const m: Marks = {
      tags: [
        { tag: 'content/1girl', source: 'model', confidence: 0.9 },
        { tag: 'content/blurry', source: 'model', confidence: 0.4 },
      ],
      verdicts: { 'content/blurry': -1 },
    };
    const p = toPearmeta(m);
    expect(p.tags).toEqual([
      ['content/1girl', 0.9],
      ['content/blurry', 0],
    ]);
    expect(p.verdicts).toEqual({ 'content/blurry': -1 });
    const back = fromPearmeta(p);
    expect(back.tags!.every((r) => r.source === 'import')).toBe(true);
    expect(effectiveTags(back)).toEqual(['content/1girl']);
  });
  it('NIP-32 label event: L per namespace, l with mark, target, NIP-73 k; lossless back', () => {
    const ev = toNip32(
      ['route/image_edit', 'entity/character/jessica', 'route/video_gen'],
      { kind: 'i', value: 'podcast:item:guid:abc', k: 'podcast:item:guid' },
      { createdAt: 1 },
    );
    expect(ev.kind).toBe(1985);
    expect(ev.tags).toEqual([
      ['L', 'route'],
      ['L', 'entity'],
      ['l', 'image_edit', 'route'],
      ['l', 'character/jessica', 'entity'],
      ['l', 'video_gen', 'route'],
      ['i', 'podcast:item:guid:abc'],
      ['k', 'podcast:item:guid'],
    ]);
    expect(fromNip32(ev)).toEqual(['route/image_edit', 'entity/character/jessica', 'route/video_gen']);
    expect(fromNip32({ tags: [['l', 'funny']] })).toEqual(['user/funny']); // ugc default mark
  });
});
