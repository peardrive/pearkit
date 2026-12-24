/**
 * The rules of looking closely at a picture in the player: how far it grows, where it may be dragged, what a pinch,
 * a double tap, the wheel and the buttons do, and when a moving finger is a look around and not a swipe to the next
 * file. No drawing here, so every rule is tested without a screen.
 *
 * The picture is fitted in the stage (the player's own box) and then moved by `x`, `y` and grown by `scale` about the
 * middle of the stage. Points are in the stage's own coordinates, from its top left corner.
 */

export type ZoomView = { scale: number; x: number; y: number };
export type ZoomSize = { width: number; height: number };
export type ZoomPoint = { x: number; y: number };

/** The picture as it opens: fitted, in the middle. */
export const ZOOM_FIT: ZoomView = { scale: 1, x: 0, y: 0 };
export const ZOOM_MIN = 1;
export const ZOOM_MAX = 8;
/** How close a double tap goes. */
export const ZOOM_DOUBLE_TAP = 2.5;
/** One press of the plus or the minus. */
export const ZOOM_STEP = 1.5;
/** Two taps this close in time and place are a double tap. */
export const DOUBLE_TAP_MS = 300;
export const DOUBLE_TAP_REACH = 32;
/** While two fingers are down the picture may go a little past its ends, so the ends can be felt. */
const PINCH_SLACK = 1.35;
/** Anything this near the fit counts as the fit. */
const NEARLY = 0.02;

const finite = (n: unknown): number => (typeof n === 'number' && Number.isFinite(n) ? n : 0);
const within = (n: number, low: number, high: number): number => Math.min(high, Math.max(low, n));

/** Is the picture bigger than its fit? */
export function isZoomed(view: ZoomView): boolean {
  return finite(view.scale) > ZOOM_MIN + NEARLY;
}

/** The scale the picture may rest at. */
export function clampScale(scale: number): number {
  const s = finite(scale);
  return s <= ZOOM_MIN + NEARLY ? ZOOM_MIN : Math.min(ZOOM_MAX, s);
}

/** How many quarter turns to the right the picture has been given, 0 to 3. */
export function nextTurn(turns: number): number {
  return (((Math.round(finite(turns)) + 1) % 4) + 4) % 4;
}

/** A picture on its side is as wide as it was tall. */
export function turnedSize(size: ZoomSize, turns: number): ZoomSize {
  const w = Math.max(0, finite(size.width));
  const h = Math.max(0, finite(size.height));
  return Math.round(finite(turns)) % 2 ? { width: h, height: w } : { width: w, height: h };
}

/**
 * How big the picture is drawn when fitted in the stage. Without the picture's own size (the app did not say) the
 * whole stage is taken for it, so it can still be looked around, only with dark edges in reach.
 */
export function fittedSize(stage: ZoomSize, picture: ZoomSize | null | undefined, turns = 0): ZoomSize {
  const box = turnedSize(stage, 0);
  if (!picture) return box;
  const p = turnedSize(picture, turns);
  if (p.width <= 0 || p.height <= 0 || box.width <= 0 || box.height <= 0) return box;
  const ratio = Math.min(box.width / p.width, box.height / p.height);
  return { width: p.width * ratio, height: p.height * ratio };
}

/** How far from the middle the picture may be dragged each way: until its edge meets the edge of the stage. */
export function panLimit(stage: ZoomSize, fitted: ZoomSize, scale: number): ZoomPoint {
  const s = Math.max(0, finite(scale));
  return {
    x: Math.max(0, (finite(fitted.width) * s - finite(stage.width)) / 2),
    y: Math.max(0, (finite(fitted.height) * s - finite(stage.height)) / 2),
  };
}

/** Where the picture comes to rest: no smaller than its fit, no bigger than the most, no dark edge dragged in. */
export function restView(view: ZoomView, stage: ZoomSize, fitted: ZoomSize): ZoomView {
  const scale = clampScale(view.scale);
  if (scale === ZOOM_MIN) return ZOOM_FIT;
  const limit = panLimit(stage, fitted, scale);
  return { scale, x: within(finite(view.x), -limit.x, limit.x), y: within(finite(view.y), -limit.y, limit.y) };
}

/** Grow or shrink to `scale`, keeping what is under `point` under it. */
export function zoomAbout(view: ZoomView, point: ZoomPoint, scale: number, stage: ZoomSize): ZoomView {
  const from = finite(view.scale) || ZOOM_MIN;
  const to = Math.max(0.01, finite(scale));
  const cx = finite(point.x) - finite(stage.width) / 2;
  const cy = finite(point.y) - finite(stage.height) / 2;
  const ratio = to / from;
  return { scale: to, x: cx - ratio * (cx - finite(view.x)), y: cy - ratio * (cy - finite(view.y)) };
}

