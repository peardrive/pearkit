import React, { useState } from 'react';
import { Platform, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { formatCount, type SocialCounts } from '@/utils/social';
import { Icon, type IconName } from '@/icons';
import { useTheme } from '@/theme/ThemeProvider';
import { Text } from '@/components/foundations/Text/Text';
import { useAnchor } from '@/components/conversation/AddMenu/AddShared';
import { EmojiReactions } from '@/components/conversation/EmojiReactions/EmojiReactions';
import { ReactionBox } from '@/components/conversation/EmojiReactions/ReactionBox';
import { reactedByMe, reactionTotal, type Reaction } from '@/components/conversation/EmojiReactions/reactionsLogic';

export interface SocialBarProps {
  /**
   * The numbers beside the marks. `null`: there is nothing to like or comment on (a notice, a card of
   * several things), so only Share is drawn (and the reactions, if the app still passes `onReact`). Left out: the
   * marks with no numbers. With `onReact`, `likes` and `liked` are not read: the reactions carry their own counts.
   */
  counts?: SocialCounts | null;
  /** A column of larger marks, for the rail over a full-screen picture or video. */
  vertical?: boolean;
  /** The lone heart was pressed. Not read when `onReact` is given: the reactions stand in the heart's place. */
  onLike?: () => void;
  /**
   * What people gave: `{ c, n, me }`, the heart as '+'. Drawn when `onReact` is given: in the row as chips (emoji and
   * count, mine gold) followed by the add button; on the rail as one mark with their total under it.
   */
  reactions?: readonly Reaction[] | null;
  /**
   * Give an emoji, or take mine back (the heart is '+'). With it the bar is Comment, the reactions, Share: the emoji
   * reactions every app has (`EmojiReactions`), in place of the lone heart. The app sends it and passes the new
   * `reactions`.
   */
  onReact?: (c: string) => void;
  /** The person's recent emoji, first on the emoji pill. The app keeps them. */
  recent?: readonly string[];
  onComment?: () => void;
  /** Left out: no Share mark. */
  onShare?: () => void;
  /** More marks after Share (keep, a menu…). */
  extra?: React.ReactNode;
  /** The colour of the marks at rest. Defaults to the `icon-strong` token; over a picture pass white. */
  color?: string;
  /** A soft shadow under each mark, so it reads over a picture. Defaults to `vertical`. */
  shadow?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The bar under a post or a file. With `onReact` (the owner, 2026-12-31): Comment with its number, the reactions as
 * chips with the add button (`EmojiReactions`, the size a finger presses), then Share. On the rail over a full-screen
 * picture (`vertical`) the reactions are one mark, the add icon with their total under it, gold when one is mine; a
 * press opens the same emoji pill. Without `onReact` it is the bar as it was: the heart (filled in the primary colour
 * when it is yours), Comment, Share.
 */
export function SocialBar({
  counts,
  vertical = false,
  onLike,
  reactions,
  onReact,
  recent,
  onComment,
  onShare,
  extra,
  color,
  shadow = vertical,
  className,
  style,
}: SocialBarProps) {
  const theme = useTheme();
  const rest = color ?? theme.colors['icon-strong'];
  const liked = !!counts?.liked;
  // the rail's one mark for the reactions, and the pill it opens
  const { ref: reactRef, anchor, measure } = useAnchor();
  const [reacting, setReacting] = useState(false);
  const size = vertical ? 28 : 20;
  // on the web a shadow set this way is drawn around the mark's box, so there it is a filter on what is drawn
  const lift: ViewStyle | null = !shadow
    ? null
    : Platform.OS === 'web'
      ? ({ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.6))' } as unknown as ViewStyle)
      : { shadowColor: '#000', shadowOpacity: 0.55, shadowRadius: 6, shadowOffset: { width: 0, height: 1 } };

  // a plain function, not a component made in here: that one would be built again on every draw, and a
  // finger going down on a mark at that moment would be lost
  const mark = (icon: IconName, label: string, onPress: (() => void) | undefined, n = 0, on = false) => {
    const num = formatCount(n);
    const c = on ? theme.colors.primary : rest;
    return (
      <Pressable
        key={label}
        accessibilityRole="button"
        accessibilityLabel={num ? `${label}, ${num}` : label}
        accessibilityState={{ selected: on, disabled: !onPress }}
        disabled={!onPress}
        hitSlop={10}
        onPress={onPress}
        className={cn(
          vertical
            ? 'items-center gap-0.5'
            : 'flex-row items-center gap-1.5 rounded-control px-2.5 py-1.5 hover:bg-overlay/5',
          Platform.OS === 'web' && onPress && 'cursor-pointer',
        )}
        style={lift}
      >
        <Icon name={icon} size={size} color={c} strokeWidth={1.8} />
        {num ? (
          <Text
            variant={vertical ? 'caption' : 'label'}
            weight="semibold"
            style={{ color: c, fontVariant: ['tabular-nums'] }}
          >
            {num}
          </Text>
        ) : null}
      </Pressable>
    );
  };

  const comment = counts !== null ? mark('message', 'Comment', onComment, counts?.comments) : null;
  const share = onShare ? mark('share', 'Share', onShare) : null;
  const root = cn(vertical ? 'items-center gap-6' : 'flex-row items-center gap-1', className);

  // The bar as it was: the heart, Comment, Share.
  if (!onReact)
    return (
      <View className={root} style={style}>
        {counts !== null
          ? mark(liked ? 'heart-bold' : 'heart', liked ? 'Liked' : 'Like', onLike, counts?.likes, liked)
          : null}
        {comment}
        {share}
        {extra}
      </View>
    );

  if (!vertical)
    return (
      <View className={root} style={style}>
        {comment}
        {/* in a box of their own, on one line: the chips that do not fit slide sideways and the add button stays at
            their end (folded onto a second line it stood alone under them); the pill's window adds no gap */}
        <View className="shrink px-1">
          <EmojiReactions reactions={reactions} onToggle={onReact} recent={recent} size="lg" wrap={false} />
        </View>
        {share}
        {extra}
      </View>
    );

  const total = formatCount(reactionTotal(reactions));
  const mine = reactedByMe(reactions);
  const tint = mine ? theme.colors.gold : rest;
  return (
    <>
      <View className={root} style={style}>
        {comment}
        <View ref={reactRef} collapsable={false}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={total ? `React, ${total}` : 'React'}
            accessibilityState={{ selected: mine, expanded: reacting }}
            // what a browser reads: one of the reactions is mine
            aria-pressed={mine}
            hitSlop={10}
            onPress={() => (reacting ? setReacting(false) : void measure().then(() => setReacting(true)))}
            className={cn('items-center gap-0.5', Platform.OS === 'web' && 'cursor-pointer')}
            style={lift}
          >
            <Icon name="emoji-add" solid size={size} color={tint} />
            {total ? (
              <Text variant="caption" weight="semibold" style={{ color: tint, fontVariant: ['tabular-nums'] }}>
                {total}
              </Text>
            ) : null}
          </Pressable>
        </View>
        {share}
        {extra}
      </View>
      <ReactionBox
        open={reacting}
        onClose={() => setReacting(false)}
        onPick={onReact}
        anchor={anchor}
        recent={recent}
        reactions={reactions}
      />
    </>
  );
}
