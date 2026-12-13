import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { useTheme } from '@/theme/ThemeProvider';
import { withAlpha } from '@/theme/createTheme';
import { DockButton } from './DockButton';
import { DOCK_SIZES, type DockProps } from './dockTypes';

export * from './dockTypes';
export * from './DockButton';

/**
 * The dock at the bottom: the places of the app. By default one wide floating pill, like the Photos tab pill on
 * an iPhone, with the page showing through it blurred (`backdrop-filter`, as PearDrive's bars). With
 * `placement="edge"` it is a bar the width of the screen, fixed to the bottom edge. `size="lg"` is a little taller
 * with clearly bigger icons, and `labels={false}` leaves the icons alone.
 */
export function Dock({
  items,
  value,
  onChange,
  inset = 0,
  placement = 'float',
  size = 'md',
  labels = true,
  className,
  style,
}: DockProps) {
  const theme = useTheme();
  const measures = DOCK_SIZES[size];
  const buttons = items.map((it) => (
    <DockButton
      key={it.key}
      icon={it.icon}
      label={it.label}
      badge={it.badge}
      badgeTone={it.badgeTone}
      active={it.key === value}
      onPress={() => onChange(it.key)}
      height={measures.height}
      iconSize={measures.icon}
      minWidth={measures.minWidth}
      showLabel={labels}
    />
  ));
  if (placement === 'edge') {
    // A bar fixed to the bottom edge: the glass runs the whole width and down behind the home bar's inset.
    const bar = {
      backgroundColor: withAlpha(theme.colors.pane, 0.78),
      backdropFilter: 'blur(22px) saturate(1.5)',
      WebkitBackdropFilter: 'blur(22px) saturate(1.5)',
      boxShadow: 'inset 0px 1px 0px rgba(255,255,255,0.07), 0px -10px 28px rgba(0,0,0,0.35)',
      paddingBottom: typeof inset === 'number' ? 6 + inset : `calc(6px + ${inset})`,
    } as unknown as ViewStyle;
    return (
      <View
        accessibilityRole="tablist"
        className={cn(
          'absolute inset-x-0 bottom-0 z-10 flex-row items-center justify-around border-t border-overlay/[0.1] px-3 pt-1.5',
          className,
        )}
        style={[bar, style as ViewStyle]}
      >
        {buttons}
      </View>
    );
  }
  const glass = {
    backgroundColor: withAlpha(theme.colors.pane, 0.72),
    backdropFilter: 'blur(22px) saturate(1.5)',
    WebkitBackdropFilter: 'blur(22px) saturate(1.5)',
    boxShadow: 'inset 0px 1px 0px rgba(255,255,255,0.1), 0px 14px 34px rgba(0,0,0,0.55)',
  } as unknown as ViewStyle;
  const pad =
    typeof inset === 'number'
      ? ({ paddingBottom: 12 + inset } as ViewStyle)
      : ({ paddingBottom: `calc(12px + ${inset})` } as unknown as ViewStyle);
  return (
    <View
      pointerEvents="box-none"
      className={cn('absolute inset-x-0 bottom-0 z-10 items-center px-4', className)}
      style={[pad, style as ViewStyle]}
    >
      <View
        accessibilityRole="tablist"
        className="flex-row items-center gap-0.5 rounded-full border border-overlay/[0.13] p-1.5"
        style={glass}
      >
        {buttons}
      </View>
    </View>
  );
}
