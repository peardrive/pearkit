import React, { useId, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Svg, { Defs, LinearGradient as SvgLinearGradient, Path, Stop } from 'react-native-svg';
import { cn } from '@/utils/cn';
import { renderIcon, type IconSource } from '@/icons/Icon';
import { useTheme } from '@/theme/ThemeProvider';
import { withAlpha } from '@/theme/createTheme';
import { CountBadge } from '@/components/feedback/CountBadge/CountBadge';
import { Text } from '@/components/foundations/Text/Text';
import { EDGE_DEPTH, edgeInsets, framePath, tabOpening } from './folderTabsLogic';

export { tabOpening };

/* ───────────────────────── the frame ───────────────────────── */

export interface FolderTabPageProps {
  children?: React.ReactNode;
  /**
   * The opening in the top edge where the open tab joins the page, in px from the page's left edge.
   * Leave it out for a page with no tab above it.
   */
  opening?: { start: number; end: number } | null;
  /**
   * Leave the whole top edge to what stands above the page: draw only the corners, the sides and the bottom.
   * `FolderTabs` sets it, because there the row of tabs draws the top edge (so the gap is the open tab itself).
   * Default false.
   */
  openTop?: boolean;
  /** Corner radius. Default 12. */
  radius?: number;
  /** Square the top-left corner, where a row of tabs starts. Default true. */
  squareTopLeft?: boolean;
  /** How far down the lit edge runs before it has faded out, in px. Default 110. */
  fade?: number;
  /** Light the edge (the open page). Default true; false leaves only the faint frame. */
  lit?: boolean;
  /** Inner padding. Default true (8px). */
  padded?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * A framed page: a faint frame all round, and a `primary` edge across the top that turns the corners
 * and fades out down the sides. Under `FolderTabs` it is the open tab's page; on its own it frames any
 * panel that should read as "the one in use".
 */
export function FolderTabPage({
  children,
  opening = null,
  openTop = false,
  radius = 12,
  squareTopLeft = true,
  fade = 110,
  lit = true,
  padded = true,
  className,
  style,
}: FolderTabPageProps) {
  const theme = useTheme();
  const id = `pk-ftp-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [size, setSize] = useState({ w: 0, h: 0 });
  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width !== size.w || height !== size.h) setSize({ w: width, h: height });
  };
  const d =
    size.w > 0 && size.h > 0 ? framePath(size.w, size.h, radius, squareTopLeft ? 0 : radius, opening, openTop) : null;
  return (
    <View
      onLayout={onLayout}
      className={cn('relative bg-overlay/[0.03]', padded && 'p-2', className)}
      style={[{ borderRadius: radius, borderTopLeftRadius: squareTopLeft ? 0 : radius }, style]}
    >
      {d ? (
        <Svg pointerEvents="none" width={size.w} height={size.h} style={StyleSheet.absoluteFill}>
          <Defs>
            <SvgLinearGradient id={id} x1="0" y1="0" x2="0" y2={fade} gradientUnits="userSpaceOnUse">
              <Stop offset={0} stopColor={theme.colors.primary} stopOpacity={0.68} />
              <Stop offset={14 / fade} stopColor={theme.colors.primary} stopOpacity={0.68} />
              <Stop offset={44 / fade} stopColor={theme.colors.primary} stopOpacity={0.27} />
              <Stop offset={1} stopColor={theme.colors.primary} stopOpacity={0} />
            </SvgLinearGradient>
          </Defs>
          {/* the rest of the frame, barely there */}
          <Path d={d} fill="none" stroke={theme.colors.overlay} strokeOpacity={0.045} strokeWidth={1} />
          {lit ? (
            <>
              {/* a soft glow under the lit edge, then the edge itself */}
              <Path d={d} fill="none" stroke={`url(#${id})`} strokeOpacity={0.22} strokeWidth={4} />
              <Path d={d} fill="none" stroke={`url(#${id})`} strokeWidth={1} />
            </>
          ) : null}
        </Svg>
      ) : null}
      {children}
    </View>
  );
}

/* ───────────────────────── the row's part of the edge ───────────────────────── */

