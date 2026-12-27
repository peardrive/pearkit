import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import { vars } from 'nativewind';
import { AppModal as Modal } from '@/utils/AppModal';
import { useTheme } from '@/theme/ThemeProvider';
import { themeToCssVariables } from '@/theme/createTheme';
import { cn } from '@/utils/cn';
import { Icon, type IconSource } from '@/icons/Icon';
import type { StatusTone } from '@/theme/tones';
import { Button } from '@/components/buttons/Button/Button';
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

export interface NetworkStatusCardProps {
  state?: NetworkState;
  /** Override the state label. */
  label?: string;
  peers?: number;
  /** Bytes/s or preformatted strings. Hidden when undefined. */
  upload?: number | string;
  download?: number | string;
  /** Footer action. Pass `null` to hide. Default: "Pause all transfers". */
  action?: { label: string; icon?: IconSource; onPress?: () => void } | null;
  /** Shorthand: show Pause / Resume all and call back with the next state. */
  paused?: boolean;
  onPausedChange?: (paused: boolean) => void;
  /** Icon-rail mode: just the status dot with a tooltip. */
  compact?: boolean;
  /**
   * Extra details, e.g. totals or the servers in use. The open card unfolds them above the status row
   * from an arrow on that row; in `compact`, pressing the dot opens them in a popover beside it.
   */
  details?: React.ReactNode;
  /** Controlled: whether the open card shows `details`. */
  detailsOpen?: boolean;
  /** Uncontrolled initial state of `details`. Default false. */
  defaultDetailsOpen?: boolean;
  onDetailsOpenChange?: (open: boolean) => void;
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
  action,
  paused,
  onPausedChange,
  compact,
  details,
  detailsOpen,
  defaultDetailsOpen = false,
  onDetailsOpenChange,
  className,
  style,
}: NetworkStatusCardProps) {
  const meta = networkStateMeta[state];
  const text = label ?? meta.label;
  const [ownOpen, setOwnOpen] = useState(defaultDetailsOpen);
  const open = detailsOpen ?? ownOpen;
  const setOpen = (next: boolean) => {
    if (detailsOpen === undefined) setOwnOpen(next);
    onDetailsOpenChange?.(next);
  };
  const anchorRef = useRef<React.ComponentRef<typeof View>>(null);
  const [popover, setPopover] = useState<Anchor | null>(null);
  const resolvedAction =
    action !== undefined
      ? action
      : onPausedChange || paused !== undefined
        ? {
            label: paused ? 'Resume all transfers' : 'Pause all transfers',
            icon: (paused ? 'play' : 'pause') as IconSource,
            onPress: () => onPausedChange?.(!paused),
          }
        : { label: 'Pause all transfers', icon: 'pause' as IconSource };

  const dot = <StatusDot tone={meta.tone} glow={state === 'connected'} pulse={state === 'connecting'} />;

  if (compact) {
    const square = cn(
      'h-[34px] w-[34px] items-center justify-center rounded-lg border border-overlay/[0.07] bg-overlay/[0.04]',
      className,
    );
    return (
      <>
        <Tooltip label={text} shortcut={peers != null ? `${peers} peers` : undefined} placement="right" offset={10}>
          {details ? (
            <Pressable
              ref={anchorRef}
              accessibilityRole="button"
              accessibilityLabel={`Network: ${text}`}
              accessibilityState={{ expanded: popover != null }}
              aria-expanded={popover != null}
              onPress={() =>
                anchorRef.current?.measureInWindow((x, y, width, height) => setPopover({ x, y, width, height }))
              }
              className={cn(square, 'hover:bg-overlay/[0.08]', Platform.OS === 'web' && 'cursor-pointer')}
              style={style}
            >
              {dot}
            </Pressable>
          ) : (
            <View className={square} style={style}>
              {dot}
            </View>
          )}
        </Tooltip>
        {details ? (
          <DetailsPopover anchor={popover} onClose={() => setPopover(null)} label={text} dot={dot}>
            {details}
          </DetailsPopover>
        ) : null}
      </>
    );
  }

  const statusRow = (
    <View className="w-full flex-row items-center gap-2">
      {dot}
      <Text variant="body" weight="semibold" numberOfLines={1}>
        {text}
      </Text>
      <Spacer />
      {peers != null ? (
        <>
          <Icon name="people" size={14} tone="icon" />
          <Text variant="label" tone="muted" numberOfLines={1}>
            {peers} {peers === 1 ? 'peer' : 'peers'}
          </Text>
        </>
      ) : null}
      {details ? (
        // Up while the details are hidden (they unfold above), down once they show.
        <View
          className={cn(
            Platform.OS === 'web' && 'transition-transform duration-200 ease-out motion-reduce:transition-none',
          )}
          style={{ transform: [{ rotate: open ? '0deg' : '180deg' }] }}
        >
          <Icon name="chevron-down" size={14} tone="icon" />
        </View>
      ) : null}
    </View>
  );

  return (
    <Card
      size="sm"
      className={className}
      style={style}
      accessibilityLabel={`Network: ${text}${peers != null ? `, ${peers} peers` : ''}`}
    >
      {details ? (
        <View className="w-full">
          <Reveal open={open}>
            <View className="mb-2.5 w-full border-b border-overlay/10 pb-2.5">{details}</View>
          </Reveal>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={open ? 'Hide network details' : 'Show network details'}
            accessibilityState={{ expanded: open }}
            aria-expanded={open}
            onPress={() => setOpen(!open)}
            className={cn('w-full rounded-md', Platform.OS === 'web' && 'cursor-pointer select-none')}
          >
            {statusRow}
          </Pressable>
        </View>
      ) : (
        statusRow
      )}
      {upload != null || download != null ? (
        <View className="w-full flex-row items-center gap-2.5">
          {upload != null ? <TransferRate direction="up" value={upload} /> : null}
          {download != null ? <TransferRate direction="down" value={download} /> : null}
        </View>
      ) : null}
      {resolvedAction ? (
        <Button
          variant="subtle"
          size="sm"
          fullWidth
          label={resolvedAction.label}
          icon={resolvedAction.icon}
          onPress={resolvedAction.onPress}
          disabled={state === 'offline'}
        />
      ) : null}
    </Card>
  );
}

