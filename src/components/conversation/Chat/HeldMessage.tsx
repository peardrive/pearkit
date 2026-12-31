import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';
import { vars } from 'nativewind';
import { AppModal as Modal } from '@/utils/AppModal';
import { cn } from '@/utils/cn';
import { useReducedMotion } from '@/utils/useReducedMotion';
import { useTheme } from '@/theme/ThemeProvider';
import { themeToCssVariables, withAlpha } from '@/theme/createTheme';
import { Icon } from '@/icons/Icon';
import type { IconName } from '@/icons/registry';
import { Text } from '@/components/foundations/Text/Text';
import { useKeyboardInset } from '@/components/feedback/KeyboardSheet/KeyboardSheet';
import { EmojiEvery, EmojiPill } from '@/components/conversation/EmojiReactions/EmojiPill';
import { sendReaction } from '@/components/conversation/EmojiReactions/reactionsLogic';
import { gaveEmoji, heldActs, heldPlace, heldWords, type HeldAct, type HeldCan, type HeldRect } from './heldLogic';
import { HeldBack, heldBottom, heldGlass, HeldMark } from './heldParts';
import { MessageDetails } from './MessageDetails';
import { MessageRow, type MessageRowProps } from './MessageRow';
import type { ChatMessage } from './types';

/** How many squares the pill's one line holds: seven emoji and the button for the rest. */
const COLUMNS = 8;

const ACT: Record<HeldAct, { label: string; icon: IconName; danger?: boolean }> = {
  reply: { label: 'Reply', icon: 'reply' },
  copy: { label: 'Copy', icon: 'copy' },
  details: { label: 'Details', icon: 'list-solid' },
  delete: { label: 'Delete', icon: 'trash-solid', danger: true },
  'delete-one': { label: 'Delete', icon: 'trash-solid', danger: true },
  'for-me': { label: 'For me', icon: 'trash-solid', danger: true },
  'for-everyone': { label: 'For everyone', icon: 'users-solid', danger: true },
  keep: { label: 'Keep', icon: 'chevron-left' },
};

export interface HeldMessageProps {
  /** The message that was held (a touch screen) or clicked (a pointer). */
  message: ChatMessage;
  /** Written by the person using the app: it keeps its right edge, and the line over it says "You". */
  mine?: boolean;
  /** Where the message is in the conversation, as `MessageRow` `onHold` reported it. */
  rect: HeldRect;
  /** The messages it answers, as `MessageRow` `quoted`. */
  quoted?: ChatMessage[];
  /** The emoji this person uses most, or used last: they come first on the one line (`quickEmoji`). */
  favourites?: readonly string[];
  /** What this person may do with it. What they may not do is not on the list. */
  can: HeldCan;
  /**
   * How the conversation draws its rows (`look`, `compact`, `renderText`, `below`, `onLinkPress`, `onOpenAttachment`,
   * `textScale`…), so the held message looks as it did where it rested.
   */
  row?: Partial<MessageRowProps>;
  /** The safe-area inset under the way back: px, or on the web a CSS length. Default on the web: the device's own. */
  inset?: number | string;
  /** The safe-area inset over the Details page (`MessageDetails` `insetTop`): an app that knows its insets passes the top one. */
  insetTop?: number | string;
  /** The way back, the page behind, Escape. */
  onClose: () => void;
  /** An emoji was picked (a heart is '+', the like). The held view closes by itself. */
  onReact?: (emoji: string) => void;
  onReply?: () => void;
  onCopy?: () => void;
  /** Delete, one kind (`can.deleteOne`). The list asks first. */
  onDelete?: () => void;
  onDeleteForMe?: () => void;
  onDeleteForEveryone?: () => void;
  /** The app's own lines, after Copy and Details and before Delete (a file into another place, everything from this person…). */
  more?: readonly HeldLine[];
}

/**
 * A line of the app's own in a held message's list, drawn as the list's own lines are. A press closes the held view,
 * then runs `onPress`. `danger`: in the danger colour, as Delete is.
 */
export interface HeldLine {
  key: string;
  label: string;
  icon: IconName;
  danger?: boolean;
  onPress: () => void;
}

/**
 * A message that was held (the owner, 2026-12-20): the page behind it dimmed, the message where it was with its
 * author over it, under it one line of emoji as a pill (seven and a button for all of them, with a search), then a
 * small list: when it was posted, Reply, Copy, Details, Delete. Details is a whole page (`MessageDetails`). One round
 * button at the bottom left is the way back, at every step. Everything stays on the screen: a long message scrolls
 * inside its own frame. The pill and the whole emoji list are `EmojiPill` and `EmojiEvery`, the same ones every other
 * place reacts with. An app's own lines (`more`) stand in the list before Delete, never as buttons on the message.
 *
 * `MessageList` shows it by itself for `actions="hold"`; an app that draws its own list answers `MessageRow` `onHold`
 * with it.
 */
