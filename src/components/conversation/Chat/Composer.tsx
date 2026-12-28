import React, { useRef, useState, type ReactNode } from 'react';
import { Platform, TextInput, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { useTheme } from '@/theme/ThemeProvider';
import { fontWeightValue } from '@/theme/tokens';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { Text } from '@/components/foundations/Text/Text';
import { VoiceButton } from '@/components/input/VoiceInput/VoiceButton';
import type { VoiceInputOptions } from '@/components/input/VoiceInput/useVoiceInput';
import { RefChips } from './RefChip';
import type { ChatRef } from './refsLogic';
import { appendSpoken } from '@/components/input/VoiceInput/voiceLogic';

const LINE = 21; // one line of the field

/**
 * The row's one height: the field (one line), the microphone, Stop and Send are all this tall, and the buttons round
 * (the owner, 2026-12-16: "that text input is one line, and it's the same height as the ... speech-to-text button and
 * the enter button. That should all be one consistent height ... a little bit smaller than the dock"; the dock's
 * buttons are 48).
 */
export const COMPOSER_HEIGHTS = { sm: 34, md: 40, lg: 44 } as const;
export type ComposerSize = keyof typeof COMPOSER_HEIGHTS;

export interface ComposerProps {
  value: string;
  onChangeText: (text: string) => void;
  /** Send what is in the field. The field does not empty itself: the app does, once the message went. */
  onSend: () => void;
  /** A message is on its way: Send waits. */
  sending?: boolean;
  placeholder?: string;
  /** Who is being answered: shown above the field, with a mark to stop answering. */
  replyTo?: { name: string; text: string } | null;
  onCancelReply?: () => void;
  /** The things the next message is about (sent to the chat, dragged in): chips above the field. */
  refs?: readonly ChatRef[];
  /** The × on a chip: the message is no longer about it. */
  onRemoveRef?: (ref: ChatRef) => void;
  /** A double click on a chip: go back to the thing. */
  onOpenRef?: (ref: ChatRef) => void;
  /** Shows a paperclip inside the field, at its right end, that calls this (to pick a file). */
  onAttach?: () => void;
  /**
   * The add button inside the field, at its right end, in the paperclip's place: an `AddMenu` (the familiar one)
   * or an `AddStack` (the fan-out). Given, the paperclip is not drawn.
   */
  add?: ReactNode;
  /** How many lines the field grows to before it scrolls. Default 6. */
  maxLines?: number;
  disabled?: boolean;
  /** Anything else before the field. */
  leading?: ReactNode;
  /** Anything else after the field, before Send. */
  trailing?: ReactNode;
  /** Something resting on the field's top edge: the line that says what an agent is doing (`WorkLine`). */
  above?: ReactNode;
  /**
   * A microphone right of the field, left of Send: press to talk, press again and the words are written into the
   * field after what is there. Nothing is sent until Send. The app supplies `transcribe` (Pearkit holds no key).
   */
  voice?: Omit<VoiceInputOptions, 'onText'>;
  /**
   * Said above the field while the microphone listens, when the app gathers what is pressed meanwhile ("Listening:
   * press things to add them to this message · Esc cancels"). Left out, nothing is said.
   */
  listeningHint?: string;
  /** An answer is coming: with the field empty, Send turns into Stop, which calls this. */
  onStop?: () => void;
  busy?: boolean;
  /** Tighter, for a sidebar. */
  compact?: boolean;
  /** The row's one height (`COMPOSER_HEIGHTS`): `sm` 34, `md` 40, `lg` 44. Default `md`, `sm` when `compact`. */
  size?: ComposerSize;
  /** Classes for the field itself (its background, its border): a darker field, say. */
  fieldClassName?: string;
  /** Something besides words waits to be sent (picked files): Send is ready with the field empty. */
  sendable?: boolean;
  /** Focus the field when it appears. */
  autoFocus?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
}

/**
 * Where a message is written: a pill-shaped field that grows with its text, a paperclip inside it at its right
 * end, Send beside it, and a banner while answering somebody. On a keyboard, Enter sends and Shift+Enter starts a new line;
 * a phone's Return key is a new line, and the button sends.
 */
export const Composer = React.forwardRef<React.ComponentRef<typeof TextInput>, ComposerProps>(function Composer(
  {
    value,
    onChangeText,
    onSend,
    sending,
    placeholder = 'Message',
    replyTo,
    onCancelReply,
    refs,
    onRemoveRef,
    onOpenRef,
    onAttach,
    add,
    maxLines = 6,
    disabled,
    leading,
    trailing,
    above,
    voice,
    listeningHint,
    onStop,
    busy,
    compact,
    size,
    fieldClassName,
    sendable,
    autoFocus,
    className,
    style,
    inputStyle,
  },
  ref,
) {
  const theme = useTheme();
  const [height, setHeight] = useState(LINE);
  const [focused, setFocused] = useState(false);
  const [listening, setListening] = useState(false);
  const inner = useRef<React.ComponentRef<typeof TextInput>>(null);
  const web = Platform.OS === 'web';
  // A phone's browser zooms the page when a field's text is under 16px; with a mouse the field matches the messages.
  const touch =
    !web ||
    !!(globalThis as { matchMedia?: (q: string) => { matches: boolean } }).matchMedia?.('(pointer: coarse)').matches;
  const fontSize = touch ? 16 : compact ? 13 : 14.5;
  const min = COMPOSER_HEIGHTS[size ?? (compact ? 'sm' : 'md')];
  const can = (!!value.trim() || !!sendable) && !sending && !disabled;
  // The microphone, Stop and Send: exactly the field's one-line height, round.
  const round: ViewStyle = { width: min, height: min, borderRadius: min / 2 };
  const send = () => {
    if (can) onSend();
  };
  const buttonSize = min >= 44 ? 'lg' : min >= 40 ? 'md' : 'sm';

  return (
    <View className={cn('border-t border-overlay/[0.06] bg-background', className)} style={style}>
      {replyTo ? (
        <View className="flex-row items-center gap-2 px-3 pt-2">
          <View className="flex-1 border-l-2 border-primary/60 pl-2">
            <Text variant="micro" weight="semibold" tone="primary-text">
              Replying to {replyTo.name}
            </Text>
            <Text variant="micro" tone="muted" numberOfLines={1}>
              {replyTo.text}
            </Text>
          </View>
          {onCancelReply ? (
            <IconButton icon="close" size="xs" accessibilityLabel="Cancel the reply" onPress={onCancelReply} />
          ) : null}
        </View>
      ) : null}
      <RefChips refs={refs} onOpen={onOpenRef} onRemove={onRemoveRef} className="px-3 pt-2" />
      {listening && listeningHint ? (
        <Text variant="micro" tone="subtle" className="px-3 pt-2" numberOfLines={1} accessibilityLiveRegion="polite">
          {listeningHint}
        </Text>
      ) : null}
      {above ? (
        // on the field's top edge: the row's own padding is taken back
        <View style={{ paddingHorizontal: compact ? 8 : 10, paddingTop: 6, marginBottom: -(compact ? 8 : 10) }}>
          {above}
        </View>
      ) : null}
      <View className="flex-row items-end gap-1.5" style={{ padding: compact ? 8 : 10 }}>
        {leading}
        <View
          className={cn(
            'flex-1 flex-row items-end rounded-[18px] border bg-inset px-[13px]',
            focused ? 'border-primary/60' : 'border-overlay/[0.10]',
            disabled && 'opacity-50',
            fieldClassName,
          )}
          // The field itself has no padding, so its content height is exactly its lines: the padding is here.
          style={{ minHeight: min, paddingVertical: (min - 2 - LINE) / 2 }}
        >
          {/* The same words, invisible, in the same type and width: their height is the field's height. The field
              cannot be asked (on the web it only ever reports the box it already has), and this shrinks as well as grows. */}
          <Text
            pointerEvents="none"
            accessible={false}
            importantForAccessibility="no-hide-descendants"
            onLayout={(e) =>
              setHeight(Math.max(LINE, Math.min(maxLines * LINE, Math.ceil(e.nativeEvent.layout.height))))
            }
            className="absolute left-[13px] right-[13px] top-0 opacity-0"
            style={{ fontSize, lineHeight: LINE } as TextStyle}
          >
            {value}
            {'​'}
          </Text>
          <TextInput
            ref={(node) => {
              inner.current = node;
              if (typeof ref === 'function') ref(node);
              else if (ref) ref.current = node;
            }}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={theme.colors.subtle}
            accessibilityLabel={placeholder}
            multiline
            editable={!disabled}
            autoFocus={autoFocus}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyPress={
              web && !touch
                ? (e) => {
                    const k = e.nativeEvent as unknown as { key: string; shiftKey?: boolean; isComposing?: boolean };
                    if (k.key === 'Enter' && !k.shiftKey && !k.isComposing) {
                      (e as unknown as { preventDefault: () => void }).preventDefault();
                      send();
                    }
                  }
                : undefined
            }
            className="min-w-0 flex-1 p-0 text-foreground"
            textAlignVertical="top"
            style={[
              {
                height,
                lineHeight: LINE,
                fontSize,
                fontFamily: web ? theme.fonts.web : theme.fonts.native?.medium,
                fontWeight: web || !theme.fonts.native ? fontWeightValue.medium : undefined,
              } as TextStyle,
              web ? ({ outlineStyle: 'none', resize: 'none' } as unknown as TextStyle) : null,
              inputStyle,
            ]}
          />
          {add ? (
            <View className="-mr-[9px] ml-1" style={{ marginVertical: (LINE - 30) / 2 }}>
              {add}
            </View>
          ) : onAttach ? (
            // Inside the field, so it reads as part of writing a message; it sits on the last line as the text grows.
            <IconButton
              icon="paperclip"
              size="sm"
              variant="ghost"
              accessibilityLabel="Attach a file"
              onPress={onAttach}
              disabled={disabled}
              className="-mr-[9px] ml-1"
              style={{ marginVertical: (LINE - 30) / 2 }}
            />
          ) : null}
        </View>
        {trailing}
        {voice ? (
          <VoiceButton
            {...voice}
            size={buttonSize}
            style={round}
            onText={(text) => onChangeText(appendSpoken(value, text))}
            onStart={() => {
              setListening(true);
              voice.onStart?.();
            }}
            onStop={(why) => {
              setListening(false);
              voice.onStop?.(why);
            }}
          />
        ) : null}
        {busy && onStop && !value.trim() && !sendable ? (
          <IconButton
            icon="stop-circle"
            size={buttonSize}
            variant="subtle"
            style={round}
            accessibilityLabel="Stop"
            tooltip="Stop"
            onPress={onStop}
          />
        ) : (
          <IconButton
            icon="arrow-up"
            size={buttonSize}
            variant="solid"
            style={round}
            disabled={!can}
            accessibilityLabel={sending ? 'Sending' : 'Send'}
            accessibilityState={{ disabled: !can, busy: !!sending }}
            onPress={send}
          />
        )}
      </View>
    </View>
  );
}) as React.ForwardRefExoticComponent<ComposerProps & React.RefAttributes<React.ComponentRef<typeof TextInput>>>;
