import React, { type ReactNode } from 'react';
import { Image, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon } from '@/icons/Icon';
import type { MenuItem } from '@/components/buttons/Menu/Menu';
import { Button } from '@/components/buttons/Button/Button';
import { ContextMenu } from '@/components/buttons/ContextMenu/ContextMenu';
import { Text } from '@/components/foundations/Text/Text';
import { approvalOutcome, approvalWords, type ApprovalChoice, type ApprovalWords } from './askLogic';

export interface ApprovalCardProps {
  /** The question, in the app's words: "Submit to the group icon proposal?" */
  question: string;
  /** A small picture of the thing (a data: or file URL), or a drawing of it. */
  preview?: string;
  picture?: ReactNode;
  /** How it was answered; left out while it is open. */
  answer?: ApprovalChoice | null;
  onAnswer?: (choice: ApprovalChoice) => void;
  /** Undo after Use, Ask again after Not yet: the card opens again. Left out, the answer stands. */
  onReopen?: () => void;
  /** The app's words for the buttons and the lines after. */
  words?: ApprovalWords;
  /** Whether this person may Use (write access to the thing). Default true. Without it they see the lock line. */
  canAnswer?: boolean;
  lockHint?: string;
  /** The answer is on its way. */
  busy?: boolean;
  /** Its right-click menu: Reply, as on any message (`referenceItems({ where: 'chat', onRefer })`). */
  menu?: MenuItem[] | (() => MenuItem[]);
  /** It waits above the field as a reference: its outline stays on. */
  held?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The agent asks once, in one line: the thing's picture, the app's question, **Use** and **Not yet** (the same ask
 * and record as `AskCard`, for approval instead of permission). Answered, it leaves a line in the app's words with
 * Undo (or Ask again). It is a message like any other: Reply is on its right-click. Nothing is used without the
 * power to use it: without `canAnswer` the person sees the question and the lock line.
 */
export function ApprovalCard({
  question,
  preview,
  picture,
  answer,
  onAnswer,
  onReopen,
  words,
  canAnswer = true,
  lockHint = 'Only those who can change it can use it',
  busy,
  menu,
  held,
  className,
  style,
}: ApprovalCardProps) {
  const w = approvalWords(words);
  if (answer) {
    const o = approvalOutcome(answer, words);
    return (
      <View
        className={cn('flex-row items-center gap-2', className)}
        style={style}
        accessibilityRole="summary"
        accessibilityLabel={`${question} ${o.line}`}
        {...({ dataSet: { approval: answer } } as object)}
      >
        <View
          className={cn('items-center justify-center rounded-full', o.used ? 'bg-success/20' : 'bg-overlay/10')}
          style={{ width: 18, height: 18 }}
        >
          <Icon name={o.used ? 'check-solid' : 'x-solid'} size={11} tone={o.used ? 'success' : 'muted'} />
        </View>
        <Text variant="caption" tone="muted">
          {o.line}
        </Text>
        {onReopen ? (
          <Text
            variant="caption"
            weight="semibold"
            tone="subtle"
            className="underline"
            accessibilityRole="button"
            onPress={onReopen}
          >
            {o.again}
          </Text>
        ) : null}
      </View>
    );
  }
  return (
    <ContextMenu
      items={menu ?? []}
      held={held}
      radius={14}
      accessibilityLabel={question}
      className={cn(
        'w-full max-w-[440px] flex-row items-center gap-3 rounded-[14px] border border-overlay/[0.16] bg-pane p-2.5',
        className,
      )}
      style={[{ boxShadow: '0px 8px 22px -12px rgba(0,0,0,0.6)' } as ViewStyle, style]}
    >
      {picture || preview ? (
        <View
          className="items-center justify-center overflow-hidden rounded-[10px] bg-inset"
          style={{ width: 48, height: 48 }}
        >
          {picture ?? <Image source={{ uri: preview }} style={{ width: 48, height: 48 }} resizeMode="contain" />}
        </View>
      ) : null}
      <Text variant="body-sm" weight="semibold" className="min-w-0 flex-1">
        {question}
      </Text>
      {canAnswer ? (
        <View className="flex-row gap-1.5">
          <Button
            size="sm"
            variant="primary"
            icon="check-circle-solid"
            label={w.use}
            loading={busy}
            disabled={busy}
            onPress={() => onAnswer?.('use')}
          />
          <Button
            size="sm"
            variant="secondary"
            label={w.notYet}
            disabled={busy}
            onPress={() => onAnswer?.('not_yet')}
          />
        </View>
      ) : (
        <View className="flex-row items-center gap-1.5" style={{ maxWidth: 150 }}>
          <Icon name="info-circle" size={13} tone="subtle" />
          <Text variant="micro" tone="subtle">
            {lockHint}
          </Text>
        </View>
      )}
    </ContextMenu>
  );
}
