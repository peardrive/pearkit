import React, { useEffect, useState } from 'react';
import { Image, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon } from '@/icons/Icon';
import type { MenuItem } from '@/components/buttons/Menu/Menu';
import { ContextMenu } from '@/components/buttons/ContextMenu/ContextMenu';
import { Text } from '@/components/foundations/Text/Text';
import { madeAgo, newestFirst, type ChatMade } from './madeLogic';

export interface FilesGridProps {
  /** Everything made in the conversation. Shown newest first. */
  made: readonly ChatMade[];
  /** Each one's right-click menu (`referenceItems`: Send to chat, Show in place, Use this where there is a place). */
  menuFor?: (made: ChatMade) => MenuItem[];
  /** Those waiting above the field as references: their outline stays on. */
  held?: (made: ChatMade) => boolean;
  /** A double click: go to where it lives. */
  onDoublePress?: (made: ChatMade) => void;
  /** Said while nothing has been made. */
  emptyText?: string;
  /** Narrowest cell. Default 96. */
  minCell?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The Files tab beside Chat: a grid of everything made in the conversation, newest first, each its picture, its
 * name and how long ago. No buttons: everything is on the right-click. Put it in `FolderTabs` (Chat | Files).
 */
export function FilesGrid({
  made,
  menuFor,
  held,
  onDoublePress,
  emptyText = 'Nothing made yet.',
  minCell = 96,
  className,
  style,
}: FilesGridProps) {
  const [width, setWidth] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);
  const gap = 10;
  const cols = Math.max(1, Math.floor((width + gap) / (minCell + gap)));
  const cell = width ? (width - gap * (cols - 1)) / cols : minCell;
  const list = newestFirst(made);
  return (
    <ScrollView
      className={cn('flex-1', className)}
      style={style}
      contentContainerStyle={{ padding: 12 }}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width - 24)}
    >
      {list.length ? (
        <View className="flex-row flex-wrap" style={{ gap }} accessibilityRole="list">
          {list.map((m) => (
            <ContextMenu
              key={m.id}
              items={menuFor ? () => menuFor(m) : []}
              held={held?.(m)}
              onDoublePress={onDoublePress ? () => onDoublePress(m) : undefined}
              accessibilityLabel={`${m.label}${m.at ? `, ${madeAgo(m.at, now)}` : ''}`}
              className="gap-[5px] p-1.5"
              style={{ width: cell }}
            >
              <View
                className={cn(
                  'items-center justify-center overflow-hidden rounded-[10px] bg-inset',
                  m.used && 'border border-success/60',
                )}
                style={{ height: 74 }}
              >
                {m.preview ? (
                  <Image source={{ uri: m.preview }} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
                ) : (
                  <Icon name="files-solid" size={26} tone="muted" />
                )}
              </View>
              <Text variant="micro" tone="muted" numberOfLines={1}>
                {m.label}
              </Text>
              {m.at ? (
                <Text variant="micro" tone="subtle" style={{ fontSize: 10 }}>
                  {madeAgo(m.at, now)}
                </Text>
              ) : null}
            </ContextMenu>
          ))}
        </View>
      ) : (
        <Text variant="caption" tone="muted">
          {emptyText}
        </Text>
      )}
    </ScrollView>
  );
}
