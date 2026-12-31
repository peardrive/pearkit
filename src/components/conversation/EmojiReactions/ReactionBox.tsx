import React, { useEffect, useMemo } from 'react';
import { Platform, Pressable, useWindowDimensions, View, type ViewStyle } from 'react-native';
import { AppModal as Modal } from '@/utils/AppModal';
import { vars } from 'nativewind';
import { cn } from '@/utils/cn';
import { useTheme } from '@/theme/ThemeProvider';
import { themeToCssVariables } from '@/theme/createTheme';
import { useReducedMotion } from '@/utils/useReducedMotion';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { Text } from '@/components/foundations/Text/Text';
import {
  boxPlace,
  isHeart,
  pillReactions,
  sendReaction,
  showReaction,
  PILL_MAX,
  type ReactionAnchor,
} from './reactionsLogic';

const CELL = 34;
const PAD = 5;
const GAP = 2;

export interface ReactionBoxProps {
  open: boolean;
  onClose: () => void;
  /** An emoji picked (the heart as '+'). The box closes. */
  onPick: (c: string) => void;
  /** The button it opens from, in window coordinates. Without one it opens in the middle of the window. */
  anchor?: ReactionAnchor | null;
  /** The person's most recent or most used, first first; the standard set fills the rest. */
  recent?: readonly string[];
  /** How many the pill holds, 6 to 8. Default 8. */
  count?: number;
  /** The "more" button at the pill's right end: opens the full emoji list. Left out, no button. */
  onMore?: () => void;
}

function Cell({ c, onPick, reduced }: { c: string; onPick: (c: string) => void; reduced: boolean }) {
  return (
    <Pressable
      onPress={() => onPick(c)}
      accessibilityRole="menuitem"
      accessibilityLabel={isHeart(c) ? 'Heart' : c}
      className={cn(
        'items-center justify-center rounded-full hover:bg-overlay/[0.10] focus:bg-overlay/[0.10] active:bg-overlay/[0.14]',
        Platform.OS === 'web' && 'cursor-pointer',
      )}
      style={(state) => {
        const lift = !reduced && (state as { hovered?: boolean }).hovered;
        return { width: CELL, height: CELL, transform: [{ scale: lift ? 1.15 : 1 }] };
      }}
    >
      {/* emoji-ok: reaction content */}
      <Text style={{ fontSize: 19, lineHeight: CELL - 6 }}>{showReaction(c)}</Text>
    </Pressable>
  );
}

/**
 * The box of emoji: a pill of the person's 6 to 8 (most recent or most used, then the standard set), and a "more"
 * button at its right end for any other. It sits above the button it opens from (below when there is no room),
 * inside the window. A pick sends it and closes the box; a press anywhere else, or Escape, closes it.
 */
export function ReactionBox({ open, onClose, onPick, anchor, recent, count = PILL_MAX, onMore }: ReactionBoxProps) {
  const theme = useTheme();
  const themeVars = useMemo(() => vars(themeToCssVariables(theme)), [theme]);
  const screen = useWindowDimensions();
  const reduced = useReducedMotion();
  const emojis = useMemo(() => pillReactions(recent, count), [recent, count]);
  const width = PAD * 2 + emojis.length * CELL + (emojis.length - 1) * GAP + (onMore ? GAP + 30 : 0) + 2;
  const height = PAD * 2 + CELL + 2;

  useEffect(() => {
    if (!open || Platform.OS !== 'web' || typeof window === 'undefined') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, onClose]);

  const place = anchor
    ? boxPlace(anchor, { width, height }, screen)
    : {
        left: Math.max(8, Math.round((screen.width - width) / 2)),
        top: Math.max(8, Math.round((screen.height - height) / 2)),
      };
  const pick = (c: string) => {
    onClose();
    onPick(sendReaction(c));
  };

  return (
    <Modal visible={open} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      <View className="flex-1" style={themeVars}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close the reactions"
          className="absolute inset-0"
          onPress={onClose}
          focusable={false}
        />
        <View
          accessibilityRole="menu"
          accessibilityLabel="React"
          className="absolute flex-row items-center rounded-full border border-overlay/[0.14] bg-pane"
          style={
            {
              left: place.left,
              top: place.top,
              height,
              padding: PAD,
              gap: GAP,
              boxShadow: '0px 10px 30px 0px rgba(0,0,0,0.5)',
            } as ViewStyle
          }
        >
          {emojis.map((c) => (
            <Cell key={c} c={c} onPick={pick} reduced={reduced} />
          ))}
          {onMore ? (
            <IconButton
              icon="more"
              size="sm"
              accessibilityLabel="More emoji"
              tooltip="More emoji"
              className="rounded-full"
              onPress={() => {
                onClose();
                onMore();
              }}
            />
          ) : null}
        </View>
      </View>
    </Modal>
  );
}
