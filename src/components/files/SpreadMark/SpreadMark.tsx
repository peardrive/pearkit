import React from 'react';
import { Pressable, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Icon } from '@/icons/Icon';
import { pieSlice } from '../FileViews/fileViewLogic';
import { describeSpread, type Spread } from './spreadState';

/**
 * The small mark of where a file has got to (see `spreadState`): a pie that fills while the file goes out, then a
 * solid tick once another device holds all of it, with a number beside it when more than one does. A press is for
 * the app to list the devices (`spread.holders`, `spread.sending`). Draws nothing while nothing is known.
 */
export interface SpreadMarkProps {
  spread: Spread | null | undefined;
  /** The side of the pie or the tick. Default 18. */
  size?: number;
  onPress?: () => void;
  /** The pie while it goes out. */
  busy?: string;
  /** The tick. */
  good?: string;
  /** The number, and the pie's ring. */
  color?: string;
  /** Also show a faint empty ring while nothing is known, so the place does not jump. */
  holdPlace?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function SpreadMark({
  spread,
  size = 18,
  onPress,
  busy = '#fbbf24',
  good = '#a6ce39',
  color = '#fff',
  holdPlace,
  style,
}: SpreadMarkProps) {
  const view = describeSpread(spread);
  if (view.kind === 'none' && !holdPlace) return null;
  const middle = size / 2;
  const line = Math.max(1.4, size * 0.1);
  const ring = middle - line / 2;
  const label =
    view.kind === 'sending'
      ? `Sending, ${Math.round(view.fraction * 100)}%`
      : view.kind === 'held'
        ? `On ${view.count} other device${view.count === 1 ? '' : 's'}`
        : 'Not on another device yet';
  const body =
    view.kind === 'held' ? (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
        <View
          style={{ shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 1.5, shadowOffset: { width: 0, height: 1 } }}
        >
          <Icon name="check-circle-solid" size={size} color={good} emboss />
        </View>
        {view.count > 1 ? (
          <Text style={{ color, fontSize: Math.round(size * 0.72), fontWeight: '700', fontVariant: ['tabular-nums'] }}>
            {view.count}
          </Text>
        ) : null}
      </View>
    ) : (
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={middle}
          cy={middle}
          r={ring}
          stroke={view.kind === 'sending' ? busy : color}
          strokeOpacity={view.kind === 'sending' ? 1 : 0.35}
          strokeWidth={line}
          fill="none"
        />
        {view.kind === 'sending' ? (
          <Path d={pieSlice(view.fraction, ring - line * 1.2, middle, middle)} fill={busy} />
        ) : null}
      </Svg>
    );
  if (!onPress)
    return (
      <View style={style} accessible accessibilityLabel={label}>
        {body}
      </View>
    );
  return (
    <Pressable
      onPress={onPress}
      hitSlop={10}
      style={style}
      accessibilityRole="button"
      accessibilityLabel={`${label}. Show the devices`}
    >
      {body}
    </Pressable>
  );
}
