import type { ParsedTag } from './types';

/**
 * The tag grammar: `namespace/segment[/segment…]`, lowercase ASCII letters, digits,
 * `_`, `-` and `.`, at least two segments, no spaces. Obsidian-style `/` nesting;
 * booru-style namespaces. Exported so a host can validate a typed string the same way.
 */
const SEG = '[a-z0-9][a-z0-9_.-]*';
export const TAG_PATTERN = new RegExp(`^${SEG}(?:/${SEG})+$`);

export function isTag(s: unknown): s is string {
  return typeof s === 'string' && s.length <= 256 && TAG_PATTERN.test(s);
}

export function parseTag(s: string): ParsedTag | null {
  if (!isTag(s)) return null;
  const segs = s.split('/');
  return { tag: s, namespace: segs[0], path: segs.slice(1), leaf: segs[segs.length - 1] };
}

export function assertTag(s: string): ParsedTag {
  const p = parseTag(s);
  if (!p) throw new Error(`pearkit/tags: not a tag: ${JSON.stringify(s)}`);
  return p;
}

/** 'entity/character/jessica' → 'entity' ('' when the string has no slash). */
export function namespaceOf(tag: string): string {
  const i = tag.indexOf('/');
  return i < 0 ? '' : tag.slice(0, i);
}

/** 'entity/character/jessica' → 'character/jessica' (the path under the namespace). */
export function pathOf(tag: string): string {
  const i = tag.indexOf('/');
  return i < 0 ? '' : tag.slice(i + 1);
}

/** 'entity/character/jessica' → 'jessica'. */
export function leafOf(tag: string): string {
  return tag.slice(tag.lastIndexOf('/') + 1);
}

/** 'entity/character/jessica' → 'entity/character'; 'route/image_edit' → null (a namespace alone is not a tag). */
export function parentOf(tag: string): string | null {
  const i = tag.lastIndexOf('/');
  if (i < 0) return null;
  const p = tag.slice(0, i);
  return p.includes('/') ? p : null;
}

/** Every tag prefix above `tag`, shortest first: 'a/b/c/d' → ['a/b', 'a/b/c']. */
export function ancestors(tag: string): string[] {
  const out: string[] = [];
  let p = parentOf(tag);
  while (p) {
    out.unshift(p);
    p = parentOf(p);
  }
  return out;
}

/** True when `tag` is `prefix` or sits below it: isUnder('route/image_edit', 'route') and isUnder('a/b/c', 'a/b'). */
export function isUnder(tag: string, prefix: string): boolean {
  return tag === prefix || tag.startsWith(prefix + '/');
}

/** One segment from free text: lowercase, ASCII-folded, runs of anything else → '-'. '' when nothing survives. */
export function slugify(input: string): string {
  return String(input ?? '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_.-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '');
}

/** Build a tag from parts, slugifying each: makeTag('user', 'Needs Color Fix') → 'user/needs-color-fix'. Throws when fewer than two segments survive. */
export function makeTag(namespace: string, ...segments: string[]): string {
  const segs = [namespace, ...segments].map(slugify).filter(Boolean);
  if (segs.length < 2)
    throw new Error(
      `pearkit/tags: makeTag needs a namespace and at least one segment (${JSON.stringify([namespace, ...segments])})`,
    );
  return segs.join('/');
}

/** A typed or imported string into grammar: 'Route / Image Edit' → 'route/image-edit'; null when fewer than two segments survive. */
export function normalizeTag(input: string): string | null {
  const segs = String(input ?? '')
    .split(/[/|>]/)
    .map(slugify)
    .filter(Boolean);
  return segs.length >= 2 ? segs.join('/') : null;
}
