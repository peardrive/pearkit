/**
 * Choosing who is in a conversation: agents and people, each a raised chip that is chosen or not.
 *
 * - AgentChip: the agent's name, ONE badge beside it, and where it runs ("MacBook Pro", "any device" for one that runs
 *   from an account). The badge is whichever state matters now, always in the same place:
 *     online  → StatusDot, green and glowing (the peer list's dot)
 *     asleep  → "zz"; pressing it wakes the agent (`onWake`)
 *     waking  → a small spinner, until it answers
 *     offline → the same dot, grey
 *   Asleep and offline are different things: an agent can be online and asleep.
 * - AgentBadge: that badge alone, for a row or a header that names an agent.
 * - PersonChip: a person's avatar and name, with the online dot when it is known. The larger, choosable sibling of
 *   PeerChip (which is the small read-only pill).
 */
import React from 'react';
import { ActivityIndicator, Platform, Pressable, View } from 'react-native';
import { StatusDot } from '@/components/feedback/Status/StatusDot';
import { Text } from '@/components/foundations/Text/Text';
import { Avatar } from '@/components/people/Avatar/Avatar';
import { Icon } from '@/icons/Icon';
import { embossPad } from '@/theme/emboss';
import { useTheme } from '@/theme/ThemeProvider';
import { cn } from '@/utils/cn';

export type AgentState = 'online' | 'asleep' | 'waking' | 'offline';

export interface AgentBadgeProps {
  state: AgentState;
  /** Wakes a sleeping agent; without it "zz" is only shown. */
  onWake?: () => void;
}

export function AgentBadge({ state, onWake }: AgentBadgeProps) {
  const theme = useTheme();
  if (state === 'waking')
    return (
      <ActivityIndicator
        size="small"
        color={theme.colors.primary}
        style={{ transform: [{ scale: 0.6 }], width: 14, height: 14 }}
        accessibilityLabel="waking"
      />
    );
  if (state === 'asleep')
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={onWake ? 'Asleep: wake it' : 'Asleep'}
        onPress={onWake}
        disabled={!onWake}
        hitSlop={8}
        className={cn(Platform.OS === 'web' && onWake && 'cursor-pointer')}
      >
        <Text variant="micro" weight="bold" tone="warning">
          zz
        </Text>
      </Pressable>
    );
  return (
    <StatusDot
      tone={state === 'online' ? 'success' : 'neutral'}
      size={7}
      glow={state === 'online'}
      accessibilityLabel={state}
    />
  );
}

interface ChipShellProps {
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  accessibilityLabel: string;
  testID?: string;
  children: React.ReactNode;
}

function ChipShell({ selected, disabled, onPress, accessibilityLabel, testID, children }: ChipShellProps) {
  const theme = useTheme();
  const web = Platform.OS === 'web';
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: !!selected, disabled: !!disabled }}
      aria-checked={!!selected}
      onPress={disabled ? undefined : onPress}
      testID={testID}
      className={cn(
        'flex-row items-center self-start rounded-full border-2 py-1 pl-1 pr-3',
        selected ? 'border-primary' : 'border-transparent',
        web && !disabled && 'cursor-pointer',
        disabled && 'opacity-40',
      )}
      style={[{ gap: 7 }, embossPad(theme, { active: selected }, web)]}
    >
      {children}
    </Pressable>
  );
}

export interface AgentChipProps {
  name: string;
  /** Where it runs: a device's name, or "any device" for one that runs from an account. */
  where?: string;
  state: AgentState;
  onWake?: () => void;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  testID?: string;
}

export function AgentChip({ name, where, state, onWake, selected, disabled, onPress, testID }: AgentChipProps) {
  return (
    <ChipShell
      selected={selected}
      disabled={disabled}
      onPress={onPress}
      accessibilityLabel={`${name}${where ? `, ${where}` : ''}, ${state}`}
      testID={testID}
    >
      <View className="items-center justify-center rounded-full bg-primary/20" style={{ width: 24, height: 24 }}>
        <Icon name="robot-solid" size={14} tone="primary-text" emboss />
      </View>
      <Text variant="body-sm" weight="semibold" numberOfLines={1}>
        {name}
      </Text>
      <AgentBadge state={state} onWake={onWake} />
      {where ? (
        <Text variant="caption" tone="subtle" numberOfLines={1}>
          {where}
        </Text>
      ) : null}
    </ChipShell>
  );
}

export interface PersonChipProps {
  name: string;
  /** The avatar's seed. Default `person:<name>`. */
  seed?: string;
  /** null or left out: no dot. */
  online?: boolean | null;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  testID?: string;
}

export function PersonChip({ name, seed, online = null, selected, disabled, onPress, testID }: PersonChipProps) {
  return (
    <ChipShell selected={selected} disabled={disabled} onPress={onPress} accessibilityLabel={name} testID={testID}>
      <Avatar seed={seed ?? `person:${name}`} size={24} label={name.slice(0, 1).toUpperCase()} />
      <Text variant="body-sm" weight="semibold" numberOfLines={1}>
        {name}
      </Text>
      {online !== null ? <StatusDot tone={online ? 'success' : 'neutral'} size={7} glow={!!online} /> : null}
    </ChipShell>
  );
}
