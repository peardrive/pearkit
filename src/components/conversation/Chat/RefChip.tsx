import React from 'react';
import { Image, Platform, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon } from '@/icons/Icon';
import type { IconName } from '@/icons/registry';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { Text } from '@/components/foundations/Text/Text';
import { ContextMenu, referenceItems } from '@/components/buttons/ContextMenu/ContextMenu';
import type { ChatRef } from './refsLogic';

const KIND_ICON: Record<string, IconName> = {
  icon: 'star-solid',
  component: 'grid-solid',
  file: 'document-solid',
  folder: 'folder-solid',
  clip: 'play-solid',
  video: 'video-solid',
  image: 'image-solid',
  photo: 'image-solid',
  words: 'reply-solid',
};

export interface RefChipProps {
  reference: ChatRef;
  /** A double click (a double tap), or Show in place from its right-click menu: go back to the thing, lit up. */
  onOpen?: (ref: ChatRef) => void;
  /** The × while it waits above the field: the message is no longer about it. */
  onRemove?: (ref: ChatRef) => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * A thing a message is about: its small picture, its name and a quiet line, edged like a reply's quote. A double
 * click goes back to the thing (the app's `open`), as does Show in place on its right-click; while it waits above
 * the field, the × takes it out.
 */
export function RefChip({ reference: r, onOpen, onRemove, className, style }: RefChipProps) {
  const web = Platform.OS === 'web';
  const open = onOpen ? () => onOpen(r) : undefined;
  return (
    <ContextMenu
      radius={10}
      items={referenceItems({
        onShow: open,
        extra: onRemove ? [{ key: 'remove', label: 'Take out', icon: 'close', onSelect: () => onRemove(r) }] : [],
      })}
      onDoublePress={open}
      accessibilityLabel={`${r.label}${r.detail ? `, ${r.detail}` : ''}${open ? (web ? ', double-click to show it' : ', double-tap to show it') : ''}`}
      className={cn('flex-row items-center gap-1 rounded-r-[10px] border-l-2 border-primary bg-primary/10', className)}
      style={[{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }, style]}
    >
      <View className={cn('min-w-0 flex-1 flex-row items-center gap-2 py-[5px] pl-2', web && open && 'cursor-pointer')}>
        <View
          className="items-center justify-center overflow-hidden rounded-[6px] bg-pane"
          style={{ width: 26, height: 26 }}
        >
          {r.preview ? (
            <Image source={{ uri: r.preview }} style={{ width: 26, height: 26 }} resizeMode="cover" />
          ) : (
            <Icon name={KIND_ICON[r.kind] ?? 'link-solid'} size={14} tone="muted" />
          )}
        </View>
        <View className="min-w-0 flex-1">
          <Text variant="caption" weight="bold" numberOfLines={1}>
            {r.label}
          </Text>
          {r.detail ? (
            <Text variant="micro" tone="subtle" numberOfLines={1}>
              {r.detail}
            </Text>
          ) : null}
        </View>
      </View>
      {onRemove ? (
        <IconButton icon="close" size="xs" accessibilityLabel={`Take out ${r.label}`} onPress={() => onRemove(r)} />
      ) : (
        <View style={{ width: 6 }} />
      )}
    </ContextMenu>
  );
}

export interface RefChipsProps {
  refs: readonly ChatRef[] | null | undefined;
  onOpen?: (ref: ChatRef) => void;
  onRemove?: (ref: ChatRef) => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/** The references of one message, one under the other. Nothing when there are none. */
export function RefChips({ refs, onOpen, onRemove, className, style }: RefChipsProps) {
  if (!refs?.length) return null;
  return (
    <View className={cn('gap-[5px]', className)} style={style} accessibilityLabel="About">
      {refs.map((r) => (
        <RefChip key={r.subject} reference={r} onOpen={onOpen} onRemove={onRemove} />
      ))}
    </View>
  );
}
