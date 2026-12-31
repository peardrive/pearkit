import React, { useCallback, useState } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { Icon } from '@/icons/Icon';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { useAnchor, type Anchored } from '@/components/conversation/AddMenu/AddShared';
import { ReactionBox } from './ReactionBox';
import { ReactionRow, type ReactionSize } from './ReactionRow';
import type { Reaction } from './reactionsLogic';

/** The add button at each size: its icon, and the `IconButton` it sits in. */
const ADD = {
  sm: { icon: 15, button: 'xs' },
  md: { icon: 17, button: 'sm' },
  lg: { icon: 22, button: 'md' },
} as const;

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
 * a press again closes it. Nothing is added unless an emoji is picked. `lg` is the size a finger presses.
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
        icon={<Icon name="emoji-add" solid emboss size={ADD[size].icon} tone={open ? 'foreground' : 'icon'} />}
        size={ADD[size].button}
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
  /** @deprecated The pill holds seven. This number is not read any more. */
  pillCount?: number;
  /** Show at most this many emoji in the row (the most given). */
  max?: number;
  /** The add button. Default true. */
  add?: boolean;
  /** The `emoji-add` button at the pill's end: every emoji, with a search, in the pill's place. Default true. */
  more?: boolean;
  /** `sm` and `md` for a pointer, `lg` on a touch screen. Default `md`. */
  size?: ReactionSize;
  /** Which side the row starts from (a message of mine sits right). Default `left`. */
  align?: 'left' | 'right';
  /** `false`: one line, the chips slide sideways and the add button stays in view (`ReactionRow` `wrap`). */
  wrap?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Emoji reactions, the one way every app does them, under anything a person can react to: the row of what people
 * gave (each emoji, its count, mine lit gold), the add button (a toggle), and its box: the one emoji pill (seven, the
 * person's own first, mine lit), with every other emoji and a search behind the pill's last button. A pick gives that
 * emoji; a chip gives it or takes mine back; each emoji is given on its own, so one person can give several. How it
 * is used, and what never to build beside it: `USING.md` in this folder.
 *
 * The pieces are also there one by one, for an app that places them apart: `ReactionRow`, `ReactionAddButton`,
 * `ReactionBox`, `EmojiPill`, `EmojiEvery`, and the rules in `reactionsLogic` (`toggleReaction` for showing a press at once).
 */
export function EmojiReactions({
  reactions,
  onToggle,
  recent,
  max,
  add = true,
  more = true,
  size = 'md',
  align = 'left',
  wrap,
  className,
  style,
}: EmojiReactionsProps) {
  const [open, setOpen] = useState(false);
  const { ref, anchor, measure } = useAnchor();

  const toggleBox = useCallback(() => {
    if (open) return setOpen(false);
    void measure().then(() => setOpen(true));
  }, [open, measure]);
  const closeBox = useCallback(() => setOpen(false), []);

  return (
    <>
      <ReactionRow
        reactions={reactions}
        onToggle={onToggle}
        max={max}
        size={size}
        align={align}
        wrap={wrap}
        className={className}
        style={style}
      >
        {add ? <ReactionAddButton anchorRef={ref} open={open} onPress={toggleBox} size={size} /> : null}
      </ReactionRow>
      {add ? (
        <ReactionBox
          open={open}
          onClose={closeBox}
          onPick={onToggle}
          anchor={anchor}
          recent={recent}
          reactions={reactions}
          more={more}
        />
      ) : null}
    </>
  );
}
