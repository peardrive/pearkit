import React from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { StatusDot } from '@/components/feedback/Status/StatusDot';
import { Text } from '@/components/foundations/Text/Text';
import { HostMark } from '@/components/people/HostMark/HostMark';
import { orderSpread, spreadHeading, type Spread, type SpreadRow } from './spreadState';

/**
 * The devices that hold a file, the list `SpreadMark` opens: "On 4 other devices", then one line per device, the most
 * reliable place to get it first (`orderSpread`). Each line: the online dot, the name, the host's crown when that
 * device has announced itself as a host (gold online, grey offline), and at the right "Hosting" or how far it has got.
 * The one way every app says "other devices have this file, it is safe to switch this one off" (the owner, 2026-12-07:
 * "this should be our universal way of just showing, okay, other people on the network have this file").
 */
export interface SpreadListProps {
  spread: Spread | null | undefined;
  onPressDevice?: (row: SpreadRow) => void;
  /** Words for this device's own line. Default "this device". */
  meLabel?: string;
  style?: StyleProp<ViewStyle>;
}

export function spreadRowStatus(row: SpreadRow): string {
  return row.pct === null ? 'Hosting' : `Receiving, ${row.pct}%`;
}

export function SpreadList({ spread, onPressDevice, meLabel = 'this device', style }: SpreadListProps) {
  const rows = orderSpread(spread);
  return (
    <View style={[{ minWidth: 220 }, style]} accessibilityRole="list">
      <Text variant="caption" tone="muted" className="px-3 pt-2 pb-1">
        {spreadHeading(spread)}
      </Text>
      {rows.map((row) => {
        const line = (
          <View className="flex-row items-center gap-2 px-3 py-2">
            <StatusDot tone={row.online ? 'success' : 'neutral'} size={8} glow={row.online} />
            <Text variant="body-sm" truncate className="shrink">
              {row.name}
              {row.me ? <Text variant="body-sm" tone="muted">{` (${meLabel})`}</Text> : null}
            </Text>
            {row.host ? <HostMark state={row.online ? 'online' : 'offline'} size={14} /> : null}
            <View style={{ flex: 1, minWidth: 12 }} />
            <Text variant="caption" tone="muted" style={{ fontVariant: ['tabular-nums'] }}>
              {spreadRowStatus(row)}
            </Text>
          </View>
        );
        const label = `${row.name}${row.me ? `, ${meLabel}` : ''}, ${row.host ? 'announced host, ' : ''}${row.online ? 'online' : 'offline'}, ${spreadRowStatus(row)}`;
        return onPressDevice ? (
          <Pressable
            key={row.key8}
            onPress={() => onPressDevice(row)}
            accessibilityRole="button"
            accessibilityLabel={label}
          >
            {line}
          </Pressable>
        ) : (
          <View key={row.key8} accessible accessibilityLabel={label}>
            {line}
          </View>
        );
      })}
    </View>
  );
}
