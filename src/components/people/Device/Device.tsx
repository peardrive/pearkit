/**
 * One of your devices, drawn the same way wherever a device is chosen or shown.
 *
 * - DeviceMark: the device's solid icon on a raised pad, with the peer list's own StatusDot over its bottom-right
 *   corner: green and glowing when online, grey when not. This device is ringed in the foreground colour instead
 *   of wearing a dot, so it never reads as "a peer who is online". An offline device is dimmed.
 * - DeviceTile: a square button: the mark and the name under it, two lines at most, then cut. Every tile is the
 *   same square whatever its name; there is no line for the state, the dot says it.
 * - DeviceCarousel: one wide card with an arrow to either side and dots under, to flip through a few devices and
 *   land on one (a project's home base).
 */
import React from 'react';
import { Platform, Pressable, View } from 'react-native';
import { StatusDot } from '@/components/feedback/Status/StatusDot';
import { Text } from '@/components/foundations/Text/Text';
import { Icon } from '@/icons/Icon';
import { embossPad } from '@/theme/emboss';
import { useTheme } from '@/theme/ThemeProvider';
import { cn } from '@/utils/cn';
import { DEVICE_ICONS, type DeviceChoice, type DeviceKind } from './deviceKind';

export interface DeviceMarkProps {
  kind: DeviceKind;
  /** null: no dot (a device whose state is not known). */
  online: boolean | null;
  /** This device: ringed, no dot. */
  here?: boolean;
  /** The side of the pad. Default 44. */
  size?: number;
}

export function DeviceMark({ kind, online, here, size = 44 }: DeviceMarkProps) {
  const theme = useTheme();
  const web = Platform.OS === 'web';
  const dot = Math.max(8, Math.round(size * 0.22));
  return (
    <View style={{ width: size, height: size }}>
      <View
        className={cn('items-center justify-center rounded-xl', here && 'border-2 border-foreground/80')}
        style={[{ width: size, height: size, opacity: online === false && !here ? 0.5 : 1 }, embossPad(theme, {}, web)]}
      >
        <Icon name={DEVICE_ICONS[kind]} size={Math.round(size * 0.52)} tone="icon-strong" emboss />
      </View>
      {!here && online !== null ? (
        <View
          className="absolute items-center justify-center rounded-full bg-pane"
          style={{ right: -3, bottom: -3, width: dot + 5, height: dot + 5 }}
        >
          <StatusDot
            tone={online ? 'success' : 'neutral'}
            size={dot}
            glow={online}
            accessibilityLabel={online ? 'online' : 'offline'}
          />
        </View>
      ) : null}
    </View>
  );
}

export interface DeviceTileProps {
  name: string;
  kind: DeviceKind;
  online: boolean | null;
  here?: boolean;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  /** The side of the square. Default 76. */
  size?: number;
  testID?: string;
}

export function DeviceTile({
  name,
  kind,
  online,
  here,
  selected,
  disabled,
  onPress,
  size = 76,
  testID,
}: DeviceTileProps) {
  const web = Platform.OS === 'web';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}${here ? ', this device' : online === false ? ', offline' : ''}`}
      accessibilityState={{ selected: !!selected, disabled: !!disabled }}
      onPress={disabled ? undefined : onPress}
      testID={testID}
      className={cn(
        'items-center justify-center rounded-xl border-2 px-1',
        selected ? 'border-primary' : 'border-transparent',
        web && !disabled && 'cursor-pointer',
        disabled && 'opacity-40',
      )}
      style={{ width: size, height: size, gap: 4 }}
    >
      <DeviceMark kind={kind} online={online} here={here} size={Math.round(size * 0.46)} />
      <Text
        variant="micro"
        weight={selected ? 'bold' : 'medium'}
        tone={selected ? 'foreground' : 'muted'}
        numberOfLines={2}
        className="text-center"
        style={{ lineHeight: 12 }}
      >
        {name}
      </Text>
    </Pressable>
  );
}

export interface DeviceCarouselProps {
  items: DeviceChoice[];
  value: string;
  onChange: (key: string) => void;
  testID?: string;
}

export function DeviceCarousel({ items, value, onChange, testID }: DeviceCarouselProps) {
  const theme = useTheme();
  const web = Platform.OS === 'web';
  const i = Math.max(
    0,
    items.findIndex((d) => d.key === value),
  );
  const d = items[i];
  if (!d) return null;
  const go = (step: number) => onChange(items[(i + step + items.length) % items.length]!.key);
  const arrow = (step: number) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={step < 0 ? 'Previous device' : 'Next device'}
      onPress={() => go(step)}
      disabled={items.length < 2}
      className={cn(
        'items-center justify-center rounded-xl',
        web && 'cursor-pointer',
        items.length < 2 && 'opacity-30',
      )}
      style={[{ width: 32, height: 52 }, embossPad(theme, {}, web)]}
    >
      <Icon name={step < 0 ? 'chevron-left' : 'chevron-right'} size={16} tone="icon-strong" />
    </Pressable>
  );
  return (
    <View className="gap-1.5" testID={testID}>
      <View className="flex-row items-center" style={{ gap: 6 }}>
        {arrow(-1)}
        <View
          className="min-w-0 flex-1 flex-row items-center rounded-xl border-2 border-primary px-3"
          style={[{ minHeight: 64, gap: 12 }, embossPad(theme, { active: true }, web)]}
        >
          <DeviceMark kind={d.kind} online={d.online} here={d.here} size={40} />
          <View className="min-w-0 flex-1">
            <Text variant="body" weight="bold" numberOfLines={1}>
              {d.name}
            </Text>
            {d.here || d.online === false ? (
              <Text variant="micro" tone="subtle" numberOfLines={1}>
                {d.here ? 'This device' : 'Offline'}
              </Text>
            ) : null}
          </View>
        </View>
        {arrow(1)}
      </View>
      {items.length > 1 ? (
        <View className="flex-row justify-center" style={{ gap: 5 }}>
          {items.map((x) => (
            <View
              key={x.key}
              className={cn('rounded-full', x.key === d.key ? 'bg-primary' : 'bg-overlay/20')}
              style={{ width: 5, height: 5 }}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}
