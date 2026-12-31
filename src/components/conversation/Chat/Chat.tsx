/**
 * Chat: the whole chat (`Chat`), and its pieces for an app that places them itself (`MessageList`, `Composer`…).
 * They hold no messages and talk to no network: the app passes `messages` and gets `onSend`, `onReact`, `onReply`
 * back.
 *
 * React Native primitives and pearkit pieces only, so the same files run in Electron, the browser and on a phone.
 */
import React, { useCallback, useMemo, useState, type ReactNode } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Text } from '@/components/foundations/Text/Text';
import { referenceItems } from '@/components/buttons/ContextMenu/ContextMenu';
import type { MenuItem } from '@/components/buttons/Menu/Menu';
import { AddStack } from '@/components/conversation/AddMenu/AddStack';
import { AddMenu } from '@/components/conversation/AddMenu/AddMenu';
import { standardAddItems } from '@/components/conversation/AddMenu/addMenuLogic';
import { pushRecent } from '@/components/input/EmojiPicker/emoji';
import { askMicrophoneFirst } from '@/components/input/VoiceInput/askFirst';
import { createWebRecorder } from '@/debug/recorder';
import type { Transcribe, VoiceStopReason } from '@/components/input/VoiceInput/useVoiceInput';
import { sendReaction } from '@/components/conversation/EmojiReactions/reactionsLogic';
import { MessageList } from './MessageList';
import type { HeldLine } from './HeldMessage';
import { Composer, type ComposerSize } from './Composer';
import { chatFeatures, typingLine, type AddLook, type ChatFeatures } from './features';
import { hasRef, type ChatRef } from './refsLogic';
import { madeRef, type ChatMade } from './madeLogic';
import type { ChatAttachment, ChatAuthor, ChatMessage } from './types';
import type { ApprovalChoice } from './askLogic';

export * from './types';
export * from './refsLogic';
export * from './RefChip';
export * from './RefDrag';
export * from './madeLogic';
export * from './MessageFold';
export * from './SelectionReply';
export * from './MadeTile';
export * from './FilesGrid';
export * from './chatLogic';
export * from './AgentMark';
export * from './Attachments';
export * from './attachmentsLogic';
export * from './MessageRow';
export * from './MessageList';
export * from './Composer';
export * from './AskCard';
export * from './AskFold';
export * from './ApprovalCard';
export * from './features';
export * from './heldLogic';
export * from './HeldMessage';
export * from './MessageDetails';
export * from './WorkLine';

/** What a sent message carries besides its words. */
export interface ChatSent {
  /** The message it answers (Reply under a message). */
  replyTo?: string;
  /** The things it is about, waiting above the field when it was sent. */
  refs: ChatRef[];
}

