import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StatusBar, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Text } from '@/components/foundations/Text/Text';
import { MarkdownText } from '@/components/foundations/MarkdownText/MarkdownText';
import { useTheme } from '@/theme/ThemeProvider';
import { useKeyboardInset } from '@/components/feedback/KeyboardSheet/KeyboardSheet';
import { Attachments } from './Attachments';
import { LOST_MESSAGE_WORDS } from './chatLogic';
import { detailsTop, stepParts, whenWords, workWords } from './heldLogic';
import { HeldBack, heldBottom, HeldMark } from './heldParts';
import type { ChatAttachment, ChatMessage } from './types';

/** Steps shown before "Show all". */
const STEPS_SHOWN = 8;

const MONO = Platform.select({
  web: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  ios: 'Menlo',
  default: 'monospace',
});

export interface MessageDetailsProps {
  message: ChatMessage;
  /** Written by the person using the app: the page says "You". */
  mine?: boolean;
  /** The messages this one answers, one line each over its words. */
  quoted?: ChatMessage[];
  /** The only thing to press: the way back. */
  onBack: () => void;
  /** Draw a run of plain words yourself, as `MessageRow` `renderText`. */
  renderText?: (text: string, message: ChatMessage) => React.ReactNode | null;
  /** Blocks under the words (a link's card), as `MessageRow` `below`. */
  below?: (message: ChatMessage) => React.ReactNode;
  onLinkPress?: (url: string) => void;
  /** Told after a code block was copied, as `MessageRow` `onCopy`. */
  onCopy?: (text: string, ok: boolean) => void;
  onOpenAttachment?: (attachment: ChatAttachment, message: ChatMessage) => void;
  /** The scale of the words in the conversation (`MessageRow` `textScale`); the page reads a little larger. */
  textScale?: number;
  /** The safe-area inset under the way back: px, or on the web a CSS length. Default on the web: the device's own. */
  inset?: number | string;
  /**
   * The safe-area inset over the page: px, or on the web a CSS length. Default: on the web the device's own, on
   * Android the status bar's height, on an iPhone the tallest there is (`HELD_TOP`). An app that knows its insets
   * passes its own; a page already placed under the status area passes 0.
   */
  insetTop?: number | string;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Details of one message, as a page of its own, like a note (the owner, 2026-12-20): who wrote it and when, what its
 * agent did on the way to it (`message.steps`), then the whole of it, its words to select and copy. Nothing to press
 * but the way back. `HeldMessage` opens it from "Details"; an app with its own held view places it in a full-screen
 * `AppModal`.
 */
export function MessageDetails({
  message: m,
  mine,
  quoted = [],
  onBack,
  renderText,
  below,
  onLinkPress,
  onCopy,
  onOpenAttachment,
  textScale = 1,
  inset,
  insetTop,
  className,
  style,
}: MessageDetailsProps) {
  const theme = useTheme();
  const keyboard = useKeyboardInset();
  const [all, setAll] = useState(false);
  const web = Platform.OS === 'web';
  const steps = m.steps ?? [];
  const first = steps[0]?.ts ?? m.ts;
  const shown = all ? steps : steps.slice(0, STEPS_SHOWN);
  const gone = m.lost ? LOST_MESSAGE_WORDS : m.redacted ? 'Message removed' : null;
  const mono = { fontFamily: MONO, fontSize: 13, lineHeight: 19 };

  return (
    <View className={cn('flex-1 bg-background', className)} style={style} testID="message-details">
      <ScrollView
        className="flex-1"
        contentContainerStyle={
          {
            alignItems: 'center',
            paddingHorizontal: 20,
            // under the status area, never under the clock (issue 91)
            paddingTop: detailsTop(insetTop, Platform.OS, StatusBar.currentHeight),
            // clear of the way back
            paddingBottom: 110,
          } as unknown as ViewStyle
        }
        keyboardShouldPersistTaps="handled"
      >
        <View className="w-full gap-4" style={{ maxWidth: 720 }}>
          <View className="flex-row items-center gap-2.5">
            <HeldMark author={m.author} size={28} />
            <View className="min-w-0 flex-1">
              <Text weight="bold" numberOfLines={1} style={{ fontSize: 16, lineHeight: 21 }}>
                {mine ? 'You' : m.author.name}
              </Text>
              <Text variant="micro" tone="muted" testID="message-details-when">
                {whenWords(m.ts)}
              </Text>
            </View>
          </View>

          {steps.length ? (
            // what the agent did, set apart from the answer as code is from prose
            <View
              className="gap-1 rounded-r-lg border-l-[3px] border-primary bg-overlay/[0.04] py-2.5 pl-3 pr-3"
              testID="message-details-steps"
            >
              <Text variant="overline" tone="muted" className="pb-0.5 uppercase">
                {workWords(steps, m.ts)}
              </Text>
              {shown.map((step) => {
                const part = stepParts(step, first);
                return (
                  <View key={step.id} className="flex-row gap-2">
                    <Text tone="subtle" style={[mono, { width: 44, textAlign: 'right' }]}>
                      {part.at}
                    </Text>
                    <Text tone={step.kind === 'ask' ? 'warning' : 'primary-text'} style={[mono, { fontWeight: '600' }]}>
                      {part.tool}
                    </Text>
                    <Text tone="foreground" selectable className="min-w-0 flex-1" style={mono}>
                      {part.what}
                    </Text>
                  </View>
                );
              })}
              {shown.length < steps.length ? (
                <Pressable
                  onPress={() => setAll(true)}
                  accessibilityRole="button"
                  testID="message-details-all"
                  className={cn('self-start rounded-control py-1.5 pr-2 active:opacity-70', web && 'cursor-pointer')}
                >
                  <Text variant="caption" weight="semibold" tone="primary-text">
                    Show all {steps.length}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          ) : null}

          <View testID="message-details-words">
            {quoted.map((q) => (
              <View key={q.id} className="mb-2 border-l-2 border-primary/60 pl-2">
                <Text variant="caption" tone="muted" numberOfLines={1}>
                  {q.author.name}: {q.lost ? LOST_MESSAGE_WORDS : q.redacted ? 'Message removed' : q.text}
                </Text>
              </View>
            ))}
            {gone ? (
              <Text tone="subtle" className="italic">
                {gone}
              </Text>
            ) : m.text ? (
              <MarkdownText
                text={m.text}
                tone="foreground"
                selectable
                onLinkPress={onLinkPress}
                onCopyCode={onCopy}
                renderText={renderText ? (t) => renderText(t, m) : undefined}
                scaleBy={textScale * 1.04}
              />
            ) : null}
            {below && !gone ? below(m) : null}
            {m.attachments?.length && !gone ? (
              <View style={{ paddingTop: m.text ? 10 : 0 }}>
                <Attachments
                  items={m.attachments}
                  onOpen={onOpenAttachment ? (a) => onOpenAttachment(a, m) : undefined}
                />
              </View>
            ) : null}
          </View>
        </View>
      </ScrollView>
      <HeldBack onPress={onBack} theme={theme} bottom={heldBottom(inset, keyboard.inset)} />
    </View>
  );
}
