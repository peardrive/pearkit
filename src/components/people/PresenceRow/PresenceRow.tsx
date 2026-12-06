import React from 'react';
import { Platform, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Avatar } from '@/components/people/Avatar/Avatar';
import { AgentMark } from '@/components/conversation/Chat/AgentMark';
import { StatusDot } from '@/components/feedback/Status/StatusDot';
import { Text } from '@/components/foundations/Text/Text';

export interface PresencePerson {
  id: string;
  name: string;
  agent?: boolean;
  online: boolean;
  avatar?: { seed?: string };
}

export interface PresenceRowProps {
  people: PresencePerson[];
  /** How many faces before "+N". Default 6. */
  max?: number;
  onPress?: (id: string) => void;
  /** Avatar size in px. Default 28. */
  size?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Who is around: small avatars with an online dot each (people and bots), and "+N" for the rest. A row of people,
 * so it sits with `Avatar` and `PeerChip` and can be dropped anywhere a group is shown — a home block, a Space's
 * header, a project page.
 */
export function PresenceRow({ people, max = 6, onPress, size = 28, className, style }: PresenceRowProps) {
  const web = Platform.OS === 'web';
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  const dot = Math.max(8, Math.round(size * 0.32));
  return (
    <View className={cn('flex-row flex-wrap items-center gap-2', className)} style={style} accessibilityRole="list">
      {shown.map((p) => (
        <Pressable
          key={p.id}
          onPress={onPress ? () => onPress(p.id) : undefined}
          disabled={!onPress}
          accessibilityRole={onPress ? 'button' : undefined}
          accessibilityLabel={`${p.name}, ${p.agent ? 'bot, ' : ''}${p.online ? 'online' : 'offline'}`}
          className={cn('relative', onPress && web && 'cursor-pointer', !p.online && 'opacity-60')}
          style={{ width: size, height: size }}
        >
          {p.agent ? (
            <AgentMark size={size} accessibilityLabel={p.name} />
          ) : (
            <Avatar seed={p.avatar?.seed ?? p.id} size={size} label={p.name.slice(0, 1)} />
          )}
          <View
            className="absolute -bottom-px -right-px rounded-full border-2 border-pane"
            style={{ width: dot + 4, height: dot + 4 }}
          >
            <StatusDot tone={p.online ? 'success' : 'neutral'} size={dot} glow={p.online} />
          </View>
        </Pressable>
      ))}
      {rest > 0 ? (
        <View
          className="items-center justify-center rounded-full border border-overlay/10 bg-overlay/[0.06]"
          style={{ width: size, height: size }}
          accessibilityLabel={`${rest} more`}
        >
          <Text variant="micro" weight="bold" tone="muted">
            +{rest}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
