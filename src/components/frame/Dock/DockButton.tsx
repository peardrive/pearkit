import React from 'react';
import { Platform, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { renderIcon, type IconSource } from '@/icons/Icon';
import { useTheme } from '@/theme/ThemeProvider';
import { embossPad } from '@/theme/emboss';
import type { StatusTone } from '@/theme/tones';
import { defaultTones } from '@/theme/tokens';
import { CountBadge } from '@/components/feedback/CountBadge/CountBadge';
import { Text } from '@/components/foundations/Text/Text';

export interface DockButtonProps {
  icon: IconSource;
  label: string;
  /** The chosen one: lifted a little more, the icon in the primary. */
  active?: boolean;
  badge?: number;
  /** The tone of the count. Default: the theme's `tones.badge` (`warning`, a light orange that says "come and look"). */
  badgeTone?: StatusTone;
  onPress: () => void;
  accessibilityLabel?: string;
  /** Height of the button. Default 48. */
  height?: number;
  /** Size of the icon. Default 20. */
  iconSize?: number;
  /** Least width of the button. Default 64. */
  minWidth?: number;
  /** The name under the icon. Default true. */
  showLabel?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * One place in the dock: a filled, embossed icon with its name under it, on a pad that stands a little proud
 * of the glass, lit from above. The chosen one is lifted more and its icon is painted in the primary.
 */
export function DockButton({
  icon,
  label,
  active,
  badge,
  badgeTone,
  onPress,
  accessibilityLabel,
  height = 48,
  iconSize = 20,
  minWidth = 64,
  showLabel = true,
  className,
  style,
}: DockButtonProps) {
  const web = Platform.OS === 'web';
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected: !!active }}
      aria-selected={!!active}
      className={cn(
        'items-center justify-center gap-0.5 rounded-full px-3',
        !active && 'hover:opacity-90 active:opacity-80',
        web && 'cursor-pointer select-none',
        className,
      )}
      style={[{ height, minWidth }, embossPad(theme, { active }, web), style]}
    >
      <View className="relative">
        {renderIcon(icon, { size: iconSize, tone: active ? 'primary' : 'icon-strong', emboss: true })}
        {badge ? (
          <CountBadge
            value={badge}
            tone={badgeTone ?? theme.tones?.badge ?? defaultTones.badge}
            max={99}
            className="absolute -right-2.5 -top-1.5"
          />
        ) : null}
      </View>
      {showLabel ? (
        <Text
          variant="micro"
          weight={active ? 'bold' : 'semibold'}
          tone={active ? 'foreground' : 'muted'}
          numberOfLines={1}
        >
          {label}
        </Text>
      ) : null}
    </Pressable>
  );
}
