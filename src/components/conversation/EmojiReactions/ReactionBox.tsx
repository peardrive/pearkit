import React, { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, useWindowDimensions, View, type ViewStyle } from 'react-native';
import { AppModal as Modal } from '@/utils/AppModal';
import { vars } from 'nativewind';
import { useTheme } from '@/theme/ThemeProvider';
import { themeToCssVariables } from '@/theme/createTheme';
import { useKeyboardInset } from '@/components/feedback/KeyboardSheet/KeyboardSheet';
import { EmojiEvery, EmojiPill } from './EmojiPill';
import {
  BOX_EDGE,
  boxPlace,
  HELD_QUICK,
  mergeReactions,
  sendReaction,
  type Reaction,
  type ReactionAnchor,
} from './reactionsLogic';

/** One emoji's square on the pill, and what stands around the line of them. */
const CELL = 36;
const PILL_HEIGHT = CELL + 2 * 5 + 2;
/** The whole list's width, and its height until it has been measured. */
const EVERY_WIDTH = 332;
const EVERY_HEIGHT = 256;
// away from the web the glass is a plain pane: it needs a shadow of its own to stand off the page
const LIFT: ViewStyle | null =
  Platform.OS === 'web' ? null : ({ boxShadow: '0px 10px 30px 0px rgba(0,0,0,0.5)' } as ViewStyle);

export interface ReactionBoxProps {
  open: boolean;
  onClose: () => void;
  /** An emoji picked (the heart as '+'). The box closes. */
  onPick: (c: string) => void;
  /** The button it opens from, in window coordinates. Without one it opens in the middle of the window. */
  anchor?: ReactionAnchor | null;
  /** The person's most recent or most used, first first; the standard set fills the rest. */
  recent?: readonly string[];
  /** What was given already: the ones that are mine are lit gold on the pill. */
  reactions?: readonly Reaction[] | null;
  /** The `emoji-add` button at the pill's end: every emoji, with a search, in the pill's place. Default true. */
  more?: boolean;
  /** @deprecated The pill holds seven. This number is not read any more. */
  count?: number;
  /** @deprecated The box shows every emoji itself (`more`). This is not called any more. */
  onMore?: () => void;
}

/**
 * The box of emoji, the one pill (`EmojiPill`): the person's seven, mine lit gold, and at its end the `emoji-add`
 * button, which puts every emoji with a search (`EmojiEvery`) in the pill's place. It sits above the button it opens
 * from (below when there is no room), inside the window and above the keyboard. A pick sends it and closes the box.
 * A press anywhere else, Escape or the system's way back steps back: from every emoji to the pill, from the pill to
 * closed.
 */
export function ReactionBox({ open, onClose, onPick, anchor, recent, reactions, more = true }: ReactionBoxProps) {
  const theme = useTheme();
  const themeVars = useMemo(() => vars(themeToCssVariables(theme)), [theme]);
  const screen = useWindowDimensions();
  const keyboard = useKeyboardInset();
  const [every, setEvery] = useState(false);
  const [everyHeight, setEveryHeight] = useState<number | null>(null);

  // closed, however it happened: the next opening starts at the pill
  useEffect(() => {
    if (!open) setEvery(false);
  }, [open]);

  // One step back: from every emoji to the pill, from the pill to closed. The window itself calls it for Escape (the
  // web) and for the system's way back (Android), so there is no key listener here: a second one made Escape two steps.
  const stepBack = () => (every ? setEvery(false) : onClose());

  const mine = useMemo(
    () =>
      new Set(
        mergeReactions(reactions)
          .filter((r) => r.me && r.n > 0)
          .map((r) => r.c),
      ),
    [reactions],
  );
  const pick = (c: string) => {
    onClose();
    onPick(sendReaction(c));
  };

  // the room there is: the window, less the keyboard
  const room = { width: screen.width, height: screen.height - keyboard.inset };
  const size = every
    ? { width: Math.min(EVERY_WIDTH, room.width - 2 * BOX_EDGE), height: everyHeight ?? EVERY_HEIGHT }
    : { width: 2 * 6 + (HELD_QUICK + (more ? 1 : 0)) * CELL + 2, height: PILL_HEIGHT };
  const place = anchor
    ? boxPlace(anchor, size, room)
    : {
        left: Math.max(BOX_EDGE, Math.round((room.width - size.width) / 2)),
        top: Math.max(BOX_EDGE, Math.round((room.height - size.height) / 2)),
      };

  return (
    <Modal visible={open} transparent animationType="none" statusBarTranslucent onRequestClose={stepBack}>
      <View className="flex-1" style={themeVars}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close the reactions"
          className="absolute inset-0"
          onPress={stepBack}
          focusable={false}
        />
        {every ? (
          <View
            className="absolute"
            onLayout={(e) => setEveryHeight(e.nativeEvent.layout.height)}
            // drawn once to be measured, shown once it is in its place
            style={{ left: place.left, top: place.top, opacity: everyHeight === null ? 0 : 1 }}
          >
            <EmojiEvery favourites={recent} onPick={pick} width={size.width} style={LIFT} testIDPrefix="reaction" />
          </View>
        ) : (
          <EmojiPill
            favourites={recent}
            gave={(c) => mine.has(sendReaction(c))}
            onPick={pick}
            onMore={more ? () => setEvery(true) : undefined}
            cell={CELL}
            className="absolute"
            style={[{ left: place.left, top: place.top }, LIFT]}
            testIDPrefix="reaction"
          />
        )}
      </View>
    </Modal>
  );
}