type Anchor = { x: number; y: number; width: number; height: number };

const REVEAL_MS = 200;

/**
 * Slides its content open and closed (web: grid rows + fade; native: shows / hides). Closed content is
 * unmounted once the slide ends, so nothing inside it stays focusable.
 */
function Reveal({ open, children }: { open: boolean; children: React.ReactNode }) {
  const [mounted, setMounted] = useState(open);
  useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }
    const t = setTimeout(() => setMounted(false), REVEAL_MS);
    return () => clearTimeout(t);
  }, [open]);
  if (Platform.OS !== 'web') return open ? <>{children}</> : null;
  return (
    <View
      aria-hidden={!open}
      className={cn(
        'w-full transition-all duration-200 ease-out motion-reduce:transition-none',
        open ? 'opacity-100' : 'opacity-0',
      )}
      style={{ display: 'grid', gridTemplateRows: open ? '1fr' : '0fr' } as unknown as ViewStyle}
    >
      <View className="min-h-0 overflow-hidden">{open || mounted ? children : null}</View>
    </View>
  );
}

const POPOVER_WIDTH = 220;

/** The compact card's details, in a panel beside the dot, bottoms aligned. */
function DetailsPopover({
  anchor,
  onClose,
  label,
  dot,
  children,
}: {
  anchor: Anchor | null;
  onClose: () => void;
  label: string;
  dot: React.ReactNode;
  children: React.ReactNode;
}) {
  const theme = useTheme();
  const themeVars = useMemo(() => vars(themeToCssVariables(theme)), [theme]);
  const screen = useWindowDimensions();
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!anchor || Platform.OS !== 'web' || typeof window === 'undefined') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [anchor, onClose]);

  const left = anchor ? Math.min(anchor.x + anchor.width + 10, screen.width - POPOVER_WIDTH - 8) : 0;
  // Bottoms aligned with the dot, but never above the top of the window.
  const bottom = anchor
    ? Math.max(8, Math.min(screen.height - (anchor.y + anchor.height), screen.height - height - 8))
    : 0;

  return (
    <Modal visible={anchor != null} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      <View className="flex-1" style={themeVars}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close network details"
          className="absolute inset-0"
          onPress={onClose}
          focusable={false}
        />
        <View
          accessibilityLabel={`Network: ${label}`}
          onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
          className="absolute gap-2.5 rounded-lg border border-overlay/10 bg-pane p-3"
          style={{ width: POPOVER_WIDTH, left, bottom, boxShadow: '0px 10px 30px 0px rgba(0,0,0,0.45)' } as ViewStyle}
        >
          <View className="flex-row items-center gap-2">
            {dot}
            <Text variant="body" weight="semibold" numberOfLines={1}>
              {label}
            </Text>
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
}
