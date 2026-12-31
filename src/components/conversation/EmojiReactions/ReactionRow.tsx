import React, { type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { Text } from '@/components/foundations/Text/Text';
import { chipLabel, countLabel, mergeReactions, showReaction, type Reaction } from './reactionsLogic';

/** `sm` and `md` for a pointer; `lg` where a finger presses (a phone, the bar under a post). */
export type ReactionSize = 'sm' | 'md' | 'lg';

const CHIP = {
  sm: { height: 22, emoji: 12.5, pad: 7, count: 'micro' },
  md: { height: 26, emoji: 14, pad: 9, count: 'micro' },
  lg: { height: 30, emoji: 16, pad: 10, count: 'caption' },
} as const;

export interface ReactionChipProps {
  reaction: Reaction;
  /** A press gives this emoji, or takes mine back. Without it the chip only shows. */
  onToggle?: (c: string) => void;
  size?: ReactionSize;
}

/** One emoji given: the emoji, its count, lit gold when it is mine. */
export function ReactionChip({ reaction: r, onToggle, size = 'md' }: ReactionChipProps) {
  const s = CHIP[size];
  const web = Platform.OS === 'web';
  return (
    <Pressable
      onPress={onToggle ? () => onToggle(r.c) : undefined}
      disabled={!onToggle}
      accessibilityRole="button"
      accessibilityLabel={chipLabel(r)}
      accessibilityHint={onToggle ? (r.me ? 'Takes yours back' : 'Adds yours') : undefined}
      accessibilityState={{ selected: !!r.me }}
      {...(web ? { title: onToggle ? (r.me ? 'Take yours back' : 'Add yours') : undefined } : null)}
      className={cn(
        'flex-row items-center gap-1 rounded-full border',
        r.me ? 'border-gold/60 bg-gold/[0.12]' : 'border-overlay/[0.12] bg-transparent',
        onToggle && (r.me ? 'hover:border-gold/80' : 'hover:border-overlay/30'),
        web && onToggle && 'cursor-pointer',
      )}
      style={{ height: s.height, paddingHorizontal: s.pad }}
    >
      {/* emoji-ok: reaction content */}
      <Text style={{ fontSize: s.emoji, lineHeight: s.height - 4 }}>{showReaction(r.c)}</Text>
      <Text
        variant={s.count}
        tone={r.me ? 'foreground' : 'muted'}
        style={{ fontWeight: '600', fontVariant: ['tabular-nums'] }}
      >
        {countLabel(r.n)}
      </Text>
    </Pressable>
  );
}

export interface ReactionRowProps {
  /** What people gave. '+' and the heart emoji are shown as one heart. */
  reactions: readonly Reaction[] | null | undefined;
  onToggle?: (c: string) => void;
  /** Show at most this many emoji (the most given). */
  max?: number;
  size?: ReactionSize;
  /** Which side the row starts from (a message of mine sits right). Default `left`. */
  align?: 'left' | 'right';
  /**
   * `false`: the row keeps to one line. The chips that do not fit are reached by sliding them sideways, and what
   * follows them (the add button) stays in view at their end. For a bar that holds other marks beside the reactions
   * (`SocialBar`): folded onto a second line there, the add button stood alone under the chips. Default `true`:
   * many chips fold onto the next line, as under a message.
   */
  wrap?: boolean;
  /** After the chips: the add button, as a rule. */
  children?: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/** The row: each emoji given, with its count, mine lit; a press gives or takes back. */
export function ReactionRow({
  reactions,
  onToggle,
  max,
  size = 'md',
  align = 'left',
  wrap = true,
  children,
  className,
  style,
}: ReactionRowProps) {
  let list = mergeReactions(reactions);
  if (max && max > 0 && list.length > max) list = list.slice(0, max);
  if (!list.length && !children) return null;
  if (!wrap)
    return (
      <View
        className={cn('flex-row items-center gap-1', align === 'right' && 'justify-end', className)}
        style={style}
        accessibilityRole="toolbar"
        accessibilityLabel="Reactions"
      >
        {list.length ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            // as wide as its chips and no wider; narrower when the line has no room, and then it slides
            style={{ flexGrow: 0, flexShrink: 1 }}
            contentContainerStyle={{ alignItems: 'center', gap: 4 }}
            testID="reaction-row-slide"
          >
            {list.map((r) => (
              <ReactionChip key={r.c} reaction={r} onToggle={onToggle} size={size} />
            ))}
          </ScrollView>
        ) : null}
        {children}
      </View>
    );
  return (
    <View
      className={cn('flex-row flex-wrap items-center gap-1', align === 'right' && 'justify-end', className)}
      style={style}
      accessibilityRole="toolbar"
      accessibilityLabel="Reactions"
    >
      {list.map((r) => (
        <ReactionChip key={r.c} reaction={r} onToggle={onToggle} size={size} />
      ))}
      {children}
    </View>
  );
}
