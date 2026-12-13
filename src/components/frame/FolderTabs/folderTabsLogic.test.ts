import { describe, expect, it } from 'vitest';
import { EDGE_DEPTH, edgeInsets, framePath, tabOpening } from './folderTabsLogic';

const numbers = (d: string) => (d.match(/-?[\d.]+/g) ?? []).map(Number);
/** The path's first and last points. */
const ends = (d: string) => {
  const n = numbers(d);
  return { first: { x: n[0], y: n[1] }, last: { x: n[n.length - 2], y: n[n.length - 1] } };
};

describe("the top edge is the row's, the corners are the page's", () => {
  it('the page leaves its whole top edge open, from corner to corner', () => {
    const w = 400,
      d = framePath(w, 200, 12, 12, null, true);
    const { left, right } = edgeInsets(12, false);
    // the path starts where the row's edge stops on the right, and ends where it starts on the left
    expect(ends(d).first).toEqual({ x: w - right, y: 0.5 });
    expect(ends(d).last).toEqual({ x: left, y: 0.5 });
    // nothing is drawn along the top between the two corners: the only points on the top row are the two corners' own
    // (each command's end point is its last two numbers)
    const points = d.split(/(?=[MLA])/).map((cmd) => numbers(cmd).slice(-2));
    expect(points.filter(([x, y]) => y === 0.5 && x > 14 && x < w - 14)).toEqual([]);
    // the same page drawing its own top edge does cross it
    expect(
      framePath(w, 200, 12, 12, null)
        .split(/(?=[MLA])/)
        .map((cmd) => numbers(cmd).slice(-2))
        .filter(([x, y]) => y === 0.5 && x >= 12.5 && x <= w - 12.5).length,
    ).toBeGreaterThan(1);
  });

  it('the meeting points depend on the corners alone, never on the tabs or the window', () => {
    expect(edgeInsets(12, false)).toEqual({ left: 13, right: 13 });
    // a square top-left corner: the row's edge runs to the page's side, and the page's left side stops at the top
    expect(edgeInsets(12, true)).toEqual({ left: 0, right: 13 });
    expect(ends(framePath(400, 200, 12, 0, null, true)).last).toEqual({ x: 0.5, y: 0.5 });
    expect(edgeInsets(0, false)).toEqual({ left: 0, right: 1 });
    // a wider page moves the right corner with it and nothing else
    expect(ends(framePath(900, 200, 12, 12, null, true)).first.x).toBe(900 - 13);
    expect(ends(framePath(900, 200, 12, 12, null, true)).last.x).toBe(13);
  });

  it('the row lies over the page by the depth of its edge', () => {
    expect(EDGE_DEPTH).toBe(3);
  });

  it('a page on its own still draws its top edge, whole or with an opening', () => {
    const whole = framePath(400, 200, 12, 12, null);
    expect(ends(whole).first).toEqual({ x: 12.5, y: 0.5 });
    expect(ends(whole).last).toEqual({ x: 12.5, y: 0.5 });
    const opened = framePath(400, 200, 12, 12, { start: 100, end: 160 });
    expect(ends(opened).first).toEqual({ x: 160, y: 0.5 });
    expect(ends(opened).last).toEqual({ x: 100, y: 0.5 });
  });
});

describe('tabOpening', () => {
  it('is the tab itself when the tabs start where the page does', () => {
    expect(tabOpening({ x: 40, w: 60 }, 0, null)).toEqual({ start: 40, end: 100 });
    expect(tabOpening({ x: 40, w: 60 }, 25, null)).toEqual({ start: 15, end: 75 });
  });

  it('moves with the row of tabs when something stands before it', () => {
    expect(tabOpening({ x: 0, w: 48 }, 0, { x: 300, w: 150 })).toEqual({ start: 300, end: 348 });
    expect(tabOpening({ x: 102, w: 48 }, 0, { x: 300, w: 150 })).toEqual({ start: 402, end: 450 });
  });

  it('opens nothing past the ends of the row for a tab scrolled out of sight', () => {
    // half out on the left
    expect(tabOpening({ x: 0, w: 48 }, 24, { x: 300, w: 150 })).toEqual({ start: 300, end: 324 });
    // wholly out on the right: an opening of no width at the row's end
    expect(tabOpening({ x: 200, w: 48 }, 0, { x: 300, w: 150 })).toEqual({ start: 450, end: 450 });
  });
});
