import { describe, expect, test } from 'vitest';

import {
  canStep,
  clampScale,
  doubleTapView,
  dragView,
  fittedSize,
  isDoubleTap,
  isZoomed,
  nextTurn,
  panLimit,
  pinchView,
  restView,
  stepView,
  turnedSize,
  wheelView,
  zoomAbout,
  ZOOM_DOUBLE_TAP,
  ZOOM_FIT,
  ZOOM_MAX,
  zoomLabel,
  zoomTakesTouch,
} from './zoomLogic';

const STAGE = { width: 400, height: 800 };
// a wide picture in a tall stage: fitted 400 by 300, dark above and below
const WIDE = { width: 1600, height: 1200 };
const FITTED = fittedSize(STAGE, WIDE);

/** Where a point of the fitted picture lands on the stage under a view. */
const onStage = (p: { x: number; y: number }, v: { scale: number; x: number; y: number }) => ({
  x: STAGE.width / 2 + v.x + v.scale * (p.x - STAGE.width / 2),
  y: STAGE.height / 2 + v.y + v.scale * (p.y - STAGE.height / 2),
});

describe('a picture fitted in the stage', () => {
  test('it keeps its shape', () => {
    expect(FITTED).toEqual({ width: 400, height: 300 });
    expect(fittedSize({ width: 800, height: 400 }, WIDE)).toEqual({ width: 400 * (4 / 3), height: 400 });
  });
  test('on its side it is fitted the other way', () => {
    expect(turnedSize(WIDE, 1)).toEqual({ width: 1200, height: 1600 });
    expect(fittedSize(STAGE, WIDE, 1)).toEqual({ width: 400, height: 400 * (4 / 3) });
    expect(fittedSize(STAGE, WIDE, 2)).toEqual(FITTED);
  });
  test('a size nobody gave is the whole stage', () => {
    expect(fittedSize(STAGE, null)).toEqual(STAGE);
    expect(fittedSize(STAGE, { width: 0, height: 10 })).toEqual(STAGE);
  });
  test('four quarter turns come back round', () => {
    expect([0, 1, 2, 3].map(nextTurn)).toEqual([1, 2, 3, 0]);
  });
});

describe('how far and how close', () => {
  test('never smaller than the fit, never past the most', () => {
    expect(clampScale(0.4)).toBe(1);
    expect(clampScale(1.01)).toBe(1);
    expect(clampScale(3)).toBe(3);
    expect(clampScale(40)).toBe(ZOOM_MAX);
    expect(clampScale(Number.NaN)).toBe(1);
  });
  test('fitted, it cannot be dragged; closer, up to its own edges', () => {
    expect(panLimit(STAGE, FITTED, 1)).toEqual({ x: 0, y: 0 });
    // twice the size: 800 by 600 in a 400 by 800 stage, so it moves across but not up and down
    expect(panLimit(STAGE, FITTED, 2)).toEqual({ x: 200, y: 0 });
    expect(panLimit(STAGE, FITTED, 4)).toEqual({ x: 600, y: 200 });
  });
  test('at rest no dark edge is dragged in', () => {
    expect(restView({ scale: 2, x: 900, y: -50 }, STAGE, FITTED)).toEqual({ scale: 2, x: 200, y: -0 });
    expect(restView({ scale: 0.7, x: 30, y: 30 }, STAGE, FITTED)).toEqual(ZOOM_FIT);
    expect(restView({ scale: 20, x: 0, y: 0 }, STAGE, FITTED).scale).toBe(ZOOM_MAX);
  });
});

describe('growing about a point', () => {
  test('what is under the finger stays under it', () => {
    const finger = { x: 300, y: 350 };
    const close = zoomAbout(ZOOM_FIT, finger, 3, STAGE);
    expect(onStage(finger, close).x).toBeCloseTo(300);
    expect(onStage(finger, close).y).toBeCloseTo(350);
    // and again from there
    const under = { x: (finger.x - 200 - close.x) / 3 + 200, y: (finger.y - 400 - close.y) / 3 + 400 };
    const closer = zoomAbout(close, finger, 5, STAGE);
    expect(onStage(under, closer).x).toBeCloseTo(300);
    expect(onStage(under, closer).y).toBeCloseTo(350);
  });
  test('about the middle it does not move', () => {
    expect(zoomAbout(ZOOM_FIT, { x: 200, y: 400 }, 4, STAGE)).toEqual({ scale: 4, x: 0, y: 0 });
  });
});

