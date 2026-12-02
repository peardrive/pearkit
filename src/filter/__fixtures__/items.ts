/**
 * A 50-record fixture in the shapes GenBuddy's stores hold TODAY (legacy included), plus the
 * adapter that reads them the way the wizard's adapters will. Deterministic (seeded).
 */
import {
  effectiveTags,
  familyTag,
  fromGenBuddyReview,
  maxRating,
  ratingFromBoolean,
  ratingFromMediaMetaLevel,
  type GenBuddyReviewItem,
  type Marks,
  type Rating,
} from '@/tags';
import type { FilterAdapter } from '@/filter/types';

export interface FixtureItem {
  id: string;
  name: string;
  kind: 'image' | 'video';
  mtime: number;
  review: GenBuddyReviewItem;
  keptNewer?: boolean;
  /** an NSFW boolean the way entities / marks carry it */
  nsfw?: boolean | null;
  /** MediaMETA nsfw_level */
  level?: 0 | 1 | 2 | null;
  group?: string | null;
  family?: string | null;
  role?: 'output' | 'intermediate';
}

// the named edge cases the plan calls out: every legacy shape at least once
const EDGE: FixtureItem[] = [
  { id: 'e01', name: 'bare-tag', kind: 'image', mtime: 1, review: { disposition: 'up', tags: ['image_edit'] } },
  { id: 'e02', name: 'legacy-edit', kind: 'image', mtime: 2, review: { disposition: 'edit' } },
  {
    id: 'e03',
    name: 'legacy-edit-with-tags',
    kind: 'image',
    mtime: 3,
    review: { disposition: 'edit', tags: ['video_gen'] },
  },
  { id: 'e04', name: 'null-route', kind: 'image', mtime: 4, review: { disposition: 'up', tags: [], route: null } },
  { id: 'e05', name: 'old-route', kind: 'image', mtime: 5, review: { disposition: 'up', route: 'bg_replace' } },
  { id: 'e06', name: 'nsfw-true', kind: 'image', mtime: 6, review: { disposition: 'up' }, nsfw: true },
  { id: 'e07', name: 'level-one', kind: 'image', mtime: 7, review: { disposition: 'up' }, level: 1 },
  {
    id: 'e08',
    name: 'level-zero-nsfw-false',
    kind: 'video',
    mtime: 8,
    review: { disposition: 'done' },
    nsfw: false,
    level: 0,
  },
  {
    id: 'e09',
    name: 'multi-tag',
    kind: 'image',
    mtime: 9,
    review: { disposition: 'up', tags: ['image_edit', 'video_gen'] },
  },
  {
    id: 'e10',
    name: 'orphan-tag-on-down',
    kind: 'image',
    mtime: 10,
    review: { disposition: 'down', tags: ['image_edit'] },
  },
  {
    id: 'e11',
    name: 'viewed-undecided',
    kind: 'video',
    mtime: 11,
    review: { disposition: null, viewedAt: 1700000000000 },
  },
  { id: 'e12', name: 'superseded-keep', kind: 'image', mtime: 12, review: { disposition: 'up' }, keptNewer: true },
  { id: 'e13', name: 'intermediate-mask', kind: 'image', mtime: 13, review: {}, role: 'intermediate' },
  {
    id: 'e14',
    name: 'wan21-lora',
    kind: 'video',
    mtime: 14,
    review: { disposition: 'up' },
    group: 'wan',
    family: 'wan21',
  },
  {
    id: 'e15',
    name: 'explicit-level2',
    kind: 'video',
    mtime: 15,
    review: { disposition: 'up', tags: ['video_gen'] },
    level: 2,
  },
];

// seeded filler (mulberry32) to 50
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = <V>(r: () => number, xs: readonly V[]): V => xs[Math.floor(r() * xs.length)];
const r = rng(20261121);
const FILL: FixtureItem[] = [];
for (let i = EDGE.length; i < 50; i++) {
  const disposition = pick(r, ['up', 'up', 'down', 'down', 'done', null, null, 'edit'] as const);
  const tags =
    disposition === 'up'
      ? pick(r, [[], [], ['image_edit'], ['video_gen'], ['image_edit', 'bg_replace']])
      : disposition === 'down' && r() < 0.2
        ? ['image_edit']
        : [];
  FILL.push({
    id: `f${String(i).padStart(2, '0')}`,
    name: `item ${i} ${pick(r, ['jessica', 'piano', 'storm', 'close-up'])}`,
    kind: pick(r, ['image', 'image', 'video']),
    mtime: 100 + i,
    review: { disposition, tags, viewedAt: r() < 0.5 ? 1700000000000 + i : undefined },
    keptNewer: r() < 0.15,
    nsfw: pick(r, [null, null, true, false]),
    level: pick(r, [null, 0, 1, 2]),
  });
}

export const ITEMS: readonly FixtureItem[] = [...EDGE, ...FILL];

/** Marks are derived once per item (perf law: never per filter evaluation). */
const MARKS = new Map<string, Marks>(ITEMS.map((it) => [it.id, fromGenBuddyReview(it.review)]));
const TAGS = new Map<string, string[]>(ITEMS.map((it) => [it.id, effectiveTags(MARKS.get(it.id))]));

export const marksOf = (it: FixtureItem): Marks => MARKS.get(it.id)!;
export const ratingOf = (it: FixtureItem): Rating | null =>
  maxRating(ratingFromBoolean(it.nsfw), ratingFromMediaMetaLevel(it.level));
export const categoryOf = (it: FixtureItem): string =>
  marksOf(it).disposition ?? (it.review.viewedAt ? 'viewed' : 'unseen');

/** The one adapter for this item type: the field names every surface spec uses. */
export const adapter: FilterAdapter<FixtureItem> = {
  key: (it) => it.id,
  text: (it) => `${it.id} ${it.name}`,
  get: (it, field) => {
    switch (field) {
      case 'disposition':
        return marksOf(it).disposition ?? null;
      case 'category':
        return categoryOf(it);
      case 'tags':
        return TAGS.get(it.id) ?? [];
      case 'kind':
        return it.kind;
      case 'rating':
        return ratingOf(it);
      case 'superseded':
        return !!it.keptNewer;
      case 'viewed':
        return !!it.review.viewedAt;
      case 'role':
        return it.role ?? 'output';
      case 'name':
        return it.name;
      case 'mtime':
        return it.mtime;
      case 'family':
        return familyTag(it.group, it.family);
      default:
        return undefined;
    }
  },
};
