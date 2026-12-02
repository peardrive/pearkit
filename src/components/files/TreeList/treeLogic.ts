// The rules of a TreeList that need no screen. The drop rules themselves are in treeDrop.ts.
import { treeDropZone, treePlace, treeRowAt, type TreeZone } from './treeDrop';

export interface TreeRow {
  key: string;
  label: string;
  /** The key of the container it sits in; `root` (the list's `rootKey`) at the top level. */
  parent: string;
  /** Indent level, 0 at the top. */
  depth: number;
  /** A row that holds others (a folder). */
  container?: boolean;
  open?: boolean;
  /** Cannot be picked up. */
  locked?: boolean;
  /** A quiet second line. */
  detail?: string;
  /** Shown at the right end (a count). The list's `renderTrailing` wins over it. */
  trailing?: string;
  /** Something inside is being worked on: the row breathes (a slow, faint pulse), still under reduced motion. */
  busy?: boolean;
}
export interface TreeHit {
  key: string;
  zone: TreeZone;
  gapAt: number;
}
export interface TreeDrop {
  /** The rows moved, as shown top to bottom; a row inside another moved row goes along with it and is not listed. */
  keys: string[];
  parent: string;
  /** The container's whole order after the drop. Null for a closed container: its rows are not shown here. */
  order: string[] | null;
}

/** Is `key` the row `outer`, or somewhere inside it? */
export function treeWithin(rows: TreeRow[], key: string, outer: string): boolean {
  const by = new Map(rows.map((r) => [r.key, r]));
  for (let k: string | undefined = key, n = 0; k !== undefined && n <= rows.length; k = by.get(k)?.parent, n++)
    if (k === outer) return true;
  return false;
}
/** The picked rows in list order, without those inside another picked row. */
export const treeTops = (rows: TreeRow[], keys: string[]): string[] =>
  rows
    .filter((r) => keys.includes(r.key) && !keys.some((k) => k !== r.key && treeWithin(rows, r.key, k)))
    .map((r) => r.key);
/** The rows still showing while `keys` are held: without them and what is inside them. */
export const treeWithout = (rows: TreeRow[], keys: string[]): TreeRow[] =>
  rows.filter((r) => !keys.some((k) => treeWithin(rows, r.key, k)));

/** What is under the pointer at `y` (from the first row's top). `gapAt` is the gap open now. Null: keep the last one. */
export function treeHitAt(
  shown: TreeRow[],
  y: number,
  rowHeight: number,
  gapAt: number,
  rootKey: string,
): TreeHit | null {
  if (!shown.length) return { key: rootKey, zone: 'into', gapAt: 0 };
  const hit = treeRowAt(
    shown.map((_, i) => ({ top: i * rowHeight, bottom: (i + 1) * rowHeight })),
    y,
    gapAt,
    rowHeight,
  );
  if (hit) {
    const r = shown[hit.index],
      zone = treeDropZone(!!r.container, hit.rel, !!r.open);
    return { key: r.key, zone, gapAt: zone === 'into' ? -1 : zone === 'before' ? hit.index : hit.index + 1 };
  }
  if (y < 0) return { key: shown[0].key, zone: 'before', gapAt: 0 };
  if (y >= (shown.length + (gapAt >= 0 ? 1 : 0)) * rowHeight)
    return { key: rootKey, zone: 'into', gapAt: shown.length };
  return null;
}

/** What letting go means. Null: not allowed (into itself, or onto a row that is moving), or nothing would change. */
export function planTreeDrop(rows: TreeRow[], picked: string[], hit: TreeHit, rootKey: string): TreeDrop | null {
  const keys = treeTops(rows, picked).filter((k) => !rows.find((r) => r.key === k)?.locked);
  if (!keys.length) return null;
  const target = rows.find((r) => r.key === hit.key);
  if (!target && hit.key !== rootKey) return null;
  const inside = hit.zone === 'into' || hit.zone === 'first';
  const parent = inside ? hit.key : target!.parent;
  if (keys.some((k) => k === hit.key || treeWithin(rows, hit.key, k))) return null;
  const now = rows.filter((r) => r.parent === parent).map((r) => r.key);
  const closed = inside && hit.key !== rootKey && !target?.open;
  if (closed)
    return keys.every((k) => rows.find((r) => r.key === k)!.parent === parent) ? null : { keys, parent, order: null };
  const order = treePlace(
    now,
    keys,
    hit.zone === 'first' ? 'start' : hit.zone === 'into' ? 'end' : hit.zone,
    inside ? null : hit.key,
  );
  const same = order.length === now.length && order.every((k, i) => k === now[i]);
  return same ? null : { keys, parent, order };
}

/** Every row from `from` to `to` as shown (shift-click). */
export function treeRange(rows: TreeRow[], from: string, to: string): string[] {
  const a = rows.findIndex((r) => r.key === from),
    b = rows.findIndex((r) => r.key === to);
  if (b < 0) return [];
  return a < 0 ? [to] : rows.slice(Math.min(a, b), Math.max(a, b) + 1).map((r) => r.key);
}
