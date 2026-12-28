import React from 'react';
import { Platform, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Icon, type IconSource } from '@/icons/Icon';
import type { StatusTone } from '@/theme/tones';
import { Button } from '@/components/buttons/Button/Button';
import { IconButton } from '@/components/buttons/IconButton/IconButton';
import { Card } from '@/components/frame/Card/Card';
import { Spacer } from '@/components/frame/Spacer/Spacer';
import { StatusDot } from '@/components/feedback/Status/StatusDot';
import { Text } from '@/components/foundations/Text/Text';
import { Tooltip } from '@/components/feedback/Tooltip/Tooltip';
import { TransferRate } from '@/components/files/Transfer/TransferRate';

export type NetworkState = 'connected' | 'connecting' | 'offline';

export const networkStateMeta: Record<NetworkState, { label: string; tone: StatusTone }> = {
  connected: { label: 'Connected', tone: 'success' },
  connecting: { label: 'Connecting…', tone: 'warning' },
  offline: { label: 'Offline', tone: 'neutral' },
};

/** The card's footer action. */
export interface NetworkStatusCardAction {
  label: string;
  icon?: IconSource;
  onPress?: () => void;
  /** Working: presses are ignored and the button is marked busy. */
  busy?: boolean;
  /** 0–1 progress, drawn as a fill inside the button (e.g. "Pausing 2 of 5…"). */
  progress?: number;
  disabled?: boolean;
}

/** The DHT endpoint used for peer discovery. */
export interface NetworkDhtEndpoint {
  /** Primary hostname, shown in full (truncated only when it does not fit). */
  hostname: string;
  /** Extra fallback endpoints; shown only as a compact "+N" marker. */
  fallbackCount?: number;
  /** Copy the current hostname. */
  onCopy?: () => void;
  /** Open the DHT settings. */
  onSettings?: () => void;
}

