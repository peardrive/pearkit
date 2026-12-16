import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { cn } from '@/utils/cn';
import type { IconSource } from '@/icons/Icon';
import { AddFanIcon } from '@/icons/AddFanIcon';
import { IconButton, type IconButtonSize } from '@/components/buttons/IconButton/IconButton';
import { Text } from '@/components/foundations/Text/Text';
import { AddLayer, AddTile, useAnchor, useReducedMotion } from './AddShared';
import { popoverPlace, type AddItem } from './addMenuLogic';

export interface AddMenuProps {
  /** What can be added: `standardAddItems({...})`, then any sources connected from a space (`kind: 'space'`). */
  items: AddItem[];
  /** The button's icon. Default: the fan with a plus (`AddFanIcon`). */
  icon?: IconSource;
  size?: IconButtonSize;
  accessibilityLabel?: string;
  disabled?: boolean;
  /** The menu's width. Default 256. */
  width?: number;
  /** Told when the menu opens and closes. */
  onOpenChange?: (open: boolean) => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

const ROW = 46;
const PAD = 6;
const SEP = 9;

/**
 * The chat's add menu, the familiar version: a small menu over the button, one row per thing, each with its icon,
 * its name and a short line that explains it ("the room for the text to actually explain things"). A letter picks
 * a row while it is open; Escape closes it. Sources connected from a space sit under a line.
 *
 * Its sibling is `AddStack`, the cards that fan out of the button. Both exist: an agent asked for "the add menu"
 * without being told which asks which one.
 */
export function AddMenu({
  items,
  icon = <AddFanIcon size={17} />,
  size = 'sm',
  accessibilityLabel = 'Add to the message',
  disabled,
  width = 256,
  onOpenChange,
  className,
  style,
}: AddMenuProps) {
  const [open, setOpen] = useState(false);
  const { ref, anchor, measure } = useAnchor();
  const screen = useWindowDimensions();
  const reduced = useReducedMotion();
  const show = useRef(new Animated.Value(0)).current;
  const setOpenTold = useCallback(
    (v: boolean) => {
      setOpen(v);
      onOpenChange?.(v);
    },
    [onOpenChange],
  );
  const close = useCallback(() => setOpenTold(false), [setOpenTold]);
  const pick = useCallback(
    (it: AddItem) => {
      setOpenTold(false);
      it.onSelect();
    },
    [setOpenTold],
  );
  useEffect(() => {
    if (!open) return;
    show.setValue(reduced ? 1 : 0);
    if (!reduced)
      Animated.timing(show, {
        toValue: 1,
        duration: 160,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: Platform.OS !== 'web',
      }).start();
  }, [open, reduced, show]);

  const main = items.filter((i) => i.kind !== 'space');
  const sources = items.filter((i) => i.kind === 'space');
  const rows = main.length + sources.length;
  const height = rows * ROW + PAD * 2 + 2 + (main.length && sources.length ? SEP : 0);
  const place = anchor ? popoverPlace(anchor, { width, height }, screen) : null;

  const row = (it: AddItem) => (
    <Pressable
      key={it.key}
      accessibilityRole="menuitem"
      accessibilityLabel={it.title ?? it.label}
      accessibilityHint={it.description}
      accessibilityState={{ disabled: !!it.disabled }}
      disabled={it.disabled}
      onPress={() => pick(it)}
      className={cn(
        'flex-row items-center gap-2.5 rounded-[9px] px-2 hover:bg-overlay/[0.06] active:bg-overlay/[0.10]',
        Platform.OS === 'web' && !it.disabled && 'cursor-pointer',
        it.disabled && 'opacity-40',
      )}
      style={{ height: ROW }}
    >
      <AddTile item={it} />
      <View className="min-w-0 flex-1">
        <Text variant="body-sm" weight="semibold" numberOfLines={1}>
          {it.title ?? it.label}
        </Text>
        {it.description ? (
          <Text variant="micro" tone="subtle" numberOfLines={1}>
            {it.description}
          </Text>
        ) : null}
      </View>
      {it.shortcut ? (
        <Text variant="micro" tone="subtle" style={{ fontFamily: 'JetBrains Mono, ui-monospace, monospace' }}>
          {it.shortcut.toUpperCase()}
        </Text>
      ) : null}
    </Pressable>
  );

  return (
    <View ref={ref} collapsable={false} className={className} style={style}>
      <IconButton
        icon={icon}
        size={size}
        variant="ghost"
        active={open}
        disabled={disabled}
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ expanded: open, disabled: !!disabled }}
        onPress={async () => {
          if (open) return close();
          await measure();
          setOpenTold(true);
        }}
      />
      <AddLayer open={open && !!place} onClose={close} items={items} pick={pick}>
        {place ? (
          <Animated.View
            accessibilityRole="menu"
            // An Animated.View takes no theme classes on web: it only moves; the View inside it is the panel.
            className="absolute"
            style={
              {
                left: place.left,
                top: place.top,
                width,
                borderRadius: 14,
                boxShadow: '0px 18px 40px rgba(0,0,0,0.45)',
                transformOrigin: place.above ? '100% 100%' : '100% 0%',
                opacity: show,
                transform: [
                  { scale: show.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
                  { translateY: show.interpolate({ inputRange: [0, 1], outputRange: [place.above ? 6 : -6, 0] }) },
                ],
              } as unknown as ViewStyle
            }
          >
            <View className="rounded-[14px] border border-overlay/10 bg-pane" style={{ padding: PAD }}>
              {main.map(row)}
              {main.length && sources.length ? <View className="mx-1.5 my-1 h-px bg-overlay/[0.08]" /> : null}
              {sources.map(row)}
            </View>
          </Animated.View>
        ) : null}
      </AddLayer>
    </View>
  );
}
