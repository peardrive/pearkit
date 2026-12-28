import React, { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Platform, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { cn } from '@/utils/cn';
import { useReducedMotion } from '@/utils/useReducedMotion';
import { Text } from '@/components/foundations/Text/Text';
import { Button } from '@/components/buttons/Button/Button';
import { AgentMark } from './AgentMark';

export interface WorkLineProps {
  /** What is happening, in the fewest words: "Thinking", "Running tests" (`phraseOf`), "Run a command?" (`askWords`). */
  words: string;
  /** Whose work it is. Default: the agent's mark. An agent that is away: a moon. */
  mark?: ReactNode;
  /** Nothing is happening just now (the agent is away, or waits): the mark does not breathe. */
  still?: boolean;
  /** A press on the line: open the work as it happens, say. */
  onPress?: () => void;
  /** The agent asks before it goes on: "Refuse" on the line. */
  onRefuse?: () => void;
  /** The agent asks before it goes on: "Allow" on the line. */
  onAllow?: () => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The line on the writing field (the owner, 2026-12-20): what an agent is doing right now, in two or three words,
 * resting on the field's top edge, where a message is about to appear. Nothing of the work is written into the
 * conversation: the steps are kept on the answer (`ChatMessage.steps`) and read on its page (`MessageDetails`). When
 * the agent asks before it goes on, the question and its two answers are on the same line.
 *
 * Give it to `Chat` as `workLine`, or to `Composer` as `above`.
 */
export function WorkLine({ words, mark, still, onPress, onRefuse, onAllow, className, style }: WorkLineProps) {
  const reduced = useReducedMotion();
  const breath = useRef(new Animated.Value(1)).current;
  const web = Platform.OS === 'web';
  const asks = !!onRefuse || !!onAllow;
  const breathes = !still && !asks && !reduced;

  useEffect(() => {
    if (!breathes) {
      breath.setValue(1);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, { toValue: 0.4, duration: 1400, useNativeDriver: !web }),
        Animated.timing(breath, { toValue: 1, duration: 1400, useNativeDriver: !web }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [breath, breathes, web]);

  const line = (
    <>
      <Animated.View style={{ opacity: breath }}>{mark ?? <AgentMark size={22} />}</Animated.View>
      <Text
        variant="caption"
        weight="semibold"
        tone={asks ? 'foreground' : 'muted'}
        numberOfLines={1}
        className="min-w-0 shrink"
        accessibilityLiveRegion="polite"
      >
        {words}
      </Text>
    </>
  );

  return (
    <View
      testID="work-line"
      className={cn(
        'max-w-full flex-row items-center gap-2 self-start border border-b-0 border-overlay/[0.10] bg-overlay/[0.07]',
        className,
      )}
      style={[
        {
          minHeight: 32,
          marginLeft: 14,
          paddingLeft: 8,
          paddingRight: asks ? 5 : 12,
          borderTopLeftRadius: 10,
          borderTopRightRadius: 16,
        },
        style,
      ]}
    >
      {onPress ? (
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={words}
          className={cn('min-w-0 shrink flex-row items-center gap-2 active:opacity-70', web && 'cursor-pointer')}
          style={{ minHeight: 32 }}
        >
          {line}
        </Pressable>
      ) : (
        line
      )}
      {onRefuse ? (
        <Button label="Refuse" variant="ghost" size="sm" onPress={onRefuse} testID="work-line-refuse" />
      ) : null}
      {onAllow ? <Button label="Allow" variant="primary" size="sm" onPress={onAllow} testID="work-line-allow" /> : null}
    </View>
  );
}
