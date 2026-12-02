// WHERE A DRAG LANDS in an indented list, with no screen and no imports: the one copy of these rules. TreeList uses
// them; PearDrive's page takes this same file (its scripts/vendor-tree-drop.mjs strips the types). Keep it import-free
// and erasable (types only, no enums). `export` must stay at the start of its line.

/** Where a drop lands against the row under the pointer. `first`: the first place inside an open container. */
export type TreeZone = 'before' | 'after' | 'into' | 'first';

/** The zone at `rel` (0 to 1 down a row): a container takes a drop in on its middle 60%, with 20% before it and 20%
 *  after it (first inside it when it is open); any other row is split in halves. */
export function treeDropZone(container: boolean, rel: number, open = false): TreeZone {
  if (!container) return rel < 0.5 ? 'before' : 'after';
  if (rel < 0.2) return 'before';
  if (rel > 0.8) return open ? 'first' : 'after';
  return 'into';
}

/** The row under `y`. `rows` hold where each row was when the drag began; while a gap `gapH` high is open at `gapAt`,
 *  every row from there on is that much lower. Null in the gap, above and below the rows. */
export function treeRowAt(
  rows: { top: number; bottom: number }[],
  y: number,
  gapAt: number,
  gapH: number,
): { index: number; rel: number } | null {
  for (let i = 0; i < rows.length; i++) {
    const off = gapAt >= 0 && i >= gapAt ? gapH : 0;
    const top = rows[i].top + off,
      bottom = rows[i].bottom + off;
    if (y >= top && y < bottom) return { index: i, rel: (y - top) / (bottom - top) };
  }
  return null;
}

/** The list `siblings` with `keys` taken out and put in again, in their order, before or after `ref` (or at an end). */
export function treePlace(
  siblings: string[],
  keys: string[],
  where: 'before' | 'after' | 'start' | 'end',
  ref: string | null = null,
): string[] {
  const list = siblings.filter((k) => keys.indexOf(k) < 0);
  const r = ref == null ? -1 : list.indexOf(ref);
  const i = where === 'start' ? 0 : where === 'end' || r < 0 ? list.length : where === 'after' ? r + 1 : r;
  return list.slice(0, i).concat(keys, list.slice(i));
}
