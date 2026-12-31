/**
 * What `HeldMessage` and `MessageDetails` share: the author's mark, the glass their surfaces are made of, and the way
 * back. Internal: not exported from the package.
 */
import React from 'react';
import { Platform, Pressable, type LayoutChangeEvent, type ViewStyle } from 'react-native';
import { Icon } from '@/icons/Icon';
import { Avatar } from '@/components/people/Avatar/Avatar';
import { pillGlass } from '@/components/conversation/EmojiReactions/glass';
import type { Theme } from '@/theme/tokens';
import { AgentMark } from './AgentMark';
import type { ChatAuthor } from './types';

/** The author's mark: the robot for an agent, the picture for a person. */
export function HeldMark({ author, size }: { author: ChatAuthor; size: number }) {
  return author.agent ? (
    <AgentMark size={size} />
  ) : (
    <Avatar seed={author.id} size={size} label={author.name.slice(0, 1).toUpperCase()} />
  );
}

/** The glass of the emoji pill, the list and the way back: one glass, kept with the pill (`pillGlass`). */
export const heldGlass = pillGlass;

/** How far the way back stands from the bottom: 18 above the safe area and the keyboard. */
export function heldBottom(inset: number | string | undefined, keyboard: number): number | string {
  if (typeof inset === 'number') return 18 + inset + keyboard;
  if (Platform.OS !== 'web') return 18 + keyboard;
  return `calc(${18 + keyboard}px + ${inset ?? 'env(safe-area-inset-bottom, 0px)'})`;
}

export interface HeldBackProps {
  onPress: () => void;
  theme: Theme;
  /** From the bottom: px, or a CSS length on the web (`heldBottom`). */
  bottom: number | string;
  onLayout?: (e: LayoutChangeEvent) => void;
}

/** The way back: one round button at the bottom left, where the thumb is. */
export function HeldBack({ onPress, theme, bottom, onLayout }: HeldBackProps) {
  return (
    <Pressable
      onPress={onPress}
      onLayout={onLayout}
      accessibilityRole="button"
      accessibilityLabel="Back"
      testID="held-back"
      className="absolute items-center justify-center rounded-full border border-overlay/[0.16] active:opacity-80"
      style={[heldGlass(theme), { left: 26, bottom, width: 56, height: 56 } as ViewStyle]}
    >
      <Icon name="chevron-left" solid emboss size={26} tone="foreground" />
    </Pressable>
  );
}
