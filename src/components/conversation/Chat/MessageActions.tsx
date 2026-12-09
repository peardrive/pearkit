import React, { useState } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { copyToClipboard } from '@/utils/clipboard';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { EmojiReactions } from '@/components/conversation/EmojiReactions/EmojiReactions';
import type { Reaction } from '@/components/conversation/EmojiReactions/reactionsLogic';

export interface MessageActionsProps {
  /** The reactions given: `{ c, n, me }`. */
  reactions?: readonly Reaction[] | null;
  /** Give an emoji, or take mine back. Without it, no reactions and no emoji button. */
  onReact?: (c: string) => void;
  /** The person's recent emoji, for the reaction pill. */
  recent?: readonly string[];
  /** Reply: what it is under becomes what the next message is about. */
  onReply?: () => void;
  /** What Copy copies (a message's words, a made thing's name or text), or a function that copies it itself. */
  copy?: string | (() => void);
  /** Told after Copy, with whether it worked. */
  onCopied?: (ok: boolean) => void;
  size?: 'sm' | 'md';
  align?: 'left' | 'right';
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Under every message, and nothing else: the reactions already given, one emoji button, Reply and Copy. All of it
 * is icons; the only emoji are the reactions themselves.
 */
export function MessageActions({
  reactions,
  onReact,
  recent,
  onReply,
  copy,
  onCopied,
  size = 'sm',
  align = 'left',
  className,
  style,
}: MessageActionsProps) {
  const [copied, setCopied] = useState(false);
  const doCopy =
    copy == null
      ? undefined
      : async () => {
          if (typeof copy === 'function') {
            copy();
            onCopied?.(true);
            return;
          }
          const ok = await copyToClipboard(copy);
          onCopied?.(ok);
          if (ok) {
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }
        };
  const button = size === 'sm' ? 'xs' : 'sm';
  return (
    <View
      className={cn('flex-row flex-wrap items-center gap-[3px]', align === 'right' && 'justify-end', className)}
      style={style}
    >
      {onReact ? <EmojiReactions reactions={reactions} onToggle={onReact} recent={recent} size={size} /> : null}
      {onReact && (onReply || doCopy) ? <View className="mx-[3px] h-3.5 w-px bg-overlay/[0.16]" /> : null}
      {onReply ? (
        <IconButton icon="reply-solid" size={button} accessibilityLabel="Reply" tooltip="Reply" onPress={onReply} />
      ) : null}
      {doCopy ? (
        <IconButton
          icon={copied ? 'check-solid' : 'copy-solid'}
          size={button}
          tone={copied ? 'success' : undefined}
          accessibilityLabel={copied ? 'Copied' : 'Copy'}
          tooltip={copied ? 'Copied' : 'Copy'}
          onPress={() => void doCopy()}
        />
      ) : null}
    </View>
  );
}
