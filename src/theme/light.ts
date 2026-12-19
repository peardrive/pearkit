/**
 * The light: how the chosen thing on a screen shows itself (the owner, PearPlay's notes of 2026-12-13). No line round
 * it. The light starts where a line would be, at that brightness, and fades out over the page, "a backlight glow …
 * like I lifted it up off the surface and it gave a little gap behind it, and that's where the light was spilling
 * through". The chosen thing lifts a little, and its top edge catches the light (the emboss).
 *
 * One look for every app and every piece, set in one place:
 *
 * - `defaultLight` holds the numbers. A theme may carry its own (`createTheme(base, { light: { reach: 40 } })`), and
 *   everything lit under that theme follows.
 * - `lit(theme, state)` is the style for anything an app draws itself (a card, a face, a player button).
 * - `<LitEdge on>` is the lit top edge laid over a picture, for things whose own inner shadow a picture would cover.
 * - `<FocusLight />`, once near the root, lights every focusable kit piece (buttons, icon buttons, list rows) on the
 *   web, from the same numbers, through the `--pk-light` CSS variable the `ThemeProvider` sets.
 *
 * Change a number in `defaultLight` (or in a theme's `light`) and every chosen thing in every app changes with it.
 */
import type { ViewStyle } from 'react-native';
import type { Theme } from './tokens';
import { withAlpha } from './createTheme';

export interface LightLook {
  /** The tight light right at the edge, where a line would have been (opacity of the primary). */
  edge: number;
  /** The near glow (opacity). */
  near: number;
  /** The far glow (opacity), the light that reaches the page around it. */
  far: number;
  /** How far the far glow reaches, in px. The near glow reaches half of it, the edge an eighth. */
  reach: number;
  /** How far the chosen thing rises, in px. */
  lift: number;
  /** How much it grows (1.06 is 6%). */
  grow: number;
  /** The grow of a thing only hovered (a pointer over it): lifted, unlit. */
  hoverGrow: number;
  /** The shadow under the chosen thing (opacity of black); it is what makes it read as lifted. */
  drop: number;
  /** The lit top edge (opacity of white) and the shaded bottom one (opacity of black). */
  edgeLight: number;
  edgeShade: number;
  /** How long the light takes to come and go, in ms. */
  ms: number;
}

export const defaultLight: LightLook = {
  edge: 0.85,
  near: 0.5,
  far: 0.2,
  reach: 32,
  lift: 3,
  grow: 1.06,
  hoverGrow: 1.03,
  drop: 0.5,
  edgeLight: 0.3,
  edgeShade: 0.35,
  ms: 240,
};

/** The theme's light: `defaultLight`, with whatever the theme changed. */
export function lightOf(theme: Theme): LightLook {
  return theme.light ? { ...defaultLight, ...theme.light } : defaultLight;
}

/**
 * The light as a CSS `box-shadow`: three glows of `color` (the edge, near and far) and the drop shadow under it.
 * `strength` scales the glows (0.5 for something only half chosen). Without a drop shadow when `drop` is false (a
 * thing that does not lift, a flat row).
 */
export function lightShadow(color: string, look: LightLook = defaultLight, strength = 1, drop = true): string {
  const r = look.reach;
  const a = (x: number) => withAlpha(color, Math.min(1, x * strength));
  const glows = `0px 0px ${Math.round(r / 8)}px 1px ${a(look.edge)}, 0px 0px ${Math.round(r / 2)}px ${Math.round(r / 10)}px ${a(look.near)}, 0px 0px ${r}px ${Math.round(r / 5)}px ${a(look.far)}`;
  return drop ? `${glows}, 0px ${Math.round(r * 0.38)}px ${Math.round(r * 0.75)}px rgba(0,0,0,${look.drop})` : glows;
}

/** The lit top edge and shaded bottom edge, as an inset `box-shadow` (the emboss of a chosen thing). */
export function litEdgeShadow(look: LightLook = defaultLight): string {
  return `inset 0px 1.5px 0px rgba(255,255,255,${look.edgeLight}), inset 0px 0px 0px 1px rgba(255,255,255,${+(look.edgeLight / 4).toFixed(3)}), inset 0px -3px 6px rgba(0,0,0,${look.edgeShade})`;
}

