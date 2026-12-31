import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { useTheme } from '@/theme/ThemeProvider';
import { Icon } from '@/icons/Icon';
import { Text } from '@/components/foundations/Text/Text';
import { SearchField } from '@/components/input/SearchField/SearchField';
import { searchEmoji } from '@/components/input/EmojiPicker/emoji';
import { pillGlass } from './glass';
import { everyEmoji, isHeart, quickEmoji, sendReaction, showReaction } from './reactionsLogic';

/** How many emoji stand side by side in the whole list. */
const COLUMNS = 8;

export interface EmojiPillProps {
  /** The emoji this person uses most, or used last: they come first; the standard set fills the seven (`quickEmoji`). */
  favourites?: readonly string[];
  /** Whether this person already gave `c` (the heart is '+'): that one is lit gold. */
  gave?: (c: string) => boolean;
  /** An emoji was pressed. The heart comes as '+', the like (`sendReaction`). */
  onPick: (c: string) => void;
  /** The `emoji-add` button at its end: show `EmojiEvery` in the pill's place. Left out, no button. */
  onMore?: () => void;
  /** The side of one emoji's square, px. Default 36. */
  cell?: number;
  /** The pill's own id. */
  testID?: string;
  /**
   * A first part for the ids of the pill and what is on it: `<prefix>-emoji` (the pill, unless `testID` names it),
   * `<prefix>-quick-<i>` (each emoji) and `<prefix>-emoji-more` (the button at its end).
   */
  testIDPrefix?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The emoji pill (the owner, 2026-12-20 for a held chat message; 2026-12-31 for every place a person reacts): one
 * rounded line in the dock's glass, seven emoji (the person's own first), the ones already given lit gold, and at
 * its end the `emoji-add` button for every other emoji (`EmojiEvery`). `ReactionBox` and `HeldMessage` show it by
 * themselves; it is here for a place that draws its own surface.
 */
export function EmojiPill({
  favourites,
  gave,
  onPick,
  onMore,
  cell = 36,
  testID,
  testIDPrefix,
  className,
  style,
}: EmojiPillProps) {
  const theme = useTheme();
  const web = Platform.OS === 'web';
  return (
    <View
      accessibilityRole="toolbar"
      accessibilityLabel="React"
      testID={testID ?? (testIDPrefix ? `${testIDPrefix}-emoji` : undefined)}
      className={cn('flex-row items-center rounded-full border border-overlay/[0.16]', className)}
      style={[pillGlass(theme), { paddingVertical: 5, paddingHorizontal: 6 }, style]}
    >
      {quickEmoji(favourites).map((c, i) => {
        const mine = !!gave?.(c);
        return (
          <Pressable
            key={c}
            onPress={() => onPick(sendReaction(c))}
            accessibilityRole="button"
            accessibilityLabel={isHeart(c) ? 'Heart' : c}
            accessibilityState={{ selected: mine }}
            aria-pressed={mine}
            testID={testIDPrefix ? `${testIDPrefix}-quick-${i}` : undefined}
            className={cn(
              'items-center justify-center rounded-full border',
              mine
                ? 'border-gold/60 bg-gold/[0.16]'
                : 'border-transparent hover:bg-overlay/[0.10] active:bg-overlay/[0.14]',
              web && 'cursor-pointer',
            )}
            style={{ width: cell, height: cell }}
          >
            {/* emoji-ok: reaction content */}
            <Text style={{ fontSize: Math.round(cell * 0.64), lineHeight: cell - 4 }}>{showReaction(c)}</Text>
          </Pressable>
        );
      })}
      {onMore ? (
        <Pressable
          onPress={onMore}
          accessibilityRole="button"
          accessibilityLabel="More emoji"
          testID={testIDPrefix ? `${testIDPrefix}-emoji-more` : undefined}
          className={cn(
            'items-center justify-center rounded-full hover:bg-overlay/[0.10] active:bg-overlay/[0.14]',
            web && 'cursor-pointer',
          )}
          style={{ width: cell, height: cell }}
        >
          <Icon name="emoji-add" solid size={Math.round(cell * 0.61)} tone="muted" />
        </Pressable>
      ) : null}
    </View>
  );
}

export interface EmojiEveryProps {
  /** The person's own emoji: they come first in the list (`everyEmoji`). */
  favourites?: readonly string[];
  /** An emoji was pressed. A heart comes as '+', the like (`sendReaction`). */
  onPick: (c: string) => void;
  /** How wide it is, px. Default 332. */
  width?: number;
  /** The list's own id. */
  testID?: string;
  /**
   * A first part for the ids of the list and its search: `<prefix>-emoji-all` (the list, unless `testID` names it)
   * and `<prefix>-emoji-search`.
   */
  testIDPrefix?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Every emoji, behind the pill's last button and in the pill's place: eight to a line, scrolling, in the same glass,
 * with a search under it. A search that finds none says so. It keeps what is being searched for; the place that
 * shows it decides where it stands and when it goes.
 */
export function EmojiEvery({
  favourites,
  onPick,
  width = 332,
  testID,
  testIDPrefix,
  className,
  style,
}: EmojiEveryProps) {
  const theme = useTheme();
  const web = Platform.OS === 'web';
  const [asked, setAsked] = useState('');
  const cell = Math.floor((width - 16) / COLUMNS);
  const found = asked.trim() ? searchEmoji(asked) : everyEmoji(favourites);
  return (
    <View
      accessibilityRole="menu"
      accessibilityLabel="Emoji"
      testID={testID ?? (testIDPrefix ? `${testIDPrefix}-emoji-all` : undefined)}
      className={cn('overflow-hidden border border-overlay/[0.16]', className)}
      style={[pillGlass(theme), { width, borderRadius: 22 }, style]}
    >
      <ScrollView style={{ height: 196 }} contentContainerStyle={{ padding: 8 }} keyboardShouldPersistTaps="handled">
        {found.length ? (
          <View className="flex-row flex-wrap">
            {found.map((c) => (
              <Pressable
                key={c}
                onPress={() => onPick(sendReaction(c))}
                accessibilityRole="menuitem"
                accessibilityLabel={isHeart(c) ? 'Heart' : c}
                className={cn(
                  'items-center justify-center rounded-md hover:bg-overlay/[0.10] active:bg-overlay/[0.14]',
                  web && 'cursor-pointer',
                )}
                style={{ width: cell, height: cell }}
              >
                {/* emoji-ok: reaction content */}
                <Text style={{ fontSize: Math.round(cell * 0.6), lineHeight: cell - 6 }}>{c}</Text>
              </Pressable>
            ))}
          </View>
        ) : (
          <Text variant="caption" tone="muted" className="px-1 py-3">
            Nothing called "{asked.trim()}".
          </Text>
        )}
      </ScrollView>
      <View className="border-t border-overlay/[0.10] p-2">
        <SearchField
          value={asked}
          onChangeText={setAsked}
          placeholder="Search emoji"
          // 16: a phone's browser does not zoom into a field whose words are that large
          inputStyle={{ fontSize: 16 }}
          testID={testIDPrefix ? `${testIDPrefix}-emoji-search` : undefined}
        />
      </View>
    </View>
  );
}