describe('two fingers', () => {
  const start = { view: ZOOM_FIT, a: { x: 150, y: 400 }, b: { x: 250, y: 400 } };
  test('parting them grows it by as much', () => {
    const v = pinchView(start, { a: { x: 100, y: 400 }, b: { x: 300, y: 400 } }, STAGE);
    expect(v.scale).toBeCloseTo(2);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(0);
  });
  test('moving the hand moves the picture', () => {
    const v = pinchView(start, { a: { x: 170, y: 430 }, b: { x: 270, y: 430 } }, STAGE);
    expect(v).toEqual({ scale: 1, x: 20, y: 30 });
  });
  test('it gives a little past each end and no more', () => {
    const far = pinchView(start, { a: { x: -4000, y: 400 }, b: { x: 4000, y: 400 } }, STAGE);
    expect(far.scale).toBeGreaterThan(ZOOM_MAX);
    expect(far.scale).toBeLessThan(ZOOM_MAX * 1.5);
    const near = pinchView(start, { a: { x: 199, y: 400 }, b: { x: 201, y: 400 } }, STAGE);
    expect(near.scale).toBeLessThan(1);
    expect(near.scale).toBeGreaterThan(0.6);
    expect(restView(near, STAGE, FITTED)).toEqual(ZOOM_FIT);
  });
  test('two fingers on one spot change nothing', () => {
    const same = { view: { scale: 2, x: 5, y: 5 }, a: { x: 10, y: 10 }, b: { x: 10, y: 10 } };
    expect(pinchView(same, { a: { x: 0, y: 0 }, b: { x: 90, y: 90 } }, STAGE)).toEqual(same.view);
  });
});

describe('one finger on a close picture', () => {
  test('it follows the finger and stops at its edge', () => {
    const from = { scale: 4, x: 0, y: 0 };
    expect(dragView(from, { dx: 50, dy: -80 }, STAGE, FITTED)).toEqual({ scale: 4, x: 50, y: -80 });
    expect(dragView(from, { dx: 5000, dy: -5000 }, STAGE, FITTED)).toEqual({ scale: 4, x: 600, y: -200 });
  });
  test('a close picture takes the touch; a fitted one leaves it to the swipes', () => {
    expect(zoomTakesTouch(ZOOM_FIT, 1)).toBe(false);
    expect(zoomTakesTouch(ZOOM_FIT, 2)).toBe(true);
    expect(zoomTakesTouch({ scale: 2, x: 0, y: 0 }, 1)).toBe(true);
  });
});

describe('a double tap', () => {
  test('two quick taps on one spot, and only those', () => {
    const first = { at: 1000, point: { x: 100, y: 100 } };
    expect(isDoubleTap(first, { at: 1200, point: { x: 110, y: 95 } })).toBe(true);
    expect(isDoubleTap(first, { at: 1500, point: { x: 100, y: 100 } })).toBe(false);
    expect(isDoubleTap(first, { at: 1100, point: { x: 300, y: 100 } })).toBe(false);
    expect(isDoubleTap(null, { at: 1100, point: { x: 100, y: 100 } })).toBe(false);
  });
  test('it goes close on that spot, and back', () => {
    const close = doubleTapView(ZOOM_FIT, { x: 200, y: 400 }, STAGE, FITTED);
    expect(close).toEqual({ scale: ZOOM_DOUBLE_TAP, x: 0, y: 0 });
    expect(doubleTapView(close, { x: 10, y: 10 }, STAGE, FITTED)).toEqual(ZOOM_FIT);
  });
  test('on a corner it stops at the edge of the picture', () => {
    const corner = doubleTapView(ZOOM_FIT, { x: 0, y: 0 }, STAGE, FITTED);
    const limit = panLimit(STAGE, FITTED, ZOOM_DOUBLE_TAP);
    expect(corner.x).toBe(limit.x);
    expect(Math.abs(corner.y)).toBe(limit.y);
  });
});

describe('the wheel and the buttons', () => {
  test('away from the user is closer, towards is further, never past the ends', () => {
    const closer = wheelView(ZOOM_FIT, { x: 200, y: 400 }, -100, STAGE, FITTED);
    expect(closer.scale).toBeGreaterThan(1);
    expect(wheelView(closer, { x: 200, y: 400 }, 100, STAGE, FITTED).scale).toBeCloseTo(1);
    expect(wheelView(ZOOM_FIT, { x: 200, y: 400 }, 100, STAGE, FITTED)).toEqual(ZOOM_FIT);
    let v = ZOOM_FIT;
    for (let i = 0; i < 40; i++) v = wheelView(v, { x: 200, y: 400 }, -9999, STAGE, FITTED);
    expect(v.scale).toBe(ZOOM_MAX);
  });
  test('plus and minus step, and say when there is no further', () => {
    const once = stepView(ZOOM_FIT, 1, STAGE, FITTED);
    expect(once).toEqual({ scale: 1.5, x: 0, y: 0 });
    expect(stepView(once, -1, STAGE, FITTED)).toEqual(ZOOM_FIT);
    expect(canStep(ZOOM_FIT, -1)).toBe(false);
    expect(canStep(ZOOM_FIT, 1)).toBe(true);
    expect(canStep({ scale: ZOOM_MAX, x: 0, y: 0 }, 1)).toBe(false);
  });
  test('the words between them', () => {
    expect(zoomLabel(ZOOM_FIT)).toBe('Fit');
    expect(zoomLabel({ scale: 2.5, x: 0, y: 0 })).toBe('250%');
    expect(isZoomed({ scale: 1.01, x: 0, y: 0 })).toBe(false);
  });
});
