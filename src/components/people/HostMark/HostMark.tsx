import React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { Icon } from '@/icons/Icon';
import { hostMarkLayout } from './hostMarkLayout';

/**
 * - `online`: the host is reachable. Gold.
 * - `offline`: the host is not. Grey. If every host shows grey at once, the trouble is likely this device's own
 *   connection, not theirs (the owner: "a grey crown helps troubleshoot").
 * - `off`: a switch that would make someone the host is off: grey and dimmed (45%), as the indicator beside
 *   "Host this Space".
 */
export type HostMarkState = 'online' | 'offline' | 'off';

export interface HostMarkProps {
  state?: HostMarkState;
  /**
   * The avatar it sits on. Given, the crown is placed on that avatar's top-right corner (absolutely: put it inside
   * the avatar's box) and sized to about half of it. Left out, it is an inline crown of `size` px.
   */
  avatarSize?: number;
  /** The crown's side when it is not on an avatar. Default 20. */
  size?: number;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

const LABEL: Record<HostMarkState, string> = { online: 'Host', offline: 'Host, offline', off: 'Not hosting' };

/**
 * The host's crown: the quick sign, on a person's picture, that they host the Space. Gilded gold when the host is
 * online, grey when offline. `HostBadge` is the detailed one, with the word.
 */
export function HostMark({ state = 'online', avatarSize, size = 20, accessibilityLabel, style }: HostMarkProps) {
  const onAvatar = avatarSize !== undefined;
  const place = onAvatar ? hostMarkLayout(avatarSize) : null;
  const side = place ? place.size : size;
  return (
    <View
      pointerEvents="none"
      style={[
        place
          ? // Above the picture and anything drawn on it (the online dot sits bottom-right; this never reaches it).
            { position: 'absolute', top: place.top, right: place.right, zIndex: 2, elevation: 2 }
          : null,
        state === 'off' ? { opacity: 0.45 } : null,
        style,
      ]}
    >
      <Icon
        name="crown-solid"
        size={side}
        gilded={state === 'online' ? 'gold' : 'grey'}
        accessibilityLabel={accessibilityLabel ?? LABEL[state]}
      />
    </View>
  );
}
