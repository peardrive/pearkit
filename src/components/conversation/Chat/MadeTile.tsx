import React, { useState, type ReactNode } from 'react';
import { Image, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon } from '@/icons/Icon';
import type { IconName } from '@/icons/registry';
import type { MenuItem } from '@/components/buttons/Menu/Menu';
import { Button } from '@/components/buttons/Button/Button';
import { ContextMenu, referenceItems } from '@/components/buttons/ContextMenu/ContextMenu';
import { EmojiReactions } from '@/components/conversation/EmojiReactions/EmojiReactions';
import type { ReactionSize } from '@/components/conversation/EmojiReactions/ReactionRow';
import { Dialog } from '@/components/feedback/Dialog/Dialog';
import { Text } from '@/components/foundations/Text/Text';
import { copyToClipboard } from '@/utils/clipboard';
import type { ChatMade } from './madeLogic';

const KIND_ICON: Record<string, IconName> = {
  icon: 'star-solid',
  file: 'document-solid',
  clip: 'play-solid',
  video: 'video-solid',
  image: 'image-solid',
};

export interface MadeTileProps {
  made: ChatMade;
  /**
   * Its right-click menu (a long press on a phone), used as given (`referenceItems`: Reply, Use this where the app has
   * a place, Copy). Left out: the menu is made from `onReply`, `copy` and `onDelete`.
   */
  menu?: MenuItem[] | (() => MenuItem[]);
  /** Give an emoji, or take mine back (the heart is '+'). Without it, no reactions and no add button under the tile. */
  onReact?: (c: string) => void;
  /** The person's recent emoji, first on the emoji pill. */
  recent?: readonly string[];
  /** Reply, a line of its menu: the made thing becomes what the next message is about. */
  onReply?: () => void;
  /** Copy, a line of its menu: what it copies (the made thing's name or text), or a function that copies it itself. */
  copy?: string | (() => void);
  /** Told after Copy, with whether it worked. */
  onCopied?: (ok: boolean) => void;
  /** Delete, the last line of its menu, where the app allows it. A window asks first. */
  onDelete?: () => void;
  /** The size of the reactions under it: `lg` on a touch screen. Default `sm`. */
  size?: ReactionSize;
  /** Which side the reactions start from. Default `left`. */
  align?: 'left' | 'right';
  /** It waits above the field as a reference: its outline stays on. */
  held?: boolean;
  /** A double click: open it, or go to where it is used. */
  onDoublePress?: () => void;
  /** Width in px. Default 168. */
  width?: number;
  /** The picture's height. Default 80. */
  pictureHeight?: number;
  /** Drawn in the picture's place (a live drawing, a player) instead of `made.preview`. */
  picture?: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * A thing an agent made, as a message: its picture and its name, and under it the reactions it was given and the add
 * button (`EmojiReactions`), nothing else. Reply, Copy and Delete are lines of its right-click menu (a long press on
 * a phone); Delete asks first. No Use button: Use is on that menu too, where the app has a place. Once used it shows
 * a check.
 */
export function MadeTile({
  made,
  menu,
  held,
  onDoublePress,
  width = 168,
  pictureHeight = 80,
  picture,
  onReact,
  recent,
  onReply,
  copy,
  onCopied,
  onDelete,
  size = 'sm',
  align = 'left',
  className,
  style,
}: MadeTileProps) {
  // Delete was chosen on the menu: a window asks before anything goes
  const [asking, setAsking] = useState(false);
  const doCopy =
    copy == null
      ? undefined
      : () => {
          if (typeof copy === 'function') {
            copy();
            onCopied?.(true);
          } else void copyToClipboard(copy).then((ok) => onCopied?.(ok));
        };
  // the app's menu as given; without one, the menu any made thing has
  const own = (): MenuItem[] =>
    referenceItems({
      where: 'chat',
      onRefer: onReply,
      onCopy: doCopy,
      extra: onDelete
        ? [{ key: 'delete', label: 'Delete', icon: 'trash-solid', danger: true, onSelect: () => setAsking(true) }]
        : [],
    });
  return (
    <View className={cn('gap-1', className)} style={[{ width }, style]}>
      <ContextMenu
        items={menu ?? own}
        held={held}
        onDoublePress={onDoublePress}
        radius={14}
        accessibilityLabel={`${made.label}${made.used ? ', used' : ''}`}
        className={cn(
          'gap-1.5 rounded-[14px] border bg-inset p-2',
          made.used ? 'border-success/60' : 'border-overlay/[0.09]',
        )}
      >
        <View
          className="items-center justify-center overflow-hidden rounded-[10px] bg-pane"
          style={{ height: pictureHeight }}
        >
          {picture ??
            (made.preview ? (
              <Image source={{ uri: made.preview }} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
            ) : (
              <Icon name={KIND_ICON[made.kind] ?? 'files-solid'} size={30} tone="muted" />
            ))}
          {made.used ? (
            <View
              className="absolute right-1.5 top-1.5 items-center justify-center rounded-full bg-success"
              style={{ width: 18, height: 18 }}
            >
              <Icon name="check-solid" size={11} tone="background" />
            </View>
          ) : null}
        </View>
        <Text variant="caption" weight="semibold" numberOfLines={1}>
          {made.label}
        </Text>
        {made.detail ? (
          <Text variant="micro" tone="subtle" numberOfLines={1} style={{ marginTop: -4 }}>
            {made.detail}
          </Text>
        ) : null}
      </ContextMenu>
      {onReact ? (
        <EmojiReactions reactions={made.reactions} onToggle={onReact} recent={recent} size={size} align={align} />
      ) : null}
      {onDelete ? (
        <Dialog
          open={asking}
          onClose={() => setAsking(false)}
          icon="trash-solid"
          title={`Delete ${made.label}?`}
          destructive
          actions={
            <>
              <Button label="Keep" variant="ghost" onPress={() => setAsking(false)} />
              <Button
                label="Delete"
                variant="danger"
                icon="trash-solid"
                onPress={() => {
                  setAsking(false);
                  onDelete();
                }}
              />
            </>
          }
        />
      ) : null}
    </View>
  );
}
