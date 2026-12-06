import { isTag, leafOf, namespaceOf, normalizeTag, pathOf } from './grammar';
import { effectiveConfidence, effectiveTags } from './marks';
import type { Marks } from './types';

/**
 * Exports to formats other people's software reads. These are the only PERMANENT translations;
 * every store the owner builds writes the record natively.
 */

/** Lightroom pair: `lr:hierarchicalSubject` paths with `|`, leaves in `dc:subject`. Round-trips through fromXmp. */
export function toXmp(tags: string[]): { dcSubject: string[]; lrHierarchicalSubject: string[] } {
  const hier = tags.filter(isTag).map((t) => t.replace(/\//g, '|'));
  const leaves = [...new Set(tags.filter(isTag).map(leafOf))];
  return { dcSubject: leaves, lrHierarchicalSubject: hier };
}

/** The hierarchical subjects win; with only flat dc:subject keywords the leaves land in user/ (lossy, by nature). */
export function fromXmp(x: { lrHierarchicalSubject?: string[] | null; dcSubject?: string[] | null }): string[] {
  const out = new Set<string>();
  for (const h of x.lrHierarchicalSubject ?? []) {
    const t = normalizeTag(h);
    if (t) out.add(t);
  }
  if (!out.size)
    for (const s of x.dcSubject ?? []) {
      const t = normalizeTag(`user/${s}`);
      if (t) out.add(t);
    }
  return [...out];
}

/** MediaMETA's export shape, with the verdict layer its export drops today: `[tag, effectiveConfidence]` pairs. */
export function toPearmeta(marks: Marks): { tags: Array<[string, number]>; verdicts: Record<string, number> } {
  const tags: Array<[string, number]> = [];
  const seen = new Set<string>();
  for (const r of marks.tags ?? []) {
    if (seen.has(r.tag)) continue;
    seen.add(r.tag);
    const best = Math.max(
      ...(marks.tags ?? []).filter((x) => x.tag === r.tag).map((x) => effectiveConfidence(x, marks.verdicts)),
    );
    tags.push([r.tag, Math.round(best * 1000) / 1000]);
  }
  return { tags, verdicts: { ...(marks.verdicts ?? {}) } };
}

export function fromPearmeta(p: {
  tags?: Array<[string, number]> | null;
  verdicts?: Record<string, number> | null;
}): Marks {
  const m: Marks = { tags: [] };
  for (const [tag, confidence] of p.tags ?? []) if (isTag(tag)) m.tags!.push({ tag, source: 'import', confidence });
  if (p.verdicts && Object.keys(p.verdicts).length) m.verdicts = { ...p.verdicts };
  return m;
}

/** What a NIP-32 label event points at: a Nostr event / pubkey / address / relay / topic, or a NIP-73 external id. */
export type Nip32Target =
  | { kind: 'e' | 'p' | 'a' | 'r' | 't'; value: string; hint?: string }
  | { kind: 'i'; value: string; hint?: string; k?: string };

/**
 * A NIP-32 label event (kind 1985): `L` = our namespace, `l` = the path under it with the namespace as mark.
 * Lossless both ways for the tag strings; confidence and source are ours and ride in `content` as JSON.
 */
export function toNip32(
  input: Marks | string[],
  target: Nip32Target,
  opts: { content?: string; createdAt?: number } = {},
): { kind: 1985; created_at: number; tags: string[][]; content: string } {
  const tags = Array.isArray(input) ? input.filter(isTag) : effectiveTags(input);
  const out: string[][] = [];
  const seenNs = new Set<string>();
  for (const t of tags) {
    const ns = namespaceOf(t);
    if (!seenNs.has(ns)) {
      seenNs.add(ns);
      out.push(['L', ns]);
    }
  }
  for (const t of tags) out.push(['l', pathOf(t), namespaceOf(t)]);
  const tgt: string[] = [target.kind, target.value];
  if (target.hint) tgt.push(target.hint);
  out.push(tgt);
  if (target.kind === 'i' && target.k) out.push(['k', target.k]);
  return {
    kind: 1985,
    created_at: opts.createdAt ?? Math.floor(Date.now() / 1000),
    tags: out,
    content: opts.content ?? '',
  };
}

/** The tag strings in a kind 1985 event: every `l` with a mark becomes `<mark>/<label>` (the `ugc` default mark lands in user/). */
export function fromNip32(ev: { tags: string[][] }): string[] {
  const out = new Set<string>();
  for (const t of ev.tags ?? []) {
    if (t[0] !== 'l' || !t[1]) continue;
    const mark = t[2] || 'ugc';
    const tag = normalizeTag(`${mark === 'ugc' ? 'user' : mark}/${t[1]}`);
    if (tag) out.add(tag);
  }
  return [...out];
}
