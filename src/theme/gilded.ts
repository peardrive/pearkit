/**
 * The gilded look: richer than the emboss, for the few marks that should stand out (the favourites star, the
 * host's crown). The owner, 2026-12-05. Four parts, drawn by `Icon` when it is given `gilded`:
 *
 *  1. a vertical gradient fill (gold, or grey for "off" and "offline"),
 *  2. a thin darker rim (55% opacity, a 48th of the glyph's square wide),
 *  3. a sheen: the glyph again on top, white from 85% at the top to nothing halfway down, drawn at 55%,
 *  4. a short drop shadow under it (0 1.5px 1.5px, black at 60%, at 24 px; scaled with the size).
 *
 * Like `shade()`, it never throws: a colour it cannot read gives `null`, and the icon is drawn plain.
 */
import { shade } from './emboss';

/** `gold` and `grey` are the two named looks; any other colour is gilded from itself. */
export type GildedLook = 'gold' | 'grey' | (string & {});

interface GildedStop {
  offset: number;
  color: string;
}

export interface GildedPaint {
  /** The fill, top to bottom. */
  stops: GildedStop[];
  /** The rim's colour (drawn at `rimOpacity`). */
  rim: string;
  rimOpacity: number;
}

const GOLD_PAINT: GildedPaint = {
  stops: [
    { offset: 0, color: '#fff0b0' },
    { offset: 0.35, color: '#f6c84c' },
    { offset: 0.75, color: '#e3a52b' },
    { offset: 1, color: '#a8701a' },
  ],
  rim: '#7a4f0e',
  rimOpacity: 0.55,
};

const GREY_PAINT: GildedPaint = {
  stops: [
    { offset: 0, color: '#b9bec6' },
    { offset: 1, color: '#6d727a' },
  ],
  rim: '#3a3d42',
  rimOpacity: 0.55,
};

/**
 * The paint for a gilded glyph, or `null` when the look is a colour that cannot be read (the icon is then drawn
 * plain, in its `color`). A colour other than gold and grey gets the same four bands made from itself.
 */
export function gildedPaint(look: GildedLook | null | undefined): GildedPaint | null {
  if (look === 'gold') return GOLD_PAINT;
  if (look === 'grey' || look === 'gray') return GREY_PAINT;
  if (typeof look !== 'string' || !look) return null;
  try {
    const light = shade(look, 0.6);
    // shade() hands an unreadable colour back unchanged: that is the sign to draw the icon plain.
    if (light === look && shade(look, -0.5) === look) return null;
    return {
      stops: [
        { offset: 0, color: light },
        { offset: 0.35, color: shade(look, 0.15) },
        { offset: 0.75, color: shade(look, -0.08) },
        { offset: 1, color: shade(look, -0.32) },
      ],
      rim: shade(look, -0.5),
      rimOpacity: 0.55,
    };
  } catch {
    return null;
  }
}

/** The rim's width in the glyph's own units: a 48th of its square (0.5 on the kit's 24 grid). */
export function gildedRimWidth(box: number): number {
  return Number.isFinite(box) && box > 0 ? box / 48 : 0.5;
}

/** The drop shadow under a gilded glyph of `size` px: 0 1.5px 1.5px black at 60% at 24 px, scaled. */
export function gildedShadow(size: number): { dy: number; blur: number; opacity: number; css: string } {
  const k = Number.isFinite(size) && size > 0 ? size / 24 : 1;
  const dy = +(1.5 * k).toFixed(2);
  const blur = +(1.5 * k).toFixed(2);
  return { dy, blur, opacity: 0.6, css: `drop-shadow(0px ${dy}px ${blur}px rgba(0,0,0,0.6))` };
}
