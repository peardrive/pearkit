import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Platform,
  Pressable,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { cn } from '@/utils/cn';
import { renderIcon, type IconSource } from '@/icons/Icon';
import { Card } from '@/components/frame/Card/Card';
import { Text } from '@/components/foundations/Text/Text';

export interface SettingsBlockProps {
  title: string;
  /** The block's visual cue, before the title. */
  icon?: IconSource;
  /** A few quiet words at the right of the title (PearDrive's blurb: "its name and key"). */
  description?: string;
  /** Anything else at the right of the title (an "All settings" link). */
  trailing?: ReactNode;
  children?: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/** One settings block as PearDrive draws them: a card, a title with its icon and blurb, rows under it. */
export function SettingsBlock({ title, icon, description, trailing, children, className, style }: SettingsBlockProps) {
  return (
    <Card
      size="md"
      className={cn('gap-1', className)}
      style={style}
      accessibilityRole="summary"
      accessibilityLabel={title}
    >
      <View className="flex-row items-center gap-2 pb-1">
        {renderIcon(icon, { size: 16, tone: 'icon-strong' })}
        <Text variant="body-lg" weight="semibold" numberOfLines={1}>
          {title}
        </Text>
        <View className="min-w-0 flex-1 flex-row items-center justify-end gap-2">
          {description ? (
            <Text variant="caption" tone="subtle" numberOfLines={1} className="min-w-0 shrink">
              {description}
            </Text>
          ) : null}
          {trailing}
        </View>
      </View>
      {children}
    </Card>
  );
}

export interface SettingsRowProps {
  label: string;
  /** A quiet line under the label. */
  hint?: string;
  icon?: IconSource;
  /** What sits at the right: a `Toggle`, a `SegmentedControl`, a value `Text`, a `Button`. */
  control?: ReactNode;
  /** Makes the whole row pressable; without a `control` a chevron shows. */
  onPress?: () => void;
  /** A destructive row: the label in the danger colour. */
  destructive?: boolean;
  disabled?: boolean;
  /** Bottom hairline. Default true; the block's last row turns it off. */
  divider?: boolean;
  /**
   * A small sign just left of the control, on the same line: the host's crown beside "Host this Space", lit when
   * the switch is on.
   */
  mark?: ReactNode;
  /**
   * Show the row only while this is true: a row that belongs to a parent switch ("Announce as host" under "Host
   * this Space"). It opens (height and fade, about 280 ms) when the parent turns on and folds away when it turns
   * off; under reduced motion it appears and goes at once. Left out, the row is always there.
   */
  revealWhen?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/** How long a revealed row takes to open or fold. */
const SETTINGS_REVEAL_MS = 280;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let on = true;
    AccessibilityInfo.isReduceMotionEnabled?.()
      .then((v) => on && setReduced(!!v))
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (v) => setReduced(!!v));
    return () => {
      on = false;
      sub?.remove?.();
    };
  }, []);
  return reduced;
}

/** Opens and folds its child with the parent switch: the height and the opacity together. */
function Reveal({ shown, children }: { shown: boolean; children: ReactNode }) {
  const reduced = useReducedMotion();
  const [height, setHeight] = useState(0);
  const open = useRef(new Animated.Value(shown ? 1 : 0)).current;
  useEffect(() => {
    if (reduced) {
      open.setValue(shown ? 1 : 0);
      return;
    }
    const run = Animated.timing(open, {
      toValue: shown ? 1 : 0,
      duration: SETTINGS_REVEAL_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false, // height cannot go through the native driver
    });
    run.start();
    return () => run.stop();
  }, [shown, reduced, open]);
  return (
    <Animated.View
      testID="settings-reveal"
      pointerEvents={shown ? 'auto' : 'none'}
      aria-hidden={!shown}
      importantForAccessibility={shown ? 'auto' : 'no-hide-descendants'}
      accessibilityElementsHidden={!shown}
      style={{
        overflow: 'hidden',
        opacity: open,
        // Until the row has been measured it takes its own height when shown, so the first frame is right.
        height: height ? open.interpolate({ inputRange: [0, 1], outputRange: [0, height] }) : shown ? undefined : 0,
      }}
    >
      <View
        onLayout={(e) => {
          const h = Math.round(e.nativeEvent.layout.height);
          if (h && h !== height) setHeight(h);
        }}
      >
        {children}
      </View>
    </Animated.View>
  );
}

/** One line of a settings block: label (and hint) at the left, the control at the right. */
export function SettingsRow({
  label,
  hint,
  icon,
  control,
  onPress,
  destructive,
  disabled,
  divider = true,
  mark,
  revealWhen,
  className,
  style,
}: SettingsRowProps) {
  if (revealWhen !== undefined) {
    return (
      <Reveal shown={revealWhen}>
        <SettingsRow
          {...{ label, hint, icon, control, onPress, destructive, disabled, divider, mark, className, style }}
        />
      </Reveal>
    );
  }
  const web = Platform.OS === 'web';
  const Comp = onPress ? Pressable : View;
  return (
    <Comp
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={onPress ? label : undefined}
      accessibilityHint={onPress ? hint : undefined}
      accessibilityState={onPress ? { disabled: !!disabled } : undefined}
      className={cn(
        'min-h-[38px] flex-row items-center gap-2.5 py-2',
        divider && 'border-b border-overlay/[0.06]',
        onPress && 'hover:bg-overlay/[0.03] active:bg-overlay/[0.05]',
        onPress && web && !disabled && 'cursor-pointer',
        disabled && 'opacity-50',
        className,
      )}
      style={style}
    >
      {renderIcon(icon, { size: 16, tone: destructive ? 'danger' : 'icon' })}
      <View className="min-w-0 flex-1 gap-0.5">
        <Text variant="body-lg" weight="semibold" tone={destructive ? 'danger' : 'foreground'} numberOfLines={1}>
          {label}
        </Text>
        {hint ? (
          <Text variant="caption" tone="muted">
            {hint}
          </Text>
        ) : null}
      </View>
      {mark != null ? <View className="shrink-0 flex-row items-center">{mark}</View> : null}
      {control != null ? (
        <View className="shrink-0 flex-row items-center">
          {typeof control === 'string' ? (
            <Text variant="label" tone="muted" numberOfLines={1}>
              {control}
            </Text>
          ) : (
            control
          )}
        </View>
      ) : onPress ? (
        renderIcon('chevron-right', { size: 14, tone: 'subtle' })
      ) : null}
    </Comp>
  );
}
