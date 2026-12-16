import React from 'react';
import { Platform, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { useTheme } from '@/theme/ThemeProvider';
import { withAlpha } from '@/theme/createTheme';
import { embossPad } from '@/theme/emboss';
import { Icon } from '@/icons/Icon';
import { Tooltip } from '@/components/feedback/Tooltip/Tooltip';

/** The words of pinning, the same in every app. */
export const PIN_WORDS = {
  /** The button, resting. */
  pin: 'Pin',
  /** The button, pinned. */
  pinned: 'Pinned',
  /** Under a pinned panel's header. */
  note: 'Pinned. Stays as you move.',
} as const;

export interface PinButtonProps {
  pinned: boolean;
  onPinnedChange: (pinned: boolean) => void;
  /** The button's side in px. Default 30. */
  size?: number;
  disabled?: boolean;
  /** Show "Pin" / "Pinned" on hover. Default true. */
  tooltip?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Pin, dim to bright (P1, the owner, 2026-12-09): one solid pin throughout. Resting, it is a dim grey pin on a flat
 * button ("Pin"); pinned, the same pin at full ink on a raised, lit button ("Pinned"). It matches `PinnablePanel`,
 * which lifts out of the page when pinned.
 */
export function PinButton({
  pinned,
  onPinnedChange,
  size = 30,
  disabled,
  tooltip = true,
  className,
  style,
}: PinButtonProps) {
  const theme = useTheme();
  const web = Platform.OS === 'web';
  const label = pinned ? PIN_WORDS.pinned : PIN_WORDS.pin;
  const button = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: pinned, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => onPinnedChange(!pinned)}
      className={cn(
        'items-center justify-center rounded-[10px]',
        !pinned && 'hover:bg-overlay/[0.06] active:bg-overlay/[0.10]',
        web && !disabled && 'cursor-pointer',
        disabled && 'opacity-40',
        className,
      )}
      style={[{ width: size, height: size }, pinned ? embossPad(theme, { active: true }, web) : null, style]}
    >
      <View>
        <Icon
          name="pin-solid"
          size={Math.round(size * 0.56)}
          color={pinned ? theme.colors.foreground : withAlpha(theme.colors.foreground, 0.38)}
        />
      </View>
    </Pressable>
  );
  return tooltip ? <Tooltip label={label}>{button}</Tooltip> : button;
}
