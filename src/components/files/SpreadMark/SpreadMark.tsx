import React, { useMemo, useState } from 'react';
import { vars } from 'nativewind';
import {
  Pressable,
  Text,
  View,
  useWindowDimensions,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Icon } from '@/icons/Icon';
import { AppModal as Modal } from '@/utils/AppModal';
import { pieSlice } from '../FileViews/fileViewLogic';
import { menuCenter, menuPlace, type MenuAnchor } from '@/components/buttons/Menu/menuLogic';
import { useTheme } from '@/theme/ThemeProvider';
import { themeToCssVariables } from '@/theme/createTheme';
import { SpreadList } from './SpreadList';
import { describeSpread, orderSpread, type Spread } from './spreadState';

/**
 * The small mark of where a file has got to (see `spreadState`): a pie that fills while the file goes out, then a
 * white tick, the person and how many other devices hold all of it. A press is for
 * the app to open `SpreadList`, the devices in order. Draws nothing while nothing is known.
 */
export interface SpreadMarkProps {
  spread: Spread | null | undefined;
  /** The side of the pie or the tick. Default 18. */
  size?: number;
  onPress?: () => void;
  /** The pie while it goes out. */
  busy?: string;
  /** The tick and the person. White by default: done, not shouting. */
  good?: string;
  /** The number, and the pie's ring. */
  color?: string;
  /** Also show a faint empty ring while nothing is known, so the place does not jump. */
  holdPlace?: boolean;
  /** A press opens `SpreadList` where the finger is (the default). Give `onPress` to do something else instead. */
  list?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function SpreadMark({
  spread,
  size = 18,
  onPress,
  busy = '#fbbf24',
  good = '#fff',
  color = '#fff',
  holdPlace,
  list = true,
  style,
}: SpreadMarkProps) {
  const view = describeSpread(spread);
  const [at, setAt] = useState<MenuAnchor | null | undefined>(undefined);
  const theme = useTheme();
  const themeVars = useMemo(() => vars(themeToCssVariables(theme)), [theme]);
  const screen = useWindowDimensions();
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
      // The owner, 2026-12-07: "a bold, thicker, just a white check mark ... doesn't need to be bright and green ...
      // just next to it the peer icon, the simple bold filled and embossed icon ... the check mark, then the little
      // person icon, and then the number". Quiet enough to sit under the comments and reactions, never above them.
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
        <Icon name="check-solid" size={size} color={good} emboss />
        <Icon name="people" solid size={Math.round(size * 0.9)} color={good} emboss />
        <Text style={{ color, fontSize: Math.round(size * 0.72), fontWeight: '700', fontVariant: ['tabular-nums'] }}>
          {view.count}
        </Text>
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
  const press = onPress
    ? onPress
    : list
      ? (e?: GestureResponderEvent) => {
          const ne = e?.nativeEvent;
          setAt(ne && typeof ne.pageX === 'number' ? { x: ne.pageX, y: ne.pageY } : null);
        }
      : undefined;
  if (!press)
    return (
      <View style={style} accessible accessibilityLabel={label}>
        {body}
      </View>
    );
  const mark = (
    <Pressable
      onPress={press as (e: GestureResponderEvent) => void}
      hitSlop={10}
      style={style}
      accessibilityRole="button"
      accessibilityLabel={`${label}. Show the devices`}
    >
      {body}
    </Pressable>
  );
  return (
    <>
      {mark}
      {at !== undefined ? (
        // the list, where the finger is, in the same pop-up a Menu uses; a press anywhere outside closes it
        <Modal visible transparent animationType="none" statusBarTranslucent onRequestClose={() => setAt(undefined)}>
          <View style={[{ flex: 1 }, themeVars]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close"
              style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
              onPress={() => setAt(undefined)}
            />
            {(() => {
              const width = Math.min(300, screen.width - 16);
              const height = 40 + orderSpread(spread).length * 36;
              const place = at
                ? menuPlace(at, at.x > screen.width / 2 ? 'right' : 'left', width, height, screen)
                : menuCenter(width, height, screen);
              return (
                <View
                  className="absolute rounded-lg border border-overlay/10 bg-pane"
                  style={
                    {
                      width,
                      left: place.left,
                      top: place.top,
                      paddingBottom: 4,
                      boxShadow: '0px 10px 30px 0px rgba(0,0,0,0.45)',
                    } as ViewStyle
                  }
                >
                  <SpreadList spread={spread} />
                </View>
              );
            })()}
          </View>
        </Modal>
      ) : null}
    </>
  );
}
