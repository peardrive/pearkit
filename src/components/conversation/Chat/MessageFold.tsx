import React, { useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/components/foundations/Text/Text';

export interface MessageFoldProps {
  /** How many lines show while folded. */
  lines: number;
  /** One line's height, in px. */
  lineHeight: number;
  children: ReactNode;
}

/**
 * A long message folded: its first `lines` lines, then "Show more"; open, "Show less". Nothing is folded when it fits.
 * The words are all there (a screen reader and a search read them whole); only what is shown is shorter.
 */
export function MessageFold({ lines, lineHeight, children }: MessageFoldProps) {
  const [full, setFull] = useState(0);
  const [open, setOpen] = useState(false);
  const max = Math.round(lines * lineHeight);
  const folds = full > max + lineHeight / 2; // not for half a line
  return (
    <View>
      <View style={folds && !open ? { maxHeight: max, overflow: 'hidden' } : undefined}>
        {/* Its own height, unclipped, however tall the box around it is. */}
        <View onLayout={(e) => setFull(Math.ceil(e.nativeEvent.layout.height))}>{children}</View>
      </View>
      {folds ? (
        <Pressable
          onPress={() => setOpen((o) => !o)}
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          className="self-start pt-1"
          hitSlop={6}
        >
          <Text variant="caption" weight="semibold" tone="primary-text">
            {open ? 'Show less' : 'Show more'}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
