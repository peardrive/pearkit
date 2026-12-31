import React, { type ReactNode } from 'react';
import { Image, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon } from '@/icons/Icon';
import type { IconName } from '@/icons/registry';
import type { MenuItem } from '@/components/buttons/Menu/Menu';
import { ContextMenu } from '@/components/buttons/ContextMenu/ContextMenu';
import { Text } from '@/components/foundations/Text/Text';
import { MessageActions, type MessageActionsProps } from './MessageActions';
import type { ChatMade } from './madeLogic';

const KIND_ICON: Record<string, IconName> = {
  icon: 'star-solid',
  file: 'document-solid',
  clip: 'play-solid',
  video: 'video-solid',
  image: 'image-solid',
};

export interface MadeTileProps extends Omit<MessageActionsProps, 'reactions' | 'className' | 'style'> {
  made: ChatMade;
  /** Its right-click menu (`referenceItems`: Reply, Use this where the app has a place, Copy). */
  menu?: MenuItem[] | (() => MenuItem[]);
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
 * A thing an agent made, as a message: its picture and its name, and under it what any message has (reactions,
 * one emoji button, Reply, Copy). No Use button: Use is on its right-click, where the app has a place. Once used it
 * shows a check.
 */
export function MadeTile({
  made,
  menu,
  held,
  onDoublePress,
  width = 168,
  pictureHeight = 80,
  picture,
  className,
  style,
  ...actions
}: MadeTileProps) {
  const hasActions = !!(actions.onReact || actions.onReply || actions.copy != null);
  return (
    <View className={cn('gap-1', className)} style={[{ width }, style]}>
      <ContextMenu
        items={menu ?? []}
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
      {hasActions ? <MessageActions reactions={made.reactions} {...actions} /> : null}
    </View>
  );
}
