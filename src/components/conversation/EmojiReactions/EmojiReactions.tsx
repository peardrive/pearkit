import React, { useCallback, useState } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { Icon } from '@/icons/Icon';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { EmojiPicker } from '@/components/input/EmojiPicker/EmojiPicker';
import { useAnchor, type Anchored } from '@/components/conversation/AddMenu/AddShared';
import { ReactionBox } from './ReactionBox';
import { ReactionRow, type ReactionSize } from './ReactionRow';
import { PILL_MAX, sendReaction, type Reaction } from './reactionsLogic';

export interface ReactionAddButtonProps {
  /** The box is open: the button shows pressed, and a press closes it. */
  open?: boolean;
  onPress: () => void;
  size?: ReactionSize;
  accessibilityLabel?: string;
  /** Where the box is measured from (`useAnchor().ref` from the box's owner). */
  anchorRef?: Anchored['ref'];
}

/**
 * The add button: a filled, embossed smiley with a small plus (`emoji-add`). It is a toggle: a press opens the box,
 * a press again closes it. Nothing is added unless an emoji is picked.
 */
export function ReactionAddButton({
  open = false,
  onPress,
  size = 'md',
  accessibilityLabel = 'React',
  anchorRef,
}: ReactionAddButtonProps) {
  return (
    <View ref={anchorRef} collapsable={false}>
      <IconButton
        icon={<Icon name="emoji-add" solid emboss size={size === 'sm' ? 15 : 17} tone={open ? 'foreground' : 'icon'} />}
        size={size === 'sm' ? 'xs' : 'sm'}
        variant={open ? 'glass' : 'ghost'}
        active={open}
        className="rounded-full"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ expanded: open }}
        tooltip={open ? undefined : accessibilityLabel}
        onPress={onPress}
      />
    </View>
  );
}

export interface EmojiReactionsProps {
  /** What people gave: `{ c, n, me }`. '+' and the heart emoji are one heart. */
  reactions: readonly Reaction[] | null | undefined;
  /** Give `c`, or take mine back (the heart is '+'). The app sends it and passes the new `reactions`. */
  onToggle: (c: string) => void;
  /** The person's most recent or most used emoji, first first: they fill the pill. The app keeps them. */
  recent?: readonly string[];
  /** How many the pill holds, 6 to 8. Default 8. */
  pillCount?: number;
  /** Show at most this many emoji in the row (the most given). */
  max?: number;
  /** The add button. Default true. */
  add?: boolean;
  /** The "more" button at the pill's right end, opening the full emoji list. Default true. */
  more?: boolean;
  size?: ReactionSize;
  /** Which side the row starts from (a message of mine sits right). Default `left`. */
  align?: 'left' | 'right';
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Emoji reactions, the one way every app does them: the row of what people gave (each emoji, its count, mine lit),
 * the add button (a toggle), and its box (a pill of the person's emoji and "more" for any other). A pick gives that
 * emoji; a chip gives it or takes mine back; each emoji is given on its own, so one person can give several.
 *
 * The pieces are also there one by one, for an app that places them apart: `ReactionRow`, `ReactionAddButton`,
 * `ReactionBox`, and the rules in `reactionsLogic` (`toggleReaction` for showing a press at once).
 */
export function EmojiReactions({
  reactions,
  onToggle,
  recent,
  pillCount = PILL_MAX,
  max,
  add = true,
  more = true,
  size = 'md',
  align = 'left',
  className,
  style,
}: EmojiReactionsProps) {
  const [open, setOpen] = useState(false);
  const [picker, setPicker] = useState(false);
  const { ref, anchor, measure } = useAnchor();

  const toggleBox = useCallback(() => {
    if (open) return setOpen(false);
    void measure().then(() => setOpen(true));
  }, [open, measure]);
  const closeBox = useCallback(() => setOpen(false), []);
  const closePicker = useCallback(() => setPicker(false), []);

  return (
    <>
      <ReactionRow
        reactions={reactions}
        onToggle={onToggle}
        max={max}
        size={size}
        align={align}
        className={className}
        style={style}
      >
        {add ? <ReactionAddButton anchorRef={ref} open={open || picker} onPress={toggleBox} size={size} /> : null}
      </ReactionRow>
      {add ? (
        <ReactionBox
          open={open}
          onClose={closeBox}
          onPick={onToggle}
          anchor={anchor}
          recent={recent}
          count={pillCount}
          onMore={more ? () => setPicker(true) : undefined}
        />
      ) : null}
      {add && more ? (
        <EmojiPicker
          open={picker}
          onClose={closePicker}
          onPick={(e) => onToggle(sendReaction(e))}
          recent={recent ? [...recent] : undefined}
          anchor={anchor ? { x: anchor.x, y: anchor.y + anchor.height + 4 } : undefined}
        />
      ) : null}
    </>
  );
}