export function HeldMessage({
  message: m,
  mine,
  rect,
  quoted,
  favourites,
  can,
  row,
  inset,
  insetTop,
  onClose,
  onReact,
  onReply,
  onCopy,
  onDelete,
  onDeleteForMe,
  onDeleteForEveryone,
  more,
}: HeldMessageProps) {
  const theme = useTheme();
  const themeVars = useMemo(() => vars(themeToCssVariables(theme)), [theme]);
  const web = Platform.OS === 'web';
  const still = useReducedMotion();
  const screen = useWindowDimensions();
  const keyboard = useKeyboardInset();
  const touch =
    !web ||
    !!(globalThis as { matchMedia?: (q: string) => { matches: boolean } }).matchMedia?.('(pointer: coarse)').matches;

  const [every, setEvery] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [details, setDetails] = useState(false);
  // what was measured: the column's height, the author line's, the top of the way back
  const [height, setHeight] = useState<number | null>(null);
  const [over, setOver] = useState(0);
  const [floor, setFloor] = useState<number | null>(null);
  // more of the message is under the edge of its frame
  const [cut, setCut] = useState(false);
  const frame = useRef({ box: 0, content: 0, y: 0 });
  const opened = useRef(Date.now());
  const shade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (still) {
      shade.setValue(1);
      return;
    }
    Animated.timing(shade, { toValue: 1, duration: 220, useNativeDriver: !web }).start();
  }, [shade, still, web]);

  const gone = !!m.redacted || !!m.lost;
  const stepBack = () =>
    details ? setDetails(false) : every ? setEvery(false) : deleting ? setDeleting(false) : onClose();
  const then = (what?: () => void) => {
    what?.();
    onClose();
  };
  const pick = (c: string) => then(() => onReact?.(sendReaction(c)));
  const act = (a: HeldAct) => {
    if (a === 'details') setDetails(true);
    else if (a === 'delete') setDeleting(true);
    else if (a === 'keep') setDeleting(false);
    else if (a === 'reply') then(onReply);
    else if (a === 'copy') then(onCopy);
    else if (a === 'delete-one') then(onDelete);
    else if (a === 'for-me') then(onDeleteForMe);
    else then(onDeleteForEveryone);
  };
  const readFrame = () => {
    const f = frame.current;
    setCut(f.content - f.box - f.y > 4);
  };

  const place = heldPlace({
    rect,
    mine,
    touch,
    window: screen,
    inset: keyboard.inset,
    visible: keyboard.visible,
    floor,
    over,
    height: height ?? rect.height,
  });
  const cell = Math.min(36, Math.floor((place.width - 14) / COLUMNS));
  const panel = Math.min(332, place.width);
  const acts = heldActs(m, can, deleting);
  const emoji = !!can.react && !!onReact && !gone && !deleting;
  // the app's own lines: not while a delete is asked about, not on a message that is gone
  const own = deleting || gone ? [] : (more ?? []);
  // one line of the list, the list's own and the app's alike
  const line = (
    key: string,
    { label, icon, danger }: { label: string; icon: IconName; danger?: boolean },
    testID: string,
    onPress: () => void,
  ) => (
    <Pressable
      key={key}
      onPress={onPress}
      accessibilityRole="menuitem"
      accessibilityLabel={label}
      testID={testID}
      className={cn(
        'flex-row items-center gap-3 border-t border-overlay/[0.08] px-3.5',
        'hover:bg-overlay/[0.08] active:bg-overlay/[0.12]',
        web && 'cursor-pointer',
      )}
      style={{ height: 42 }}
    >
      <Icon name={icon} solid size={19} tone={danger ? 'danger' : 'foreground'} />
      <Text
        weight="semibold"
        tone={danger ? 'danger' : 'foreground'}
        numberOfLines={1}
        style={{ fontSize: 15.5, lineHeight: 20, flexShrink: 1 }}
      >
        {label}
      </Text>
    </Pressable>
  );
  const ownLine = (l: HeldLine) =>
    line(l.key, l, `held-more-${l.key}`, () => {
      onClose();
      l.onPress();
    });

  return (
    <Modal visible transparent animationType="none" statusBarTranslucent onRequestClose={stepBack}>
      <View className="flex-1" style={themeVars} testID="held-message">
        {details ? (
          <MessageDetails
            message={m}
            mine={mine}
            quoted={quoted}
            renderText={row?.renderText}
            below={row?.below}
            onLinkPress={row?.onLinkPress}
            onCopy={row?.onCopy}
            onOpenAttachment={row?.onOpenAttachment}
            textScale={row?.textScale}
            inset={inset}
            insetTop={insetTop}
            onBack={() => setDetails(false)}
          />
        ) : (
          <>
            {/* an animated view takes no class names: its place is in its style */}
            <Animated.View style={[StyleSheet.absoluteFill, { opacity: shade }]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close"
                focusable={false}
                testID="held-shade"
                className="flex-1"
                // the finger that held the message is still coming up: its end is not a press on the page behind
                onPress={() => (Date.now() - opened.current > 400 ? onClose() : undefined)}
                style={
                  {
                    backgroundColor: withAlpha(theme.colors.background, web ? 0.55 : 0.82),
                    ...(web ? { backdropFilter: 'blur(9px)', WebkitBackdropFilter: 'blur(9px)' } : null),
                  } as unknown as ViewStyle
                }
              />
            </Animated.View>

            <View
              pointerEvents="box-none"
              onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
              className={cn('absolute gap-2', mine ? 'items-end' : 'items-start')}
              style={
                {
                  top: place.top,
                  left: place.left,
                  right: place.right,
                  width: place.width,
                  maxHeight: place.max,
                  // drawn once to be measured, shown once it is in its place
                  opacity: height === null ? 0 : 1,
                  ...(web && !still && height !== null
                    ? { transitionProperty: 'top', transitionDuration: '280ms' }
                    : null),
                } as unknown as ViewStyle
              }
            >
              <View
                className="flex-row items-center gap-1.5 px-1"
                onLayout={(e) => setOver(e.nativeEvent.layout.height + 8)}
                testID="held-who"
              >
                <HeldMark author={m.author} size={20} />
                <Text weight="bold" numberOfLines={1} style={{ fontSize: 13, lineHeight: 18 }}>
                  {mine ? 'You' : m.author.name}
                </Text>
              </View>

              <ScrollView
                className="max-w-full"
                style={
                  [
                    { flexGrow: 0, flexShrink: 1, width: rect.width },
                    web && cut
                      ? {
                          maskImage: 'linear-gradient(to bottom, black calc(100% - 28px), transparent)',
                          WebkitMaskImage: 'linear-gradient(to bottom, black calc(100% - 28px), transparent)',
                        }
                      : null,
                  ] as unknown as ViewStyle
                }
                scrollEventThrottle={50}
                onLayout={(e) => {
                  frame.current.box = e.nativeEvent.layout.height;
                  readFrame();
                }}
                onContentSizeChange={(_w, h) => {
                  frame.current.content = h;
                  readFrame();
                }}
                onScroll={(e) => {
                  frame.current.y = e.nativeEvent.contentOffset.y;
                  readFrame();
                }}
                keyboardShouldPersistTaps="handled"
                testID="held-words"
              >
                <MessageRow
                  {...row}
                  message={m}
                  mine={mine}
                  quoted={quoted}
                  first={false}
                  last
                  avatars="line"
                  actions="hold"
                  foldLines={undefined}
                  onHold={undefined}
                  held={false}
                  onReact={emoji ? (_id, c) => pick(c) : undefined}
                  style={{ paddingTop: 0 }}
                />
              </ScrollView>

              {emoji && !every ? (
                <EmojiPill
                  favourites={favourites}
                  gave={(c) => gaveEmoji(m, c)}
                  onPick={pick}
                  onMore={() => setEvery(true)}
                  cell={cell}
                  testIDPrefix="held"
                />
              ) : null}

              {emoji && every ? (
                <EmojiEvery favourites={favourites} onPick={pick} width={panel} testIDPrefix="held" />
              ) : null}

              {every ? null : (
                <View
                  accessibilityRole="menu"
                  accessibilityLabel="Message"
                  testID="held-list"
                  className="overflow-hidden border border-overlay/[0.16]"
                  // the app's own lines may say more than the list's own: it widens for them, up to the column
                  style={[
                    heldGlass(theme),
                    { borderRadius: 16 },
                    own.length ? { minWidth: 224, maxWidth: place.width } : { width: 224 },
                  ]}
                >
                  <Text variant="micro" tone="muted" numberOfLines={1} className="px-3.5 py-2" testID="held-when">
                    {deleting ? 'Delete this message?' : heldWords(m.ts, m.steps)}
                  </Text>
                  {acts.map((a) => (
                    <React.Fragment key={a}>
                      {a === 'delete' ? own.map(ownLine) : null}
                      {line(a, ACT[a], `held-act-${a}`, () => act(a))}
                    </React.Fragment>
                  ))}
                  {acts.includes('delete') ? null : own.map(ownLine)}
                </View>
              )}
            </View>

            <HeldBack
              onPress={stepBack}
              theme={theme}
              bottom={heldBottom(inset, keyboard.inset)}
              onLayout={(e) => setFloor(e.nativeEvent.layout.y)}
            />
          </>
        )}
      </View>
    </Modal>
  );
}