// The lit edge where it runs along the top of the page: the edge itself, then the two rows of glow under it.
// The same strengths as the page's own stroke (0.68 over a 0.22 glow), so the row's pieces and the page's
// corners read as one line.
function TopEdge({ style, testID }: { style?: StyleProp<ViewStyle>; testID?: string }) {
  const theme = useTheme();
  const c = theme.colors.primary;
  return (
    <View pointerEvents="none" aria-hidden testID={testID} style={[{ height: EDGE_DEPTH }, style]}>
      <View style={{ height: 1, backgroundColor: withAlpha(c, 0.73) }} />
      <View style={{ height: 1, backgroundColor: withAlpha(c, 0.15) }} />
      <View style={{ height: 1, backgroundColor: withAlpha(c, 0.075) }} />
    </View>
  );
}

// Longer than any row of tabs: the open tab's two pieces of edge run this far and are cut off where the row ends.
const WING = 10000;

/* ───────────────────────── the tabs ───────────────────────── */

export interface FolderTab {
  value: string;
  label: string;
  icon?: IconSource;
  /** A quiet count after the label. */
  count?: number | string;
  disabled?: boolean;
}

export interface FolderTabsProps {
  tabs: FolderTab[];
  /** The open tab's `value`. */
  value: string;
  onChange: (value: string) => void;
  /** The open tab's page. */
  children?: React.ReactNode;
  /** Something at the end of the tab row, e.g. a search button. */
  trailing?: React.ReactNode;
  /**
   * Something before the tabs, e.g. the page's title. It takes the room the tabs leave, so the tabs sit at the
   * end of the row; the page's edge still opens exactly under the open tab. Without it the tabs start at the left.
   * Inset it yourself (see `rowClassName`).
   */
  leading?: React.ReactNode;
  /** Draw each tab as its icon alone; the label stays its name for a screen reader. Default false. */
  iconOnly?: boolean;
  /** Size of the tabs' icons. Default 14, or 18 with `iconOnly`. */
  iconSize?: number;
  /** Square the page's top-left corner. Default true, or false with `leading` (no tab starts in that corner). */
  squareTopLeft?: boolean;
  /** Page corner radius. Default 12. */
  radius?: number;
  /** Inner padding of the page. Default true. */
  padded?: boolean;
  className?: string;
  /**
   * The row the tabs are in (with `leading` and `trailing`): a height, a safe-area padding at the top, a drag
   * region. No padding at its sides: the row carries the page's top edge and must be as wide as the page, so
   * `leading` and `trailing` keep their own distance from the ends.
   */
  rowClassName?: string;
  rowStyle?: StyleProp<ViewStyle>;
  pageClassName?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/**
 * Folder tabs: a row of tabs whose open one is lit and opens straight into its page, with the page's
 * edge running on from the tab, across the top, round the corners and fading down the sides. The page
 * is a `FolderTabPage`. When the tabs outgrow the row they scroll sideways.
 *
 * How it holds together: the top edge belongs to the row, not to the page. The open tab carries the edge away
 * from itself to both sides, what stands before and after the tabs carries it on to the corners, and the page
 * draws the corners, the sides and the bottom. The gap in the edge is the open tab, so the two cannot part
 * when the window changes size or the tabs scroll. Nothing is measured.
 */
export function FolderTabs({
  tabs,
  value,
  onChange,
  children,
  trailing,
  leading,
  iconOnly = false,
  iconSize = iconOnly ? 18 : 14,
  squareTopLeft = leading == null,
  radius = 12,
  padded = true,
  className,
  rowClassName,
  rowStyle,
  pageClassName,
  style,
  accessibilityLabel = 'Tabs',
}: FolderTabsProps) {
  const theme = useTheme();
  const ends = edgeInsets(radius, squareTopLeft);
  const anyOpen = tabs.some((t) => t.value === value);
  const glow: ViewStyle =
    Platform.OS === 'web'
      ? ({
          boxShadow: `0 -8px 22px -8px ${withAlpha(theme.colors.primary, 0.5)}, inset 0 1px 0 ${withAlpha(theme.colors.primary, 0.2)}`,
        } as ViewStyle)
      : {
          shadowColor: theme.colors.primary,
          shadowOpacity: 0.45,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: -4 },
        };