export interface ChatProps {
  messages: ChatMessage[];
  /** Who is writing here. */
  me: ChatAuthor;
  /** What it shows and allows: a preset (`CHAT_SIDEBAR`, `CHAT_ROOM`) or some switched (`chatFeatures({...})`). */
  features?: Partial<ChatFeatures>;
  /** A message to send. Pearkit sends nothing: the app does, and passes it back in `messages`. */
  onSend: (text: string, sent: ChatSent) => void;
  /** Give an emoji to a message, or take mine back (the heart is '+'). */
  onReact?: (messageId: string, c: string) => void;
  /** An agent's option was chosen. */
  onChoose?: (messageId: string, optionId: string) => void;
  /** The add button inside the field: files, or photos and video. */
  onAttach?: (kind: 'files' | 'media') => void;
  onOpenAttachment?: (attachment: ChatAttachment, message: ChatMessage) => void;
  /** Names of the others writing now. */
  typing?: string[];
  placeholder?: string;
  /** Said while there are no messages. */
  emptyText?: string;
  /** Things to say first, while there are no messages: a press sends one. */
  starters?: string[];
  /** An answer is coming: with the field empty, Send turns into Stop. */
  busy?: boolean;
  onStop?: () => void;
  /** The things the next message is about: chips above the field. The app keeps them. */
  refs?: ChatRef[];
  /** A thing to add to them: Reply on a made thing (and the app's own Send to chat, drags, clicks while listening). */
  onAddRef?: (ref: ChatRef) => void;
  onRemoveRef?: (ref: ChatRef) => void;
  /** A double click on a reference: the app goes to the thing and lights it up. */
  onOpenRef?: (ref: ChatRef) => void;
  /** Talking instead of typing: the microphone writes into the field. The app turns the audio into words. */
  transcribe?: Transcribe;
  /** Ask the system for the microphone first (Electron on a Mac: `askForMediaAccess`). */
  askMicrophone?: () => Promise<boolean>;
  /** The microphone is listening (true) or not: the app can gather what is pressed meanwhile as references. */
  onListening?: (on: boolean, why?: VoiceStopReason) => void;
  /** Said above the field while listening. */
  listeningHint?: string;
  /** An emoji given to a made thing, or taken back. */
  onReactMade?: (messageId: string, made: ChatMade, c: string) => void;
  /** Use this on a made thing: only an app with a place for it (Studio's proposal, Pearcast's timeline). */
  onUseMade?: (made: ChatMade, messageId: string) => void;
  /** The app's word for Use ("Save as new version"). */
  useLabel?: string;
  /** The agent's approval was answered (`use`, `not_yet`), or opened again (null). */
  onApprove?: (messageId: string, choice: ApprovalChoice | null) => void;
  /** Whether this person may Use (write access to the thing). Default true. */
  canApprove?: boolean;
  /** Delete a message (Delete on its held list, asked once). The app removes it or marks it `redacted`. */
  onDelete?: (messageId: string) => void;
  /** Who may delete a message. Default: its author (`me`) only. A room's owner passes a rule that includes them. */
  canDelete?: (message: ChatMessage) => boolean;
  /** Draw a run of plain words yourself: names in a message (`MarkdownText` `renderText`). */
  renderText?: (text: string, message: ChatMessage) => React.ReactNode | null;
  /** Blocks under a message's words, inside its bubble (a link's card, an alarm): the app's own. */
  below?: (message: ChatMessage) => React.ReactNode;
  /** Fold a long message after this many lines, with "Show more". */
  foldLines?: number;
  /** The message field's one height (`COMPOSER_HEIGHTS`): the field, the microphone and Send all this tall. */
  composerSize?: ComposerSize;
  /** Classes for the message field itself (a darker field). */
  fieldClassName?: string;
  /** Picked files wait to be sent (the app keeps them): Send is ready with no words, and sends ''. */
  sendable?: boolean;
  /**
   * Delete for me: the message goes from this device only (anyone, any message). With `onDeleteForEveryone`, the
   * trash can offers both. When every person has deleted a message, the app marks it `lost`.
   */
  onDeleteForMe?: (messageId: string) => void;
  /** Delete for everyone: offered to its author, the person an agent works for, and `roomOwnerId`. */
  onDeleteForEveryone?: (messageId: string) => void;
  /** The room's owner: may delete any message for everyone. */
  roomOwnerId?: string;
  /** An author's mark or name was pressed: open their profile. */
  onAuthorPress?: (author: ChatAuthor) => void;
  /** A made thing's right-click, when the app wants other items than Reply, Use this and Copy. */
  madeMenu?: (made: ChatMade, message: ChatMessage) => MenuItem[];
  /**
   * The app's own lines in a held message's list, after Copy and Details and before Delete (`HeldMessage` `more`):
   * a file into another place, everything from this person… Never buttons on the message.
   */
  heldMore?: (message: ChatMessage, mine: boolean) => readonly HeldLine[] | null | undefined;
  /** Shown above the messages (a load-older line, a notice). */
  header?: ReactNode;
  /**
   * What an agent is doing right now, resting on the field's top edge: a `WorkLine`. Nothing of the work is written
   * into the conversation; its steps are kept on the answer (`ChatMessage.steps`) and read in its Details.
   */
  workLine?: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/** The add button in the chat's field, in the version the app picked (`features.addLook`). */
function ChatAddButton({ look, onAttach }: { look: AddLook; onAttach: (kind: 'files' | 'media') => void }) {
  const items = standardAddItems({ files: () => onAttach('files'), media: () => onAttach('media') });
  if (look === 'menu') return <AddMenu size="sm" accessibilityLabel="Add to the message" items={items} />;
  return (
    <AddStack
      size="sm"
      accessibilityLabel="Add to the message"
      items={items}
      layout={look === 'list' ? 'list' : 'auto'}
    />
  );
}

/**
 * The whole chat, for any app, built from Pearkit's pieces: the messages (`MessageList`), each at rest with nothing
 * but its words and what it was given, and opened by a hold or a click (`HeldMessage`: the emoji, Reply, Copy,
 * Details, Delete); an agent's options as
 * buttons and what it made as pictures (`MadeTile`); and the `Composer`, with the references waiting above the
 * field, the add button inside it, the microphone and Send. It keeps only what is being written and what is being
 * answered; the messages, the references and the network are the app's.
 */
export function Chat({
  messages,
  me,
  features,
  onSend,
  onReact,
  onChoose,
  onAttach,
  onOpenAttachment,
  typing = [],
  placeholder = 'Message',
  emptyText,
  starters = [],
  busy,
  onStop,
  refs = [],
  onAddRef,
  onRemoveRef,
  onOpenRef,
  transcribe,
  askMicrophone,
  onListening,
  listeningHint,
  onReactMade,
  onUseMade,
  useLabel,
  madeMenu,
  onApprove,
  canApprove,
  onDelete,
  canDelete,
  renderText,
  below,
  foldLines,
  composerSize,
  fieldClassName,
  sendable,
  onDeleteForMe,
  onDeleteForEveryone,
  roomOwnerId,
  onAuthorPress,
  heldMore,
  header,
  workLine,
  className,
  style,
}: ChatProps) {
  const f = useMemo(() => chatFeatures(features), [features]);
  const [text, setText] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [recent, setRecent] = useState<string[]>([]);
  const byId = useMemo(() => new Map(messages.map((m) => [m.id, m])), [messages]);
  const answering = replyTo ? byId.get(replyTo) : undefined;

  const recorder = useMemo(
    () => (askMicrophone ? askMicrophoneFirst(createWebRecorder(), askMicrophone) : undefined),
    [askMicrophone],
  );
  const send = useCallback(
    (words: string) => {
      const t = words.trim();
      if (!t && !sendable) return;
      onSend(t, { replyTo: replyTo ?? undefined, refs: [...refs] });
      setText('');
      setReplyTo(null);
    },
    [onSend, replyTo, refs, sendable],
  );
  const react = (id: string, c: string) => {
    setRecent((r) => pushRecent(r, sendReaction(c), 8));
    onReact?.(id, c);
  };
  const reactMade = (m: ChatMessage, made: ChatMade, c: string) => {
    setRecent((r) => pushRecent(r, sendReaction(c), 8));
    onReactMade?.(m.id, made, c);
  };
  const replyMade = onAddRef && f.replies ? (_m: ChatMessage, made: ChatMade) => onAddRef(madeRef(made)) : undefined;
  const menuForMade = (made: ChatMade, m: ChatMessage): MenuItem[] =>
    madeMenu
      ? madeMenu(made, m)
      : referenceItems({
          where: 'chat',
          onRefer: replyMade ? () => replyMade(m, made) : undefined,
          onUse: onUseMade ? () => onUseMade(made, m.id) : undefined,
          useLabel,
          onCopy: f.copy
            ? () => void globalThis.navigator?.clipboard?.writeText(made.label).catch(() => {})
            : undefined,
        });

  const empty = !messages.length ? (
    <View className="gap-3 px-3 pb-2">
      {emptyText ? (
        <Text variant="caption" tone="muted" className="text-center">
          {emptyText}
        </Text>
      ) : null}
      {/* Things to say first, as messages not yet sent: the outline of my own bubble, on my side. */}
      {f.starters && starters.length ? (
        <View className={cn('gap-1.5', f.look === 'bubbles' ? 'items-end' : 'items-start')}>
          {starters.map((s) => (
            <Pressable
              key={s}
              onPress={() => send(s)}
              accessibilityRole="button"
              className="border border-dashed border-primary/45 px-3 py-1.5 hover:bg-primary/[0.08] active:bg-primary/[0.14]"
              style={{ borderRadius: 16, borderBottomRightRadius: f.look === 'bubbles' ? 5 : 16 }}
            >
              <Text variant="label" tone="primary-text" style={{ fontSize: f.compact ? 13 : 14.5 }}>
                {s}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  ) : undefined;

  return (
    <View className={cn('flex-1 bg-background', className)} style={style}>
      <MessageList
        className="flex-1"
        messages={messages}
        currentUserId={me.id}
        look={f.look}
        avatars={f.avatars}
        textScale={f.textScale}
        compact={f.compact}
        showDays={f.days}
        showTimes={f.times}
        actions="hold"
        recentReactions={recent}
        onReact={f.reactions && onReact ? react : undefined}
        onReply={f.replies ? setReplyTo : undefined}
        onOpenAttachment={onOpenAttachment}
        onOpenRef={onOpenRef}
        onChoose={f.options ? onChoose : undefined}
        madeMenu={menuForMade}
        onReactMade={f.reactions && onReactMade ? reactMade : undefined}
        onReplyMade={replyMade}
        heldMade={(made) => hasRef(refs, madeRef(made).subject)}
        onApprove={onApprove}
        canApprove={canApprove}
        onDelete={f.delete ? onDelete : undefined}
        canDelete={canDelete ? (m) => canDelete(m) : undefined}
        renderText={renderText}
        below={below}
        foldLines={foldLines}
        onDeleteForMe={f.delete ? onDeleteForMe : undefined}
        onDeleteForEveryone={f.delete ? onDeleteForEveryone : undefined}
        roomOwnerId={roomOwnerId}
        onAuthorPress={onAuthorPress}
        heldMore={heldMore}
        emptyState={empty}
        header={header}
        footer={
          f.typing && typing.length ? (
            <Text variant="micro" tone="muted" className="px-3 pt-1.5" accessibilityLiveRegion="polite">
              {typingLine(typing)}
            </Text>
          ) : null
        }
      />
      <Composer
        value={text}
        onChangeText={setText}
        onSend={() => send(text)}
        placeholder={placeholder}
        above={workLine}
        compact={f.compact}
        size={composerSize}
        fieldClassName={fieldClassName}
        sendable={sendable}
        replyTo={answering ? { name: answering.author.name, text: answering.text } : null}
        onCancelReply={() => setReplyTo(null)}
        refs={refs}
        onRemoveRef={onRemoveRef}
        onOpenRef={onOpenRef}
        busy={busy}
        onStop={onStop}
        listeningHint={listeningHint}
        add={f.attach && onAttach ? <ChatAddButton look={f.addLook} onAttach={onAttach} /> : undefined}
        voice={
          transcribe
            ? {
                transcribe,
                recorder,
                onStart: () => onListening?.(true),
                onStop: (why) => onListening?.(false, why),
              }
            : undefined
        }
      />
    </View>
  );
}
