import React, { useEffect, useState } from 'react';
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
  /**
   * Delete: a trash can after Copy. The app decides who may (as a rule, only the author, and the owner of a room)
   * and passes this only then. It does what deleting means (removes the message, or marks it `redacted`).
   */
  onDelete?: () => void;
  /**
   * Ask before deleting: the first press turns the trash can red ("Press again to delete"), a second press within
   * three seconds deletes. Default true; false only where the app asks in its own way.
   */
  confirmDelete?: boolean;
  size?: 'sm' | 'md';
  align?: 'left' | 'right';
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/** How long a first press on Delete waits for the second. */
export const DELETE_ARMED_MS = 3000;

/**
 * Under every message, and nothing else, in this order: the reactions already given, one emoji button, a thin line,
 * Reply, Copy, and Delete where the app allows it. All of it is icons; the only emoji are the reactions themselves.
 * How the set is applied, and the ways it was got wrong: `USING.md` in this folder.
 */
export function MessageActions({
  reactions,
  onReact,
  recent,
  onReply,
  copy,
  onCopied,
  onDelete,
  confirmDelete = true,
  size = 'sm',
  align = 'left',
  className,
  style,
}: MessageActionsProps) {
  const [copied, setCopied] = useState(false);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), DELETE_ARMED_MS);
    return () => clearTimeout(t);
  }, [armed]);
  const doDelete = onDelete
    ? () => {
        if (confirmDelete && !armed) return setArmed(true);
        setArmed(false);
        onDelete();
      }
    : undefined;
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
      {onReact && (onReply || doCopy || doDelete) ? <View className="mx-[3px] h-3.5 w-px bg-overlay/[0.16]" /> : null}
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
      {doDelete ? (
        <IconButton
          icon="trash-solid"
          size={button}
          tone={armed ? 'danger' : undefined}
          accessibilityLabel={armed ? 'Press again to delete' : 'Delete'}
          tooltip={armed ? 'Press again to delete' : 'Delete'}
          onPress={doDelete}
        />
      ) : null}
    </View>
  );
}
