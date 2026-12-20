import React, { useRef, useState } from 'react';
import { Image, Platform, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { copyToClipboard } from '@/utils/clipboard';
import { Icon } from '@/icons/Icon';
import { Avatar } from '@/components/people/Avatar/Avatar';
import { EmojiBar } from '@/components/input/EmojiPicker/EmojiPicker';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { Text } from '@/components/foundations/Text/Text';
import { useTheme } from '@/theme/ThemeProvider';
import type { Theme } from '@/theme/tokens';
import { SelectionReply } from './SelectionReply';
import { Attachments } from './Attachments';
import { MarkdownText } from '@/components/foundations/MarkdownText/MarkdownText';
import { AgentMark } from './AgentMark';
import { deleteKinds, LOST_MESSAGE_WORDS, messageTime, type DeleteWho } from './chatLogic';
import {
  chipLabel,
  countLabel,
  mergeReactions,
  showReaction,
} from '@/components/conversation/EmojiReactions/reactionsLogic';
import { HOLD_MS, type HeldRect } from './heldLogic';
import { RefChips } from './RefChip';
import type { ChatRef } from './refsLogic';
import type { MenuItem } from '@/components/buttons/Menu/Menu';
import { MessageActions } from './MessageActions';
import { MessageFold } from './MessageFold';
import { MadeTile } from './MadeTile';
import { ApprovalCard } from './ApprovalCard';
import { referenceItems } from '@/components/buttons/ContextMenu/ContextMenu';
import type { ApprovalChoice } from './askLogic';
import type { ChatMade } from './madeLogic';
import { QUICK_REACTIONS, type ChatAttachment, type ChatAuthor, type ChatMessage } from './types';

export type ChatLook = 'bubbles' | 'flat';

/**
 * Where who is talking shows: `column`, the avatar in a column beside every run (the default); `line`, "Name line"
 * (the owner, 2026-12-16): no column, a small line over the first message of a run with the author's mark and name,
 * and the bubble the whole width, so more words fit on the screen.
 */
export type ChatAvatars = 'column' | 'line';

/** A person's own colour for their name: steady for an id, never the primary (the agents' colour). */
export function personColor(id: string, theme: Theme): string {
  // Light on a dark page, deep on a light one, so a name always reads; none of them green.
  const colors =
    theme.scheme === 'light'
      ? ['#b4531a', '#2563c9', '#7c4dcc', '#b8326f', '#0f7a8a', '#9a6a00']
      : ['#f0a46a', '#6fb6ff', '#b9a3ff', '#e98bd0', '#6fd6d0', '#f0d35b'];
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return colors[(h >>> 0) % colors.length]!;
}

/** One emoji a message was given, resting on its edge (`actions="hold"`): the count only above one, mine lit gold. */
function EdgeChip({
  emoji,
  count,
  mine,
  onPress,
}: {
  emoji: string;
  count: number;
  mine?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={chipLabel({ c: emoji, n: count, me: mine })}
      accessibilityHint={onPress ? (mine ? 'Takes yours back' : 'Adds yours') : undefined}
      accessibilityState={{ selected: !!mine }}
      // it lies over the edge of the message, so it has a ground of its own under its tint
      className={cn('rounded-full bg-pane', Platform.OS === 'web' && onPress && 'cursor-pointer')}
    >
      <View
        className={cn(
          'flex-row items-center gap-1 rounded-full border',
          mine ? 'border-gold/60 bg-gold/[0.16]' : 'border-overlay/20 bg-overlay/[0.10]',
        )}
        style={{ height: 24, paddingHorizontal: 7 }}
      >
        {/* emoji-ok: reaction content */}
        <Text style={{ fontSize: 13, lineHeight: 20 }}>{showReaction(emoji)}</Text>
        {count > 1 ? (
          <Text
            variant="micro"
            tone={mine ? 'foreground' : 'muted'}
            style={{ fontWeight: '600', fontVariant: ['tabular-nums'] }}
          >
            {countLabel(count)}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

/** The message with what it was given on its edge; without any, the message alone. */
function BubbleEdge({ chips, right, children }: { chips: React.ReactNode; right: boolean; children: React.ReactNode }) {
  if (!chips) return <>{children}</>;
  return (
    <View className={cn('max-w-full', right ? 'items-end' : 'items-start')}>
      {children}
      {chips}
    </View>
  );
}

export interface MessageRowProps {
  message: ChatMessage;
  /** Written by the person using the app: tinted with the primary, and on the right in `bubbles`. */
  mine?: boolean;
  /** Starts a group of messages from one author: shows the name and the avatar. Default true. */
  first?: boolean;
  /** Ends the group: gets the time and the pointed corner. Default true. */
  last?: boolean;
  /** The messages this one answers, to quote above the text. */
  quoted?: ChatMessage[];
  /** Bubbles (mine on the right), or flat rows like a document. Default `bubbles`. */
  look?: ChatLook;
  /** Tighter spacing and smaller type, for a sidebar. */
  compact?: boolean;
  /** Where who is talking shows (`ChatAvatars`). Default `column`. */
  avatars?: ChatAvatars;
  /** Make the words bigger or smaller: 1.1 is 10% bigger (the Name line look). Default 1. */
  textScale?: number;
  /** The time under the last message of a group. Default true. */
  showTime?: boolean;
  /** Offered on the action strip and on the reaction pills. Without it there are no reactions to press. */
  onReact?: (id: string, emoji: string) => void;
  /** Offered on the action strip. */
  onReply?: (id: string) => void;
  /** A tile under the message was pressed. */
  onOpenAttachment?: (attachment: ChatAttachment, message: ChatMessage) => void;
  /**
   * Told after Copy, with the text and whether it reached the clipboard (a toast, say). The copy itself is always
   * `copyToClipboard`: an app with its own clipboard registers it once with `setClipboardWriter`.
   */
  onCopy?: (text: string, ok: boolean) => void;
  /** A link in the text was pressed. Without it the link opens with `Linking.openURL`. */
  onLinkPress?: (url: string) => void;
  /** Draw a run of plain words yourself (`MarkdownText` `renderText`): names in a message, say. */
  renderText?: (text: string, message: ChatMessage) => React.ReactNode | null;
  /** Blocks under the words, inside the bubble (a link's card, an alarm, a key change): the app's own. */
  below?: (message: ChatMessage) => React.ReactNode;
  /** Fold a long message after this many lines, with "Show more". Left out, nothing folds. */
  foldLines?: number;
  /** The emoji on the action row, the person's most-used six as a rule. Default `QUICK_REACTIONS`. */
  quickReactions?: string[];
  /** The + on the action row: open the full emoji list for this message. */
  onMore?: (message: ChatMessage) => void;
  /** Words were selected inside the message and "Reply to this" pressed (web): answer quoting only those words. */
  onReplyToSelection?: (message: ChatMessage, text: string) => void;
  /** The author's avatar or name was pressed: open their profile (a bot's settings, a person's devices). */
  onAuthorPress?: (author: ChatAuthor) => void;
  /** A double click on one of the message's references: go back to the thing. */
  onOpenRef?: (ref: ChatRef) => void;
  /**
   * Where the message's actions are. `hold` (what `Chat` uses, the owner's pick of 2026-12-20): nothing under a message
   * at rest but the reactions it was given, resting on its bottom right edge; a hold (a touch screen) or a plain click
   * (a pointer) opens it, `onHold`, and `HeldMessage` shows the emoji and the list. `under` (the way before, still the
   * rule under a post, a comment, a file): the set always under it, the reactions given, one emoji button, Reply, Copy
   * and Delete. `strip` (the default, kept for old callers only): a press opens the quick emoji, Reply and Copy. New
   * work never uses `strip`. The heart is sent as '+', the like, in all three.
   */
  actions?: 'strip' | 'under' | 'hold';
  /**
   * `actions="hold"`: the message was held (a touch screen) or clicked (a pointer), with where it is on the screen.
   * `MessageList` answers by showing `HeldMessage`. Without it the message only rests.
   */
  onHold?: (message: ChatMessage, rect: HeldRect) => void;
  /** This message is held just now: `HeldMessage` draws it, so the row keeps its place and shows nothing. */
  held?: boolean;
  /** The person's recent emoji, first in the reaction pill (`under`). */
  recentReactions?: readonly string[];
  /** An agent's option was pressed. */
  onChoose?: (id: string, optionId: string) => void;
  /** A made thing's right-click (`referenceItems`: Reply, Use this where the app has a place, Copy). */
  madeMenu?: (made: ChatMade, message: ChatMessage) => MenuItem[];
  /** An emoji given to a made thing, or taken back. */
  onReactMade?: (message: ChatMessage, made: ChatMade, c: string) => void;
  /** Reply on a made thing: it becomes the next reference (`madeRef`). */
  onReplyMade?: (message: ChatMessage, made: ChatMade) => void;
  /** Made things waiting above the field as references: their outline stays on. */
  heldMade?: (made: ChatMade) => boolean;
  /** The approval was answered (`use`, `not_yet`), or opened again (null: Undo, Ask again). */
  onApprove?: (id: string, choice: ApprovalChoice | null) => void;
  /** Whether this person may Use. Default true. */
  canApprove?: boolean;
  /** Delete under the message (`actions="under"`), asked once before it goes. Shown only where `canDelete` says. */
  onDelete?: (id: string) => void;
  /** Who may delete this message. Default: its author only (`mine`). A room's owner passes their own rule. */
  canDelete?: (message: ChatMessage, mine: boolean) => boolean;
  /** Delete for me (this device only): anyone, any message. With `onDeleteForEveryone`, the trash can offers both. */
  onDeleteForMe?: (id: string) => void;
  /** Delete for everyone: offered where `deleteKinds` allows it (author, the agent's person, the room's owner). */
  onDeleteForEveryone?: (id: string) => void;
  /** Who is looking, for `deleteKinds` (`MessageList` passes it). Left out: only my own message is mine to delete. */
  deleteWho?: DeleteWho;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * One message: the author's avatar (or the agent's mark) and name on the first of a group, the text in a bubble
 * or a flat row, what it quotes, its attachments as tiles, its reactions as pills, and the time under the last of
 * a group. A press on the text opens a strip of quick reactions, Reply and Copy (`actions="strip"`); `under` keeps
 * the set under the message; `hold` leaves the message alone at rest and reports a hold or a click (`onHold`).
 */
export function MessageRow({
  message: m,
  mine,
  first = true,
  last = true,
  quoted = [],
  look = 'bubbles',
  compact,
  avatars = 'column',
  textScale = 1,
  showTime = true,
  onReact,
  onReply,
  onOpenAttachment,
  onCopy,
  onLinkPress,
  renderText,
  below,
  foldLines,
  quickReactions = QUICK_REACTIONS,
  onMore,
  onReplyToSelection,
  onAuthorPress,
  onOpenRef,
  actions = 'strip',
  onHold,
  held,
  recentReactions,
  onChoose,
  madeMenu,
  onReactMade,
  onReplyMade,
  heldMade,
  onApprove,
  canApprove = true,
  onDelete,
  canDelete,
  onDeleteForMe,
  onDeleteForEveryone,
  deleteWho,
  className,
  style,
}: MessageRowProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const body = useRef<React.ComponentRef<typeof View>>(null);
  // how tall the line with the author's name is: a held message is reported from under it
  const nameHeight = useRef(0);
  const theme = useTheme();
  const web = Platform.OS === 'web';

  if (m.system) {
    return (
      <View className={cn('py-1.5', className)} style={style} accessibilityRole="text">
        <Text variant="micro" tone="subtle" className="text-center">
          {m.text}
        </Text>
      </View>
    );
  }

  const bubbles = look === 'bubbles';
  const right = !!mine && bubbles;
  const line = avatars === 'line';
  const avatar = compact ? 22 : 28;
  const lineMark = compact ? 16 : 18;
  const under = actions === 'under';
  const hold = actions === 'hold';
  const hasActions = !under && !hold && (!!onReact || !!onReply || !!onMore || !m.redacted);
  const reactions = under || hold ? [] : (m.reactions ?? []).filter((r) => r.count > 0);
  // A finger holds, a pointer clicks: a phone, or a browser whose first pointer is a finger.
  const touch =
    !web ||
    !!(globalThis as { matchMedia?: (q: string) => { matches: boolean } }).matchMedia?.('(pointer: coarse)').matches;
  const canHold = hold && !!onHold && !m.streaming;
  const light = theme.scheme === 'light';
  const text = m.lost ? LOST_MESSAGE_WORDS : m.redacted && !m.text ? 'Message removed' : m.text;
  // Without `deleteWho`, the one known is whether it is mine (a stand-in id that is never the author otherwise).
  const kinds = deleteKinds(m, deleteWho ?? { me: mine ? m.author.id : `not:${m.author.id}` });

  // Where the message is on the screen, from under the line with its author's name.
  const openHeld = () => {
    const over = first && !right ? nameHeight.current : 0;
    body.current?.measureInWindow((x, y, width, height) => {
      onHold?.(m, { x, y: y + over, width, height: Math.max(0, height - over) });
    });
  };
  const holdPress = () => {
    // words being selected with the pointer are not a click on the message
    if (web && (globalThis as { getSelection?: () => { toString(): string } | null }).getSelection?.()?.toString())
      return;
    openHeld();
  };
  const holdLong = () => {
    if (web) (globalThis as { navigator?: { vibrate?: (ms: number) => void } }).navigator?.vibrate?.(8);
    openHeld();
  };

  // `hold`: what the message was given rests on its bottom right edge; a press gives mine or takes it back.
  const given =
    hold && !m.redacted && !m.lost
      ? mergeReactions((m.reactions ?? []).map((r) => ({ c: r.emoji, n: r.count, me: r.mine })))
      : [];
  const chips = given.length ? (
    <View
      className="max-w-full flex-row flex-wrap justify-end gap-1 self-end"
      style={{ marginTop: -9, marginHorizontal: 10, zIndex: 1 }}
      accessibilityRole="toolbar"
      accessibilityLabel="Reactions"
    >
      {given.map((r) => (
        <EdgeChip
          key={r.c}
          emoji={r.c}
          count={r.n}
          mine={r.me}
          onPress={onReact ? () => onReact(m.id, r.c) : undefined}
        />
      ))}
    </View>
  ) : null;
  // on the bubble when nothing follows it; under the last thing of the message otherwise
  const chipsOnBubble = !(m.attachments?.length || m.options?.length || m.made?.length || m.approval);

  const copy = async () => {
    const ok = await copyToClipboard(m.text);
    onCopy?.(m.text, ok);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const content = (
    <View
      ref={body}
      className={cn(
        bubbles ? (line ? 'max-w-full' : 'max-w-[92%]') : 'min-w-0 flex-1',
        right ? 'items-end' : 'items-start',
      )}
    >
      {onReplyToSelection && !m.redacted ? (
        <SelectionReply containerRef={body} onReply={(text) => onReplyToSelection(m, text)} />
      ) : null}
      {first && !right && line ? (
        // Name line: the mark and the name over the run, in the author's colour.
        <View
          className="flex-row items-center gap-2 pb-1"
          onLayout={(e) => {
            nameHeight.current = e.nativeEvent.layout.height;
          }}
        >
          <Pressable
            onPress={onAuthorPress ? () => onAuthorPress(m.author) : undefined}
            disabled={!onAuthorPress}
            hitSlop={6}
            className="flex-row items-center gap-1.5"
            accessibilityRole={onAuthorPress ? 'button' : undefined}
            accessibilityLabel={onAuthorPress ? `Open ${m.author.name}'s profile` : m.author.name}
          >
            {m.author.agent ? (
              <AgentMark size={lineMark} />
            ) : (
              <Avatar seed={m.author.id} size={lineMark} label={m.author.name.slice(0, 1)} />
            )}
            <Text
              variant="caption"
              weight="semibold"
              tone={m.author.agent ? 'primary-text' : undefined}
              style={m.author.agent ? undefined : { color: personColor(m.author.id, theme) }}
            >
              {m.author.name}
            </Text>
          </Pressable>
          {!bubbles && showTime ? (
            <Text variant="micro" tone="subtle">
              {messageTime(m.ts)}
            </Text>
          ) : null}
        </View>
      ) : first && !right ? (
        <View
          className="flex-row items-baseline gap-2 pb-0.5"
          onLayout={(e) => {
            nameHeight.current = e.nativeEvent.layout.height;
          }}
        >
          <Pressable
            onPress={onAuthorPress ? () => onAuthorPress(m.author) : undefined}
            disabled={!onAuthorPress}
            accessibilityRole={onAuthorPress ? 'button' : undefined}
            accessibilityLabel={onAuthorPress ? `${m.author.name}'s profile` : undefined}
          >
            <Text variant="caption" weight="semibold" tone={m.author.agent ? 'primary-text' : 'foreground'}>
              {m.author.name}
            </Text>
          </Pressable>
          {!bubbles && showTime ? (
            <Text variant="micro" tone="subtle">
              {messageTime(m.ts)}
            </Text>
          ) : null}
        </View>
      ) : null}

      <BubbleEdge chips={chipsOnBubble ? chips : null} right={right}>
        {text || !(m.attachments?.length || m.made?.length || m.approval) ? (
          <Pressable
            onPress={hasActions ? () => setOpen((o) => !o) : canHold && !touch ? holdPress : undefined}
            onLongPress={canHold && touch ? holdLong : undefined}
            delayLongPress={HOLD_MS}
            accessibilityRole={hasActions || canHold ? 'button' : undefined}
            accessibilityLabel={hasActions || canHold ? `${m.author.name}: ${text}. Actions` : undefined}
            accessibilityState={hold ? undefined : { expanded: open }}
            className={cn(
              // A word with no spaces (a pasted link, a hash) sets a flex item's minimum width, so without this cap the
              // bubble grows to the word and runs off the screen (2026-11-23: a pearcore:// link on a phone).
              'max-w-full',
              bubbles && !hold && (compact ? 'px-2.5 py-1.5' : 'px-3 py-[7px]'),
              // Like Messages: mine in the brand tint, everyone else on a quiet overlay; no edges.
              bubbles && !hold && (mine ? 'bg-primary/[0.28]' : 'bg-overlay/[0.06]'),
              // `hold`: a brighter place for the words to rest, with a hair of an edge, and every corner round.
              bubbles && hold && (compact ? 'border px-3 py-2' : 'border px-3.5 py-2.5'),
              bubbles &&
                hold &&
                (mine
                  ? light
                    ? 'border-primary/[0.36] bg-primary/[0.24]'
                    : 'border-primary/[0.45] bg-primary/[0.30]'
                  : light
                    ? 'border-overlay/[0.10] bg-overlay/[0.055]'
                    : 'border-overlay/20 bg-overlay/[0.135]'),
              web && (hasActions || canHold) && 'cursor-default',
            )}
            style={
              bubbles
                ? hold
                  ? { borderRadius: 16 }
                  : {
                      borderRadius: 17,
                      borderBottomRightRadius: right && last ? 5 : 17,
                      borderBottomLeftRadius: !right && last ? 5 : 17,
                    }
                : undefined
            }
          >
            <RefChips refs={m.refs} onOpen={onOpenRef} className="mb-1.5" style={{ minWidth: 180 }} />
            {quoted.map((q) => (
              <View key={q.id} className="mb-1 border-l-2 border-primary/60 pl-2">
                <Text variant="micro" weight="semibold" tone="primary-text">
                  {q.author.name}
                </Text>
                <Text variant="micro" tone="muted" numberOfLines={2}>
                  {q.lost ? LOST_MESSAGE_WORDS : q.redacted ? 'Message removed' : q.text}
                </Text>
              </View>
            ))}
            {m.lost ? (
              // Every copy was deleted: its place and its replies stay, its words are gone for good.
              <Text
                variant={compact ? 'body-sm' : 'body'}
                tone="subtle"
                className="italic"
                style={{
                  lineHeight: Math.round((compact ? 18 : 19) * textScale),
                  fontSize: textScale === 1 ? undefined : (compact ? 13.5 : 14) * textScale,
                }}
                accessibilityLabel="Message lost: nobody has it any more"
              >
                {text}
              </Text>
            ) : m.redacted ? (
              <Text
                variant={compact ? 'body-sm' : 'body'}
                tone="subtle"
                selectable={!(hold && touch)}
                className="line-through"
                style={{
                  lineHeight: Math.round((compact ? 18 : 19) * textScale),
                  fontSize: textScale === 1 ? undefined : (compact ? 13.5 : 14) * textScale,
                }}
              >
                {text}
              </Text>
            ) : (
              // The words as Markdown: bold, code, lists, a fenced block, links. A pending row is lighter as a whole.
              (() => {
                const words = (
                  <MarkdownText
                    text={m.streaming ? `${m.text} ▍` : m.text}
                    variant={compact ? 'body-sm' : 'body'}
                    tone="foreground"
                    // on a touch screen the hold belongs to the message, not to its words
                    selectable={!(hold && touch)}
                    onLinkPress={onLinkPress}
                    onCopyCode={onCopy}
                    renderText={renderText ? (t) => renderText(t, m) : undefined}
                    scaleBy={textScale}
                  />
                );
                return foldLines && !m.streaming ? (
                  <MessageFold lines={foldLines} lineHeight={Math.round((compact ? 18 : 21) * textScale)}>
                    {words}
                  </MessageFold>
                ) : (
                  words
                );
              })()
            )}
            {below && !m.redacted ? below(m) : null}
          </Pressable>
        ) : null}
      </BubbleEdge>

      {m.options?.length && !m.streaming ? (
        <View className="w-full gap-1.5 pt-1.5" style={{ maxWidth: 420 }} accessibilityRole="radiogroup">
          {m.options.map((o, n) => {
            const chosen = m.chosen === o.id;
            return (
              <Pressable
                key={o.id}
                disabled={!!m.chosen || !onChoose}
                onPress={() => onChoose?.(m.id, o.id)}
                accessibilityRole="radio"
                aria-checked={chosen}
                aria-disabled={!!m.chosen || !onChoose}
                accessibilityLabel={`${o.label}${o.detail ? `, ${o.detail}` : ''}`}
                className={cn(
                  'flex-row items-center gap-2 rounded-control border px-2.5 py-2',
                  chosen ? 'border-primary/70 bg-primary/[0.14]' : 'border-overlay/[0.10] bg-background',
                  !m.chosen && onChoose && 'hover:border-primary/50 active:bg-primary/[0.10]',
                  web && !m.chosen && onChoose && 'cursor-pointer',
                  !!m.chosen && !chosen && 'opacity-45',
                )}
              >
                {o.image ? (
                  <Image
                    source={{ uri: o.image }}
                    resizeMode="cover"
                    style={{ width: 56, height: 42, borderRadius: 6 }}
                  />
                ) : null}
                {chosen ? (
                  <Icon name="check-solid" size={13} tone="primary-text" />
                ) : (
                  <Text variant="caption" weight="bold" tone="primary-text">
                    {n + 1}
                  </Text>
                )}
                <View className="min-w-0 flex-1">
                  <Text variant="caption" weight="semibold">
                    {o.label}
                  </Text>
                  {o.detail ? (
                    <Text variant="micro" tone="muted">
                      {o.detail}
                    </Text>
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      {m.made?.length && !m.streaming ? (
        <View className={cn('flex-row flex-wrap gap-3 pt-1.5', right && 'justify-end')}>
          {m.made.map((made) => (
            <MadeTile
              key={made.id}
              made={made}
              held={heldMade?.(made)}
              menu={madeMenu ? () => madeMenu(made, m) : undefined}
              onReact={onReactMade ? (c) => onReactMade(m, made, c) : undefined}
              recent={recentReactions}
              onReply={onReplyMade ? () => onReplyMade(m, made) : undefined}
              copy={made.label}
              onCopied={(ok) => onCopy?.(made.label, ok)}
            />
          ))}
        </View>
      ) : null}

      {m.approval && !m.streaming ? (
        <View className="w-full pt-1.5">
          <ApprovalCard
            question={m.approval.question}
            preview={m.approval.preview}
            answer={m.approval.answer}
            words={m.approval.words}
            canAnswer={canApprove && !!onApprove}
            onAnswer={onApprove ? (c) => onApprove(m.id, c) : undefined}
            onReopen={onApprove ? () => onApprove(m.id, null) : undefined}
            menu={referenceItems({ where: 'chat', onRefer: onReply ? () => onReply(m.id) : undefined })}
          />
        </View>
      ) : null}

      {m.attachments?.length ? (
        <View className="pt-1.5">
          <Attachments
            items={m.attachments}
            align={right ? 'right' : 'left'}
            onOpen={onOpenAttachment ? (a) => onOpenAttachment(a, m) : undefined}
            onActions={hasActions ? () => setOpen((o) => !o) : canHold ? holdLong : undefined}
          />
        </View>
      ) : null}

      {chipsOnBubble ? null : chips}

      {reactions.length ? (
        <View className={cn('flex-row flex-wrap gap-1 pt-1', right && 'justify-end')}>
          {reactions.map((r) => (
            <Pressable
              key={r.emoji}
              onPress={onReact ? () => onReact(m.id, r.emoji) : undefined}
              disabled={!onReact}
              accessibilityRole="button"
              accessibilityLabel={`${r.emoji} ${r.count}${r.mine ? ', yours' : ''}`}
              accessibilityState={{ selected: !!r.mine }}
              className={cn(
                'flex-row items-center gap-1 rounded-full border px-2 py-0.5',
                r.mine ? 'border-primary/60 bg-primary/[0.14]' : 'border-overlay/[0.10] bg-pane',
                web && onReact && 'cursor-pointer',
              )}
            >
              <Text style={{ fontSize: 12.5 }}>{r.emoji}</Text>
              <Text variant="micro" tone="muted">
                {r.count}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}

      {open && hasActions ? (
        // Icons only: the quick emoji and a + for the rest, then reply and copy.
        <View
          className={cn('mt-1 flex-row flex-wrap items-center gap-1', right && 'justify-end')}
          accessibilityRole="toolbar"
        >
          {onReact || onMore ? (
            <EmojiBar
              size="sm"
              emojis={onReact ? quickReactions : []}
              onPick={(e) => {
                onReact?.(m.id, e);
                setOpen(false);
              }}
              onMore={
                onMore
                  ? () => {
                      onMore(m);
                      setOpen(false);
                    }
                  : undefined
              }
            />
          ) : null}
          {onReply || !m.redacted ? (
            <View className="flex-row items-center gap-0.5 rounded-full border border-overlay/[0.10] bg-pane px-1 py-0.5">
              {onReply ? (
                <IconButton
                  icon="reply"
                  size="xs"
                  tooltip="Reply"
                  onPress={() => {
                    onReply(m.id);
                    setOpen(false);
                  }}
                  className="rounded-full"
                />
              ) : null}
              {!m.redacted ? (
                <IconButton
                  icon={copied ? 'tick' : 'copy'}
                  size="xs"
                  tooltip={copied ? 'Copied' : 'Copy'}
                  onPress={copy}
                  className="rounded-full"
                />
              ) : null}
            </View>
          ) : null}
        </View>
      ) : null}

      {/* Made things carry their own; the approval card has Reply on its right-click. */}
      {under && !m.streaming && !m.made?.length && !m.approval && (onReact || onReply || !m.redacted) ? (
        <MessageActions
          className="pt-1"
          align={right ? 'right' : 'left'}
          reactions={
            m.lost || m.redacted ? [] : (m.reactions ?? []).map((r) => ({ c: r.emoji, n: r.count, me: r.mine }))
          }
          onReact={onReact && !m.lost && !m.redacted ? (c) => onReact(m.id, c) : undefined}
          recent={recentReactions}
          onReply={onReply ? () => onReply(m.id) : undefined}
          copy={m.redacted || m.lost ? undefined : m.text}
          onCopied={(ok) => onCopy?.(m.text, ok)}
          onDelete={
            onDelete && !m.redacted && !m.lost && !m.pending && (canDelete ? canDelete(m, !!mine) : !!mine)
              ? () => onDelete(m.id)
              : undefined
          }
          onDeleteForMe={onDeleteForMe && kinds.forMe ? () => onDeleteForMe(m.id) : undefined}
          onDeleteForEveryone={onDeleteForEveryone && kinds.forEveryone ? () => onDeleteForEveryone(m.id) : undefined}
        />
      ) : null}

      {/* `hold`: no time at rest (it is the first line of the held message's list); "sending…" stays */}
      {(bubbles && showTime && last && !hold) || m.pending ? (
        <Text variant="micro" tone="subtle" className="px-1 pt-0.5">
          {[bubbles && showTime && !hold ? messageTime(m.ts) : null, m.pending ? 'sending…' : null]
            .filter(Boolean)
            .join(' · ')}
        </Text>
      ) : null}
    </View>
  );

  return (
    <View
      className={cn(
        'flex-row gap-2',
        right ? 'justify-end' : 'justify-start',
        m.pending && 'opacity-60',
        held && 'opacity-0',
        className,
      )}
      // 2 px between the bubbles of a group, 10 px between groups (8 when compact).
      style={[{ paddingTop: first ? (compact ? 8 : 10) : 2 }, style]}
    >
      {!right && !line ? (
        <View style={{ width: avatar }}>
          {first ? (
            // the picture opens the profile: a bot's settings, a person's devices
            <Pressable
              onPress={onAuthorPress ? () => onAuthorPress(m.author) : undefined}
              disabled={!onAuthorPress}
              hitSlop={6}
              accessibilityRole={onAuthorPress ? 'button' : undefined}
              accessibilityLabel={onAuthorPress ? `Open ${m.author.name}'s profile` : m.author.name}
            >
              {m.author.agent ? (
                <AgentMark size={avatar} />
              ) : (
                <Avatar
                  seed={m.author.id}
                  size={avatar}
                  label={m.author.name.slice(0, 1)}
                  accessibilityLabel={m.author.name}
                />
              )}
            </Pressable>
          ) : null}
        </View>
      ) : null}
      {content}
    </View>
  );
}
