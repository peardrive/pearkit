import React, { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Platform, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { shade } from '@/theme/emboss';
import { useReducedMotion } from '@/utils/useReducedMotion';

export interface PinnablePanelProps {
  /** Pinned: lifted and floating. Not pinned (following what is open): set into the page. */
  pinned: boolean;
  /** Which window edge the panel sits against. Default `right`. */
  side?: 'left' | 'right';
  /** The gap all round when it floats, in px. Default 12. */
  margin?: number;
  /** The corner radius when it floats. Default 16. */
  radius?: number;
  children?: ReactNode;
  /** The outer box: give it the panel's width (or flex) here. */
  style?: StyleProp<ViewStyle>;
  /** The panel itself (its padding, its layout). */
  contentStyle?: StyleProp<ViewStyle>;
}

/**
 * A side panel that can be pinned (L2 "lift and float", the owner, 2026-12-09: "following = pressed in, pinned =
 * lifted"). Following what is open, it sits set into the page: a touch darker than the page, an inner shadow, flush to
 * the window's edge. Pinned, it lifts and floats: it pulls in from the edges with a margin all round, takes rounded
 * corners and a drop shadow, rises a few pixels and turns lighter. The change springs, or is immediate under reduced
 * motion. Its box keeps the same size either way, so the page beside it does not move.
 *
 * Put a `PinButton` in its header, and `PIN_WORDS.note` under the title while pinned.
 */
export function PinnablePanel({
  pinned,
  side = 'right',
  margin = 12,
  radius = 16,
  children,
  style,
  contentStyle,
}: PinnablePanelProps) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const lift = useRef(new Animated.Value(pinned ? 1 : 0)).current;
  useEffect(() => {
    if (reduced) {
      lift.setValue(pinned ? 1 : 0);
      return;
    }
    const s = Animated.spring(lift, {
      toValue: pinned ? 1 : 0,
      friction: 8,
      tension: 70,
      useNativeDriver: false, // margins and radius cannot go through the native driver
    });
    s.start();
    return () => s.stop();
  }, [pinned, reduced, lift]);

  const dark = theme.scheme === 'dark';
  const sunk = shade(theme.colors.pane, dark ? -0.35 : -0.04);
  const raised = shade(theme.colors.pane, dark ? 0.06 : 0);
  const inset = lift.interpolate({ inputRange: [0, 1], outputRange: [0, margin], extrapolate: 'clamp' });
  const shadow = pinned
    ? `inset 0px 1px 0px ${dark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.8)'}, 0px 18px 40px -12px rgba(0,0,0,${dark ? 0.6 : 0.25}), 0px 4px 10px rgba(0,0,0,${dark ? 0.3 : 0.08})`
    : `inset 0px 2px 8px rgba(0,0,0,${dark ? 0.35 : 0.08}), inset ${side === 'right' ? 1 : -1}px 0px 0px rgba(0,0,0,${dark ? 0.25 : 0.06})`;

  return (
    <View style={[{ position: 'relative', alignSelf: 'stretch' }, style]}>
      <Animated.View
        style={
          {
            position: 'absolute',
            top: inset,
            bottom: inset,
            left: inset,
            right: inset,
            borderRadius: lift.interpolate({ inputRange: [0, 1], outputRange: [0, radius], extrapolate: 'clamp' }),
            backgroundColor: lift.interpolate({
              inputRange: [0, 1],
              outputRange: [sunk, raised],
              extrapolate: 'clamp',
            }),
            transform: [{ translateY: lift.interpolate({ inputRange: [0, 1], outputRange: [0, -3] }) }],
            borderWidth: pinned ? 1 : 0,
            borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(20,10,50,0.10)',
            boxShadow: shadow,
            overflow: Platform.OS === 'web' ? 'hidden' : 'visible',
          } as unknown as ViewStyle
        }
      >
        <View style={[{ flex: 1 }, contentStyle]}>{children}</View>
      </Animated.View>
    </View>
  );
}
