import React, { createContext, useContext, useId, type ReactNode } from 'react';
import Svg, { Defs, G, LinearGradient, Path, Stop } from 'react-native-svg';
import { Platform, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { embossGradient, shade, sheenFinish } from '@/theme/emboss';
import { gildedPaint, gildedRimWidth, gildedShadow, type GildedLook } from '@/theme/gilded';
import type { ColorToken } from '@/theme/tokens';
import { iconRegistry, type IconName } from './registry';
import { iconFor } from './solid';

export interface IconProps {
  name: IconName;
  /** Pixel size (icons are square). Default 16. */
  size?: number;
  /** Theme token to colour the icon with. Default `icon`. Ignored when `color` is set. */
  tone?: ColorToken;
  /** Any CSS/RN colour string — wins over `tone`. */
  color?: string;
  /** Override the stroke width of outline icons (the source grid is 24px / 1.5). */
  strokeWidth?: number;
  /**
   * The raised look of the dock and the glass bars: the glyph painted with a barely-there gradient (a touch
   * lighter at the top), a soft highlight along its top edge and a soft shadow under its bottom one. Meant for
   * the filled icons (`home`, `bell-fill`, `folder-fill`…); an outline icon only gets the gradient.
   */
  emboss?: boolean;
  /**
   * With the emboss, the finish of the newest marks, softer than the gilded one: a thin rim of the glyph's own colour,
   * a sheen over its top half and a soft drop shadow (`sheenFinish`). Left out, `IconLook` decides.
   */
  sheen?: boolean;
  /** Draw the icon's solid form (`solidIcon`) where it has one. Left out, `IconLook` decides. */
  solid?: boolean;
  /**
   * The gilded look, for marks that should stand out (the favourites star, the host's crown): a gold (or grey)
   * gradient, a thin darker rim, a sheen over the top half and a short drop shadow. `gold` when it is on or online,
   * `grey` when it is off or offline; any other colour is gilded from itself. Draws the solid form, and wins over
   * `emboss`. A colour it cannot read draws the icon plain: it never throws.
   */
  gilded?: GildedLook;
  className?: string;
  style?: StyleProp<ViewStyle>;
  /** Make the icon visible to screen readers. Decorative (hidden) by default. */
  accessibilityLabel?: string;
}

type PathDef = {
  d: string;
  stroke?: boolean;
  fill?: boolean;
  evenodd?: boolean;
  strokeWidth?: number;
  strokeLinecap?: 'round' | 'butt' | 'square';
  strokeLinejoin?: 'round' | 'miter' | 'bevel';
  strokeMiterlimit?: number;
};

/** How every icon inside it is drawn unless an icon says otherwise. */
export interface IconLookValue {
  /** The solid form of every icon that has one (`solidIcon`). */
  solid?: boolean;
  /** Emboss every filled glyph: lit from above, a tiny shadow under it. Outline glyphs stay flat. */
  emboss?: boolean;
  /** With `emboss`: every embossed glyph also gets the sheen finish (a rim, a sheen, a soft shadow). */
  sheen?: boolean;
}
const IconLookContext = createContext<IconLookValue>({});

/**
 * The look of every icon of an app, set once around it: `<IconLook solid emboss>`. The phone app uses it so every
 * icon of the kit, in every piece, is the solid, embossed one (the owner, 2026-12-05), without each piece asking.
 * `<IconLook solid emboss sheen>` adds the finish of the newest marks (2026-12-13).
 */
export function IconLook({ children, ...look }: IconLookValue & { children?: ReactNode }) {
  return <IconLookContext.Provider value={look}>{children}</IconLookContext.Provider>;
}

/**
 * Renders a glyph from the pearkit icon set with `react-native-svg`
 * (works on iOS, Android, web and Electron).
 */
export function Icon({
  name,
  size = 16,
  tone = 'icon',
  color,
  strokeWidth,
  emboss: embossAsked,
  sheen: sheenAsked,
  solid,
  gilded,
  className,
  style,
  accessibilityLabel,
}: IconProps) {
  const theme = useTheme();
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const look = useContext(IconLookContext);
  const def = iconRegistry[iconFor(name, solid ?? (gilded ? true : look.solid))];
  if (!def) {
    if (__DEV__) console.warn(`[pearkit] Unknown icon "${String(name)}"`);
    return null;
  }
  // The square the glyph is drawn in: 24 for the kit's own, 256 for the solid ones from Phosphor.
  const box = (def as { box?: number }).box ?? 24;
  const filled = (def.paths as readonly PathDef[]).every((sp) => sp.fill && !sp.stroke);
  const gild = gilded ? gildedPaint(gilded) : null;
  const emboss = !gild && (embossAsked ?? (!!look.emboss && filled));
  const c = color ?? theme.colors[tone];
  const paint = gild ? `url(#pk-gild-${id})` : emboss ? `url(#pk-emboss-${id})` : c;
  const gradient = emboss ? embossGradient(c) : null;
  const sheen = emboss && (sheenAsked ?? !!look.sheen);
  // The rim: a fill-only glyph gets a thin darker outline of its own shape. Stroked glyphs keep their stroke.
  const rim = gild
    ? { color: gild.rim, opacity: gild.rimOpacity, width: gildedRimWidth(box) }
    : sheen
      ? {
          color: shade(c, -sheenFinish.rim.darken),
          opacity: sheenFinish.rim.opacity,
          width: box * sheenFinish.rim.width,
        }
      : null;
  const paths = (fillWith: string, strokeWith: string, withRim = false) =>
    (def.paths as readonly PathDef[]).map((sp, i) => (
      <Path
        key={i}
        d={sp.d}
        fill={sp.fill ? fillWith : 'none'}
        fillRule={sp.evenodd ? 'evenodd' : undefined}
        stroke={sp.stroke ? strokeWith : withRim && rim ? rim.color : undefined}
        strokeOpacity={!sp.stroke && withRim && rim ? rim.opacity : undefined}
        strokeWidth={sp.stroke ? (strokeWidth ?? sp.strokeWidth) : withRim && rim ? rim.width : undefined}
        strokeLinecap={sp.strokeLinecap}
        strokeLinejoin={sp.strokeLinejoin ?? (withRim ? 'round' : undefined)}
        strokeMiterlimit={sp.strokeMiterlimit}
      />
    ));
  // The drop shadow: blurred on the web (a CSS filter follows the glyph's shape); elsewhere a soft copy of the
  // glyph set just below it, since a native view cannot blur.
  const k = size / 24;
  const shadow = gild
    ? gildedShadow(size)
    : sheen
      ? {
          dy: +(sheenFinish.shadow.dy * k).toFixed(2),
          css: `drop-shadow(0px ${+(sheenFinish.shadow.dy * k).toFixed(2)}px ${+(sheenFinish.shadow.blur * k).toFixed(2)}px rgba(0,0,0,${sheenFinish.shadow.opacity}))`,
        }
      : null;
  const web = Platform.OS === 'web';
  // The emboss lifts the glyph by 0.6 of a grid unit: a shadow copy sits that far below it and a highlight copy
  // that far above, each showing along one edge only. Enough to be felt at 20 px, not enough to be seen.
  const lift = (0.6 * box) / 24;
  return (
    <View
      className={className}
      style={[
        { width: size, height: size },
        shadow && web ? ({ filter: shadow.css } as unknown as ViewStyle) : null,
        style,
      ]}
      accessible={!!accessibilityLabel}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
      pointerEvents="none"
    >
      <Svg width={size} height={size} viewBox={`0 0 ${box} ${box}`} fill="none">
        {gild ? (
          <Defs>
            <LinearGradient id={`pk-gild-${id}`} x1="0" y1="0" x2="0" y2="1">
              {gild.stops.map((st) => (
                <Stop key={st.offset} offset={String(st.offset)} stopColor={st.color} />
              ))}
            </LinearGradient>
            <LinearGradient id={`pk-sheen-${id}`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#ffffff" stopOpacity={0.85} />
              <Stop offset="0.5" stopColor="#ffffff" stopOpacity={0} />
            </LinearGradient>
          </Defs>
        ) : null}
        {shadow && !web ? (
          <G opacity={0.3} transform={`translate(0 ${(shadow.dy * box) / size})`}>
            {paths('#000000', '#000000')}
          </G>
        ) : null}
        {gradient ? (
          <Defs>
            <LinearGradient id={`pk-emboss-${id}`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={gradient.top} />
              <Stop offset="1" stopColor={gradient.bottom} />
            </LinearGradient>
            {sheen ? (
              <LinearGradient id={`pk-sheen-${id}`} x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#ffffff" stopOpacity={sheenFinish.sheen.top} />
                <Stop offset={String(sheenFinish.sheen.reach)} stopColor="#ffffff" stopOpacity={0} />
              </LinearGradient>
            ) : null}
          </Defs>
        ) : null}
        {emboss ? (
          <G opacity={0.3} transform={`translate(0 ${lift})`}>
            {paths('#000000', '#000000')}
          </G>
        ) : null}
        {emboss ? (
          <G opacity={0.22} transform={`translate(0 ${-lift})`}>
            {paths('#ffffff', '#ffffff')}
          </G>
        ) : null}
        {paths(paint, paint, !!rim)}
        {gild ? <G opacity={0.55}>{paths(`url(#pk-sheen-${id})`, `url(#pk-sheen-${id})`)}</G> : null}
        {sheen ? (
          <G opacity={sheenFinish.sheen.opacity}>{paths(`url(#pk-sheen-${id})`, `url(#pk-sheen-${id})`)}</G>
        ) : null}
      </Svg>
    </View>
  );
}

/** Anything that can be passed where pearkit accepts an icon: a name or your own element. */
export type IconSource = IconName | React.ReactElement;

/** Render an `IconSource` with default props applied to named icons. */
export function renderIcon(icon: IconSource | undefined | null, defaults: Omit<IconProps, 'name'> = {}) {
  if (icon == null) return null;
  if (typeof icon === 'string') return <Icon name={icon} {...defaults} />;
  return icon;
}
