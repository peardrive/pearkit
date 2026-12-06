import React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { useTheme } from '@/theme/ThemeProvider';
import type { Theme } from '@/theme/tokens';
import { LinearGradient } from '@/components/foundations/LinearGradient/LinearGradient';
import { Text } from '@/components/foundations/Text/Text';
import { HostMark } from '@/components/people/HostMark/HostMark';

/** Gradient pairs for generated avatars (first three come from the Figma peer chips). */
export const avatarPalette = (theme: Theme): [string, string][] => [
  [theme.colors.primary, theme.colors['primary-strong']],
  [theme.colors.info, theme.colors.accent],
  ['#f0a46a', theme.colors.danger],
  [theme.colors.warning, '#f0a46a'],
  ['#a78bfa', theme.colors.info],
  [theme.colors.accent, theme.colors.success],
];

function hash(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return Math.abs(h);
}

export interface AvatarProps {
  /** Any stable string (peer key, user id). Picks the gradient deterministically. */
  seed: string;
  size?: number;
  /** Explicit gradient. */
  colors?: [string, string];
  /** Initials / short label drawn on top. */
  label?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  /**
   * A mark on the picture's top-right corner. `host`: the gold crown of the Space's host, online. `host-offline`:
   * the same crown in grey. It sits above the picture and clear of an online dot at the bottom-right.
   */
  mark?: AvatarMark;
}

export type AvatarMark = 'host' | 'host-offline';

/** Deterministic gradient avatar for peers and devices. */
export function Avatar({ seed, size = 18, colors, label, className, style, accessibilityLabel, mark }: AvatarProps) {
  const theme = useTheme();
  const palette = avatarPalette(theme);
  const pair = colors ?? palette[hash(seed) % palette.length];
  if (mark) {
    // The picture clips to its circle; the crown stands out past the corner, so it sits beside it in a box of
    // the same size that does not clip.
    return (
      <View className={className} style={[{ width: size, height: size }, style]}>
        <Avatar seed={seed} size={size} colors={colors} label={label} accessibilityLabel={accessibilityLabel} />
        <HostMark avatarSize={size} state={mark === 'host' ? 'online' : 'offline'} />
      </View>
    );
  }
  return (
    <View
      accessible={!!accessibilityLabel}
      accessibilityLabel={accessibilityLabel}
      className={cn('items-center justify-center overflow-hidden rounded-full', className)}
      style={[{ width: size, height: size }, style]}
    >
      <LinearGradient colors={pair} direction="to-bottom-right" radius={size / 2} />
      {label ? (
        <Text weight="bold" tone="primary-foreground" style={{ fontSize: Math.max(8, size * 0.42) }}>
          {label.slice(0, 2).toUpperCase()}
        </Text>
      ) : null}
    </View>
  );
}
