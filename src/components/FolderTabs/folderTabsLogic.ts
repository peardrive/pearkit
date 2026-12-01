// The arithmetic of the folder tabs, apart from the drawing so it can be tested without a screen.

/**
 * Where the page's top edge opens for the open tab, in px from the page's left edge. `tab` is the tab's place
 * within the scrolled row. `strip` is where that row sits when something stands before it (null: it starts where
 * the page does): the opening moves with it, and a tab scrolled out of sight opens nothing past the row's ends.
 */
export function tabOpening(tab: { x: number; w: number }, scrollX: number, strip: { x: number; w: number } | null): { start: number; end: number } {
  const start = tab.x - scrollX;
  const end = start + tab.w;
  if (!strip) return { start, end };
  const within = (v: number) => strip.x + Math.max(0, Math.min(strip.w, v));
  return { start: within(start), end: within(end) };
}