export function spread(a: ZoomPoint, b: ZoomPoint): number {
  return Math.hypot(finite(a.x) - finite(b.x), finite(a.y) - finite(b.y));
}

export function middle(a: ZoomPoint, b: ZoomPoint): ZoomPoint {
  return { x: (finite(a.x) + finite(b.x)) / 2, y: (finite(a.y) + finite(b.y)) / 2 };
}

/**
 * Two fingers on the picture. `start` is the view and the fingers as they landed; the picture grows by as much as
 * the fingers have parted, about the point between them, and follows that point as the hand moves.
 */
export function pinchView(
  start: { view: ZoomView; a: ZoomPoint; b: ZoomPoint },
  now: { a: ZoomPoint; b: ZoomPoint },
  stage: ZoomSize,
): ZoomView {
  const before = spread(start.a, start.b);
  if (before < 1) return start.view;
  const wanted = (finite(start.view.scale) || ZOOM_MIN) * (spread(now.a, now.b) / before);
  const scale = within(wanted, ZOOM_MIN / PINCH_SLACK, ZOOM_MAX * PINCH_SLACK);
  const was = middle(start.a, start.b);
  const is = middle(now.a, now.b);
  const grown = zoomAbout(start.view, was, scale, stage);
  return { scale, x: grown.x + (is.x - was.x), y: grown.y + (is.y - was.y) };
}

/** One finger (or the mouse held down) on a picture that is zoomed: it goes where the finger goes, up to its edges. */
export function dragView(
  start: ZoomView,
  moved: { dx: number; dy: number },
  stage: ZoomSize,
  fitted: ZoomSize,
): ZoomView {
  const limit = panLimit(stage, fitted, start.scale);
  return {
    scale: start.scale,
    x: within(finite(start.x) + finite(moved.dx), -limit.x, limit.x),
    y: within(finite(start.y) + finite(moved.dy), -limit.y, limit.y),
  };
}

/** Is this tap the second of a double tap? */
export function isDoubleTap(
  first: { at: number; point: ZoomPoint } | null,
  second: { at: number; point: ZoomPoint },
): boolean {
  if (!first) return false;
  const gap = finite(second.at) - finite(first.at);
  return gap >= 0 && gap <= DOUBLE_TAP_MS && spread(first.point, second.point) <= DOUBLE_TAP_REACH;
}

/** A double tap: close in on that spot, or back to the fit when already close. */
export function doubleTapView(view: ZoomView, point: ZoomPoint, stage: ZoomSize, fitted: ZoomSize): ZoomView {
  if (isZoomed(view)) return ZOOM_FIT;
  return restView(zoomAbout(view, point, ZOOM_DOUBLE_TAP, stage), stage, fitted);
}

/** The wheel, or two fingers on a trackpad: grows about the pointer. Away from the user is closer. */
export function wheelView(
  view: ZoomView,
  point: ZoomPoint,
  deltaY: number,
  stage: ZoomSize,
  fitted: ZoomSize,
): ZoomView {
  const turn = within(finite(deltaY), -240, 240);
  const scale = within((finite(view.scale) || ZOOM_MIN) * Math.exp(-turn * 0.0035), ZOOM_MIN, ZOOM_MAX);
  return restView(zoomAbout(view, point, scale, stage), stage, fitted);
}

/** The plus and the minus: one step closer or further, about the middle of what is shown. */
export function stepView(view: ZoomView, direction: 1 | -1, stage: ZoomSize, fitted: ZoomSize): ZoomView {
  const from = finite(view.scale) || ZOOM_MIN;
  const scale = within(direction > 0 ? from * ZOOM_STEP : from / ZOOM_STEP, ZOOM_MIN, ZOOM_MAX);
  const centre = { x: finite(stage.width) / 2, y: finite(stage.height) / 2 };
  return restView(zoomAbout(view, centre, scale, stage), stage, fitted);
}

export function canStep(view: ZoomView, direction: 1 | -1): boolean {
  return direction > 0 ? finite(view.scale) < ZOOM_MAX - NEARLY : isZoomed(view);
}

/**
 * Does a moving touch belong to the picture and not to the swipes? Two fingers always do; one does once the picture
 * is zoomed, so looking around it never turns the page or puts the player away.
 */
export function zoomTakesTouch(view: ZoomView, fingers: number): boolean {
  return finite(fingers) >= 2 || isZoomed(view);
}

/** The words between the minus and the plus. */
export function zoomLabel(view: ZoomView): string {
  return isZoomed(view) ? `${Math.round(finite(view.scale) * 100)}%` : 'Fit';
}
