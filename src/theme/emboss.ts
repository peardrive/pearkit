/**
 * The embossed look: a pad that stands a little proud of the glass it sits on, lit from above, and a glyph
 * shaded the same way. The dock, the glass bars and the organization tabs use it, so every raised control in
 * every app is lit the same. Nothing here is sharp: the highlights and shadows are blurred a pixel or two, so a
 * pad reads as a shape with depth, never as an outline.
 */
import type { ViewStyle } from 'react-native';
import type { Theme } from './tokens';
import { withAlpha } from './createTheme';

/** Any colour an app may pass (`#rgb`, `#rrggbb`, `#rrggbbaa`, `rgb()`, `rgba()`) as channels and alpha, or null. */
function parseColor(color: string): { r: number; g: number; b: number; a: number } | null {
  const c = color.trim();
  const fn = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i.exec(c);
  if (fn) {
    const a = fn[4] === undefined ? 1 : fn[4].endsWith('%') ? parseFloat(fn[4]) / 100 : parseFloat(fn[4]);
    return { r: +fn[1]!, g: +fn[2]!, b: +fn[3]!, a };
  }
  if (!/^#?[0-9a-f]{3,8}$/i.test(c)) return null;
  let h = c.replace('#', '');
  if (h.length === 3 || h.length === 4)
    h = h
      .split('')
      .map((x) => x + x)
      .join('');
  if (h.length !== 6 && h.length !== 8) return null;
  const n = parseInt(h.slice(0, 6), 16);
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a };
}

/**
 * A colour lightened (amount > 0, towards white) or darkened (amount < 0, towards black) by a fraction. Hex in,
 * hex out; a see-through colour keeps its alpha (as rgba). A colour it cannot read comes back unchanged: shading
 * is decoration and never breaks a screen.
 */
export function shade(color: string, amount: number): string {
  const p = parseColor(color);
  if (!p) return color;
  const to = amount >= 0 ? 255 : 0;
  const k = Math.min(1, Math.abs(amount));
  const mix = (c: number) => Math.round(c + (to - c) * k);
  if (p.a < 1) return `rgba(${mix(p.r)},${mix(p.g)},${mix(p.b)},${+p.a.toFixed(3)})`;
  const h = (n: number) => n.toString(16).padStart(2, '0');
  return `#${h(mix(p.r))}${h(mix(p.g))}${h(mix(p.b))}`;
}

/** The two ends of the subtle gradient a filled, embossed glyph is painted with: a touch lighter at the top. */
export function embossGradient(color: string): { top: string; bottom: string } {
  return { top: shade(color, 0.14), bottom: shade(color, -0.12) };
}

export interface EmbossPadOptions {
  /** The chosen one: a touch brighter, lifted a little more. */
  active?: boolean;
  /** Paint the pad with the primary instead of the neutral overlay (a lit glass-bar circle). */
  primary?: boolean;
}

/**
 * The style of a raised pad: a faint top-to-bottom wash of the overlay (lighter above), a soft inner highlight
 * along the top edge, a soft inner shadow along the bottom, and a short drop shadow under it. On the web the
 * wash is a gradient; elsewhere a flat tint, since a View cannot paint a gradient.
 */
export function embossPad(theme: Theme, { active, primary }: EmbossPadOptions = {}, web = true): ViewStyle {
  const base = primary ? theme.colors.primary : theme.colors.overlay;
  const [hi, lo] = primary ? (active ? [0.34, 0.16] : [0.22, 0.1]) : active ? [0.15, 0.06] : [0.09, 0.03];
  const wash = web
    ? { backgroundImage: `linear-gradient(180deg, ${withAlpha(base, hi)}, ${withAlpha(base, lo)})` }
    : { backgroundColor: withAlpha(base, (hi + lo) / 2) };
  const light = active ? 0.16 : 0.1;
  const dark = active ? 0.34 : 0.26;
  const drop = active ? '0px 2px 6px -1px rgba(0,0,0,0.45)' : '0px 1px 2px rgba(0,0,0,0.28)';
  return {
    ...(wash as ViewStyle),
    boxShadow: `inset 0px 1px 1.5px rgba(255,255,255,${light}), inset 0px -1px 1.5px rgba(0,0,0,${dark}), ${drop}`,
  } as ViewStyle;
}

/**
 * The finish of an embossed glyph with a sheen (the owner, 2026-12-13: "embossed, filled, and clean icons … the modern
 * element … I've liked in the most recent icons", the gilded marks): the emboss, plus a thin rim of the glyph's own
 * colour darkened, a sheen of white over its top half, and a soft drop shadow. Softer than the gilded look, so it can
 * be on every icon. Change a number here and every sheened icon of every app follows.
 */
export const sheenFinish = {
  /** The sheen: white at `top` opacity at the top edge, gone by `reach` of the way down, the whole drawn at `opacity`. */
  sheen: { top: 0.9, reach: 0.55, opacity: 0.34 },
  /** The rim: the glyph's colour darkened by `darken`, at `opacity`, a `width`th of the glyph's square wide. */
  rim: { darken: 0.5, opacity: 0.42, width: 1 / 52 },
  /** The drop shadow at 24 px (scaled with the size): `dy` px down, `blur` px soft, black at `opacity`. */
  shadow: { dy: 1.2, blur: 1.4, opacity: 0.45 },
} as const;
