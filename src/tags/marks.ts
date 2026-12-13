import { assertTag, isUnder, namespaceOf } from './grammar';
import type { Disposition, Marks, TagRecord, TagSource } from './types';

/** Effective confidence saturates here, MediaMETA's rule: a +1 verdict on a 0.74 model tag reads 1.5, not 1. */
export const CONFIDENCE_MAX = 1.5;

/** The tag the legacy GenBuddy 'edit' disposition stands for: a Keep tagged for Edit Images. */
export const LEGACY_EDIT_TAG = 'route/image_edit';

/**
 * THE disposition normalizer, the one every store and surface uses. Legacy spellings fold in
 * with zero data migration: 'edit' and 'keep' are Keep, 'discard' is down. Anything else is null.
 */
export function dispNorm(d: unknown): Disposition | null {
  switch (d) {
    case 'up':
    case 'edit':
    case 'keep':
      return 'up';
    case 'done':
      return 'done';
    case 'down':
    case 'discard':
      return 'down';
    default:
      return null;
  }
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** confidence (1 for a user record) plus the item's verdict on that tag, clamped to 0..1.5. 0 = silenced. */
export function effectiveConfidence(rec: TagRecord, verdicts?: Record<string, number> | null): number {
  const base = rec.source === 'user' || rec.confidence == null ? 1 : rec.confidence;
  const v = verdicts?.[rec.tag] ?? 0;
  return clamp(base + v, 0, CONFIDENCE_MAX);
}

/** The tags that are IN EFFECT on an item: unique, record order, effective confidence above `min` (default 0). */
export function effectiveTags(marks: Marks | null | undefined, opts: { min?: number } = {}): string[] {
  const min = opts.min ?? 0;
  const out: string[] = [];
  const seen = new Set<string>();
  for (const r of marks?.tags ?? []) {
    if (seen.has(r.tag)) continue;
    // several records may carry the same tag (model + user): the best one decides
    const best = Math.max(
      ...(marks?.tags ?? []).filter((x) => x.tag === r.tag).map((x) => effectiveConfidence(x, marks?.verdicts)),
    );
    seen.add(r.tag);
    if (best > min) out.push(r.tag);
  }
  return out;
}

/** The effective tags of one namespace ('route' → ['route/image_edit', …]). */
export function tagsIn(marks: Marks | null | undefined, namespace: string): string[] {
  return effectiveTags(marks).filter((t) => namespaceOf(t) === namespace);
}

export function hasTag(marks: Marks | null | undefined, tag: string): boolean {
  return effectiveTags(marks).includes(tag);
}

/** Any effective tag at or below `prefix` ('route' → tagged for anything; 'entity/character' → any character). */
export function hasTagUnder(marks: Marks | null | undefined, prefix: string): boolean {
  return effectiveTags(marks).some((t) => isUnder(t, prefix));
}

export interface AddTagOptions {
  source?: TagSource;
  confidence?: number;
  by?: string;
  at?: number;
}

/**
 * Add a tag record (immutable: returns new marks). The tag must parse. A record with the same
 * tag and source is not duplicated; a human re-adding a silenced tag lifts its -1 verdict.
 */
export function addTag(marks: Marks | null | undefined, tag: string, opts: AddTagOptions = {}): Marks {
  assertTag(tag);
  const source = opts.source ?? 'user';
  const m: Marks = { ...(marks ?? {}) };
  const tags = [...(m.tags ?? [])];
  if (!tags.some((r) => r.tag === tag && r.source === source)) {
    const rec: TagRecord = { tag, source };
    if (source !== 'user' && opts.confidence != null) rec.confidence = opts.confidence;
    if (opts.by) rec.by = opts.by;
    rec.at = opts.at ?? Date.now();
    tags.push(rec);
  }
  m.tags = tags;
  if (source === 'user' && m.verdicts && m.verdicts[tag] != null && m.verdicts[tag] < 0) {
    const v = { ...m.verdicts };
    delete v[tag];
    m.verdicts = v;
  }
  return m;
}

/**
 * Remove a tag as a human would: user records go away; a machine record (model / derived /
 * import) is never deleted, it is silenced with a verdict of -1 so a re-run cannot bring it back.
 */
export function removeTag(marks: Marks | null | undefined, tag: string): Marks {
  const m: Marks = { ...(marks ?? {}) };
  const tags = (m.tags ?? []).filter((r) => !(r.tag === tag && r.source === 'user'));
  m.tags = tags;
  if (tags.some((r) => r.tag === tag)) m.verdicts = { ...(m.verdicts ?? {}), [tag]: -1 };
  return m;
}

/** Write a verdict (-1 silences, +1 boosts, 0 clears). */
export function setVerdict(marks: Marks | null | undefined, tag: string, verdict: -1 | 0 | 1): Marks {
  const m: Marks = { ...(marks ?? {}) };
  const v = { ...(m.verdicts ?? {}) };
  if (verdict === 0) delete v[tag];
  else v[tag] = verdict;
  m.verdicts = v;
  return m;
}

/** Set the disposition (normalized). Policy about tags on leaving Keep belongs to the host; see clearNamespace. */
export function setDisposition(marks: Marks | null | undefined, d: unknown): Marks {
  return { ...(marks ?? {}), disposition: dispNorm(d) };
}

/** Drop every record of one namespace (GenBuddy: leaving Keep clears the route/ tags). */
export function clearNamespace(marks: Marks | null | undefined, namespace: string): Marks {
  const m: Marks = { ...(marks ?? {}) };
  m.tags = (m.tags ?? []).filter((r) => namespaceOf(r.tag) !== namespace);
  if (m.verdicts) {
    const v: Record<string, number> = {};
    for (const [k, n] of Object.entries(m.verdicts)) if (namespaceOf(k) !== namespace) v[k] = n;
    m.verdicts = v;
  }
  return m;
}