export interface NetworkStatusCardProps {
  state?: NetworkState;
  /** Override the state label. */
  label?: string;
  peers?: number;
  /** Bytes/s or preformatted strings. Hidden when undefined. */
  upload?: number | string;
  download?: number | string;
  /** Optional DHT endpoint for peer discovery. Hidden when undefined. */
  dht?: NetworkDhtEndpoint | null;
  /** Footer action. Pass `null` to hide. Default: "Pause all transfers". */
  action?: NetworkStatusCardAction | null;
  /** Shorthand: show Pause / Resume all and call back with the next state. */
  paused?: boolean;
  onPausedChange?: (paused: boolean) => void;
  /** Show the connection status dot and label. Defaults to true. */
  showConnection?: boolean;
  /** Show the peer count when `peers` is set. Defaults to true. */
  showPeers?: boolean;
  /** Show the upload and download rates when set. Defaults to true. */
  showRates?: boolean;
  /** Show the footer action button. Defaults to true. */
  showAction?: boolean;
  /** Icon-rail mode: just the status dot with a tooltip. */
  compact?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/** P2P network summary pinned to the bottom of the sidebar. */
export function NetworkStatusCard({
  state = 'connected',
  label,
  peers,
  upload,
  download,
  dht,
  action,
  paused,
  onPausedChange,
  showConnection = true,
  showPeers = true,
  showRates = true,
  showAction = true,
  compact,
  className,
  style,
}: NetworkStatusCardProps) {
  const meta = networkStateMeta[state];
  const dotTone: StatusTone = state === 'offline' ? 'danger' : meta.tone;
  const text = label ?? meta.label;
  const resolvedAction: NetworkStatusCardAction | null =
    action !== undefined
      ? action
      : onPausedChange || paused !== undefined
        ? {
            label: paused ? 'Resume all transfers' : 'Pause all transfers',
            icon: (paused ? 'play' : 'pause') as IconSource,
            onPress: () => onPausedChange?.(!paused),
          }
        : { label: 'Pause all transfers', icon: 'pause' as IconSource };
  const hasPeers = showPeers && peers != null;
  const hasTopRow = showConnection || hasPeers;

  if (compact) {
    if (!showConnection) return null;
    return (
      <Tooltip label={text} shortcut={peers != null ? `${peers} peers` : undefined} placement="right" offset={10}>
        <View
          className={cn(
            'h-[34px] w-[34px] items-center justify-center rounded-lg border border-overlay/[0.07] bg-overlay/[0.04]',
            className,
          )}
          style={style}
        >
          <StatusDot tone={dotTone} glow={state === 'connected'} pulse={state === 'connecting'} />
        </View>
      </Tooltip>
    );
  }

  return (
    <Card
      size="sm"
      className={className}
      style={style}
      accessibilityLabel={`Network: ${text}${peers != null ? `, ${peers} peers` : ''}`}
    >
      {hasTopRow ? (
        <View className="w-full flex-row items-center gap-2">
          {showConnection ? (
            <>
              <StatusDot tone={dotTone} glow={state === 'connected'} pulse={state === 'connecting'} />
              <Text variant="body" weight="semibold" numberOfLines={1}>
                {text}
              </Text>
              <Spacer />
            </>
          ) : null}
          {hasPeers ? (
            <>
              <Icon name="people" size={14} tone="icon" />
              <Text variant="label" tone="muted" numberOfLines={1}>
                {peers} {peers === 1 ? 'peer' : 'peers'}
              </Text>
            </>
          ) : null}
        </View>
      ) : null}
      {showRates && (upload != null || download != null) ? (
        <View className="w-full flex-row items-center gap-2.5">
          {upload != null ? <TransferRate direction="up" value={upload} className="flex-1" /> : null}
          {download != null ? <TransferRate direction="down" value={download} className="flex-1" /> : null}
        </View>
      ) : null}
      {dht ? (
        <View
          accessibilityLabel={`DHT endpoint ${dht.hostname}${dht.fallbackCount ? `, ${dht.fallbackCount} more configured` : ''}`}
          className="mt-1.5 w-full gap-1 rounded-field border border-overlay/[0.06] bg-overlay/[0.03] px-2.5 py-2"
        >
          <View className="flex-row items-center gap-1.5">
            <Icon name="globe" size={13} tone="icon" />
            <Text variant="overline" tone="muted" className="flex-1" numberOfLines={1}>
              DHT endpoint
            </Text>
            {dht.fallbackCount && dht.fallbackCount > 0 ? (
              <Text variant="micro" tone="muted" numberOfLines={1}>
                +{dht.fallbackCount}
              </Text>
            ) : null}
          </View>
          <View className="flex-row items-center gap-1">
            <Text variant="label" weight="medium" numberOfLines={1} className="min-w-0 flex-1">
              {dht.hostname}
            </Text>
            {dht.onCopy ? (
              <IconButton icon="copy" size="xs" variant="ghost" tooltip="Copy DHT endpoint" onPress={dht.onCopy} />
            ) : null}
            {dht.onSettings ? (
              <IconButton
                icon="setting-2-bold"
                size="xs"
                variant="ghost"
                tooltip="DHT settings"
                onPress={dht.onSettings}
              />
            ) : null}
          </View>
        </View>
      ) : null}
      {showAction && resolvedAction ? (
        <Button
          variant="subtle"
          size="sm"
          fullWidth
          label={resolvedAction.label}
          icon={resolvedAction.icon}
          // Busy keeps full strength so the fill reads; presses are ignored until it is done.
          onPress={resolvedAction.busy ? undefined : resolvedAction.onPress}
          progress={resolvedAction.progress}
          progressTone="warning"
          disabled={resolvedAction.disabled || state === 'offline'}
          aria-busy={!!resolvedAction.busy}
          className={resolvedAction.busy && Platform.OS === 'web' ? 'cursor-progress' : undefined}
        />
      ) : null}
    </Card>
  );
}
