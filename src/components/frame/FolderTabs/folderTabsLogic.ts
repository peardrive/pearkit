// The arithmetic of the folder tabs, apart from the drawing so it can be tested without a screen.
//
// How the page's lit edge is shared out (2026-12-01). The top edge is not drawn by the page: it is drawn by the
// row of tabs, as pieces of the row's own layout, and the open tab is the piece that has none. So the gap in the
// edge is the open tab, wherever the layout puts it; nothing is measured and nothing can be left behind when the
// window changes size or the tabs scroll. The page draws the rest: the two top corners, the sides and the bottom.
// The two meet at fixed distances from the page's own corners (`edgeInsets`), which no layout moves.

/** How deep the row's edge is, in px: one row of the edge itself, then two of its glow. The row of tabs overlaps
 *  the page by this much, so the edge sits in the page's first row of pixels, where its corners start. */
export const EDGE_DEPTH = 3;

/** Where the row's part of the top edge stops and the page's corners take over, in px from the page's left and
 *  right edges. A rounded corner belongs to the page, with one more pixel so the two meet on a whole pixel; a
 *  square top-left corner has nothing to round, so the row's edge runs to the page's side. */
export function edgeInsets(radius: number, squareTopLeft: boolean): { left: number; right: number } {
  const r = Math.max(0, radius);
  return { left: squareTopLeft || r === 0 ? 0 : r + 1, right: r + 1 };
}

/**
 * The page's frame as one open path, drawn clockwise, inset half a pixel so a 1px stroke is crisp.
 *  - `openTop`: the whole top edge is left to the row of tabs above. The path starts where the top-right corner
 *    starts and ends where the top-left corner ends (`edgeInsets`).
 *  - otherwise the top edge is drawn too, less `opening` (px from the page's left edge) when there is one.
 */
export function framePath(
  w: number,
  h: number,
  r: number,
  rTopLeft: number,
  opening: { start: number; end: number } | null,
  openTop = false,
): string {
  const x0 = 0.5,
    y0 = 0.5,
    x1 = w - 0.5,
    y1 = h - 0.5;
  const R = Math.max(0, Math.min(r, (w - 1) / 2, (h - 1) / 2)),
    RT = Math.max(0, Math.min(rTopLeft, R));
  const a = opening ? Math.max(x0 + RT, Math.min(x1 - R, opening.start)) : null;
  const b = opening ? Math.max(x0 + RT, Math.min(x1 - R, opening.end)) : null;
  const from = openTop ? x1 - R - 0.5 : (b ?? x0 + RT);
  let d = `M ${from} ${y0} L ${x1 - R} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y0 + R} L ${x1} ${y1 - R} A ${R} ${R} 0 0 1 ${x1 - R} ${y1} L ${x0 + R} ${y1} A ${R} ${R} 0 0 1 ${x0} ${y1 - R} L ${x0} ${y0 + RT}`;
  if (RT > 0) d += ` A ${RT} ${RT} 0 0 1 ${x0 + RT} ${y0}`;
  if (!openTop) d += ` L ${a ?? from} ${y0}`;
  else if (RT > 0) d += ` L ${x0 + RT + 0.5} ${y0}`;
  return d;
}

/**
 * For a `FolderTabPage` used on its own under a tab row of your own making: where its top edge opens for a tab
 * you measured, in px from the page's left edge. `tab` is the tab's place within the scrolled row. `strip` is
 * where that row sits when something stands before it (null: it starts where the page does).
 * `FolderTabs` itself no longer uses this (see the top of this file): a measured opening is only as fresh as its
 * last measurement.
 */
export function tabOpening(
  tab: { x: number; w: number },
  scrollX: number,
  strip: { x: number; w: number } | null,
): { start: number; end: number } {
  const start = tab.x - scrollX;
  const end = start + tab.w;
  if (!strip) return { start, end };
  const within = (v: number) => strip.x + Math.max(0, Math.min(strip.w, v));
  return { start: within(start), end: within(end) };
}