  return (
    <View className={cn('min-w-0', className)} style={style}>
      {/* the row lies EDGE_DEPTH over the page's top: the edge it draws is the page's first row of pixels */}
      <View className={cn('flex-row items-end', rowClassName)} style={[rowStyle, { marginBottom: -EDGE_DEPTH }]}>
        {leading != null ? (
          <View className="min-w-0 flex-1 self-stretch pr-1.5" style={{ paddingBottom: EDGE_DEPTH }}>
            {leading}
            <TopEdge
              testID="pk-folder-edge-leading"
              style={{ position: 'absolute', left: ends.left, right: 0, bottom: 0 }}
            />
          </View>
        ) : ends.left > 0 ? (
          <View style={{ width: ends.left }} />
        ) : null}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className={leading != null ? 'min-w-0 shrink grow-0' : 'min-w-0 flex-1'}
          // pt: room for the open tab's glow, which a scrolling row would otherwise clip. The row of tabs fills
          // the strip and cuts off what leaves it, so the open tab's edge ends where the strip does.
          contentContainerClassName="items-end gap-[3px] overflow-hidden pt-2.5"
          contentContainerStyle={{ flexGrow: 1, paddingBottom: EDGE_DEPTH }}
          accessibilityRole={Platform.OS === 'web' ? ('tablist' as never) : undefined}
          accessibilityLabel={accessibilityLabel}
        >
          {tabs.map((t, i) => {
            const on = t.value === value;
            return (
              <Pressable
                key={t.value}
                onPress={() => !on && onChange(t.value)}
                disabled={t.disabled}
                accessibilityRole="tab"
                accessibilityLabel={t.label}
                accessibilityState={{ selected: on, disabled: !!t.disabled }}
                // react-native-web 0.21 no longer writes accessibilityState into the page: say it in ARIA too
                aria-selected={on}
                className={cn(
                  'flex-row items-center gap-1.5 rounded-t-[11px] border border-b-0',
                  iconOnly ? 'px-[15px] pb-[9px] pt-2' : 'px-[13px] pb-[7px] pt-1.5',
                  Platform.OS === 'web' && 'cursor-pointer select-none',
                  on
                    ? 'z-10 border-primary/60 bg-overlay/[0.03]'
                    : 'border-overlay/[0.08] bg-overlay/[0.03] hover:bg-overlay/[0.06]',
                  t.disabled && 'opacity-40',
                  i === 0 && 'ml-0',
                )}
                style={on ? glow : undefined}
              >
                {renderIcon(t.icon, { size: iconSize, tone: on ? 'primary' : 'icon' })}
                {iconOnly && t.icon != null ? null : (
                  <Text
                    variant="body"
                    weight={on ? 'semibold' : 'medium'}
                    tone={on ? 'primary-text' : 'muted'}
                    numberOfLines={1}
                  >
                    {t.label}
                  </Text>
                )}
                {t.count != null ? <CountBadge value={t.count} /> : null}
                {on ? (
                  <>
                    {/* the page's top edge, carried by the open tab: away from it to both sides, none under it */}
                    <TopEdge
                      testID="pk-folder-edge-before"
                      style={{ position: 'absolute', top: '100%', right: '100%', width: WING }}
                    />
                    <TopEdge
                      testID="pk-folder-edge-after"
                      style={{ position: 'absolute', top: '100%', left: '100%', width: WING }}
                    />
                  </>
                ) : null}
              </Pressable>
            );
          })}
          {anyOpen ? null : (
            <TopEdge testID="pk-folder-edge-closed" style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }} />
          )}
        </ScrollView>
        {trailing != null ? (
          <View className="flex-row items-end self-stretch pl-1.5" style={{ paddingBottom: EDGE_DEPTH }}>
            {trailing}
            <TopEdge
              testID="pk-folder-edge-trailing"
              style={{ position: 'absolute', left: 0, right: ends.right, bottom: 0 }}
            />
          </View>
        ) : (
          <View style={{ width: ends.right }} />
        )}
      </View>
      <FolderTabPage openTop radius={radius} squareTopLeft={squareTopLeft} padded={padded} className={pageClassName}>
        {children}
      </FolderTabPage>
    </View>
  );
}