export interface LitState {
  /** Chosen (focused): lit and lifted. */
  on?: boolean;
  /** A pointer over it: lifted a little, unlit. */
  hover?: boolean;
}

export interface LitOptions {
  /** Another colour of light than the theme's primary. */
  color?: string;
  /** Scale the light (0.5: half chosen). Default 1. */
  strength?: number;
  /** Rise and grow when chosen. Default true; false for a flat thing (a row, a word in a sentence). */
  lift?: boolean;
  /** Draw the lit edge as an inset shadow on this view itself (for a thing with no picture covering it). */
  edge?: boolean;
  /** The resting shadow when neither chosen nor hovered. Default a faint one; `none` for nothing. */
  rest?: string;
}

/**
 * The style of a thing that can be chosen: lit and lifted when `on`, lifted a little when hovered, at rest otherwise.
 * Web paints the light as a box-shadow; native draws the same shadow where the platform supports `boxShadow`.
 */
export function lit(theme: Theme, { on, hover }: LitState, opts: LitOptions = {}): ViewStyle {
  const look = lightOf(theme);
  const lift = opts.lift ?? true;
  const shadow = on
    ? lightShadow(opts.color ?? theme.colors.primary, look, opts.strength ?? 1, lift) +
      (opts.edge ? `, ${litEdgeShadow(look)}` : '')
    : hover && lift
      ? `0px ${Math.round(look.reach * 0.3)}px ${Math.round(look.reach * 0.7)}px rgba(0,0,0,${look.drop})`
      : (opts.rest ?? '0px 2px 6px rgba(0,0,0,0.25)');
  return {
    transform: lift
      ? [{ translateY: on ? -look.lift : 0 }, { scale: on ? look.grow : hover ? look.hoverGrow : 1 }]
      : undefined,
    boxShadow: shadow,
    transition: `transform ${Math.round(look.ms * 0.85)}ms ease, box-shadow ${look.ms}ms ease`,
  } as ViewStyle;
}

/**
 * The layer of a thing in a row whose light should shine behind its neighbours, never over them: the chosen one sits
 * one layer down. Put it on the outermost view of each thing in the row.
 */
export function litLayer(on: boolean): ViewStyle {
  return { zIndex: on ? 0 : 1 };
}

/**
 * The CSS that lights every focusable kit piece on the web, from the theme's `--pk-light` variables. Focus shows when
 * the browser says it should (`:focus-visible`), and always while the app says a remote or keyboard is in use
 * (`setKeysInUse(true)`), since a focus moved by script after a touch is never `:focus-visible` in Safari. A piece
 * that draws its own light says so with `data-light-own` and is left alone.
 */
export const FOCUS_LIGHT_CSS = `
:focus { outline: none; }
html[data-pk-keys] [tabindex]:focus:not([data-light-own]):not([data-focus-own]),
html[data-pk-keys] button:focus:not([data-light-own]):not([data-focus-own]),
[tabindex]:focus-visible:not([data-light-own]):not([data-focus-own]),
button:focus-visible:not([data-light-own]):not([data-focus-own]) {
  box-shadow: var(--pk-light), var(--pk-light-edge-top) !important;
  transform: translateY(-1px) scale(var(--pk-light-grow-small));
  transition: box-shadow var(--pk-light-ms) ease, transform var(--pk-light-ms) ease;
}
`;

/** The `--pk-light…` CSS variables of a theme (set on the web by the `ThemeProvider`). */
export function lightCssVariables(theme: Theme): Record<`--pk-${string}`, string> {
  const look = lightOf(theme);
  return {
    '--pk-light': lightShadow(theme.colors.primary, look, 1, false),
    '--pk-light-edge-top': `inset 0 1.5px 0 rgba(255,255,255,${look.edgeLight - 0.02})`,
    '--pk-light-grow-small': String(+(1 + (look.grow - 1) * 0.66).toFixed(3)),
    '--pk-light-ms': `${look.ms}ms`,
  };
}

/** Say whether a remote or keyboard is in use (the web): while it is, the focused thing is always lit. */
export function setKeysInUse(on: boolean) {
  if (typeof document === 'undefined') return;
  try {
    if (on) document.documentElement.dataset.pkKeys = '1';
    else delete document.documentElement.dataset.pkKeys;
  } catch {
    /* decoration only */
  }
}
