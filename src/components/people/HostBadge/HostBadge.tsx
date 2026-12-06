import React from 'react';
import { Platform, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { Text } from '@/components/foundations/Text/Text';
import { LinearGradient } from '@/components/foundations/LinearGradient/LinearGradient';
import { Icon } from '@/icons/Icon';

/** The badge's gold, top to bottom, and its ink (the owner, 2026-12-05). */
const HOST_BADGE_GOLD = ['#ffe08a', '#f0b93a', '#b9811c'] as const;
const HOST_BADGE_INK = '#1d1405';

export interface HostBadgeProps {
  /** The word. Default `HOST`; a translated app passes its own. */
  label?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * The detailed host mark: a gold pill with a small black crown and the word HOST. For detailed pages and a
 * person's list of Spaces; the crown on the picture (`HostMark`, `Avatar mark="host"`) is the quick sign
 * everywhere else. It never wraps.
 */
export function HostBadge({ label = 'HOST', style }: HostBadgeProps) {
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={label === 'HOST' ? 'Host' : label}
      style={[
        {
          alignSelf: 'flex-start',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 3,
          paddingTop: 2,
          paddingRight: 7,
          paddingBottom: 2,
          paddingLeft: 5,
          borderRadius: 6,
          boxShadow: '0px 1px 2px rgba(0,0,0,0.4)',
        } as ViewStyle,
        style,
      ]}
    >
      <LinearGradient
        direction="to-bottom"
        radius={6}
        colors={[
          { color: HOST_BADGE_GOLD[0], offset: 0 },
          { color: HOST_BADGE_GOLD[1], offset: 0.5 },
          { color: HOST_BADGE_GOLD[2], offset: 1 },
        ]}
      />
      <Icon name="crown-solid" size={11} color={HOST_BADGE_INK} />
      <Text
        weight="bold"
        numberOfLines={1}
        style={
          {
            color: HOST_BADGE_INK,
            fontSize: 10.5,
            lineHeight: 14,
            letterSpacing: 0.63, // .06em at 10.5 px
            flexShrink: 0,
            // 800 where the font has it as a weight (the web); a native family is one weight, the bold one.
            ...(Platform.OS === 'web' ? { fontWeight: '800', whiteSpace: 'nowrap' } : null),
          } as TextStyle
        }
      >
        {label}
      </Text>
      {/* The light along the top edge and the shade along the bottom, over the gold (an inset shadow under the
          gradient would be hidden by it). */}
      <View
        pointerEvents="none"
        style={
          {
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            borderRadius: 6,
            boxShadow: 'inset 0px 1px 0px rgba(255,255,255,0.5), inset 0px -1px 0px rgba(0,0,0,0.2)',
          } as ViewStyle
        }
      />
    </View>
  );
}
