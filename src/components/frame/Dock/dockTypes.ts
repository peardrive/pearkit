import type { StyleProp, ViewStyle } from 'react-native';
import type { IconSource } from '@/icons/Icon';
import type { StatusTone } from '@/theme/tones';

export interface DockItem {
  key: string;
  icon: IconSource;
  label: string;
  /** A count on the icon's corner (unread, pending). Hidden at 0. */
  badge?: number;
  /** The tone of the count. Default: the theme's `tones.badge` (`warning`; it was always `danger`, and a dark red count looked alarming for things that only want a look). */
  badgeTone?: StatusTone;
}

export interface DockProps {
  items: DockItem[];
  /** The key of the chosen item. */
  value: string;
  onChange: (key: string) => void;
  /** The safe-area inset under the pill: a number of px, or on the web a CSS length such as `env(safe-area-inset-bottom)`. */
  inset?: number | string;
  /**
   * Where it sits. `float` (default): a pill hovering above the bottom edge. `edge`: a bar the width of the screen,
   * fixed to the bottom edge, with the safe-area inset inside it.
   */
  placement?: 'float' | 'edge';
  /** `md` (default): 48 high with 20px icons. `lg`: 54 high with 27px icons. */
  size?: 'md' | 'lg';
  /** The name under each icon. Default true; false leaves the icon alone (the name stays for a screen reader). */
  labels?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/** The measures of a dock size: the button's height, its icon, and the least width of a button. */
export const DOCK_SIZES = {
  md: { height: 48, icon: 20, minWidth: 64 },
  lg: { height: 54, icon: 27, minWidth: 68 },
} as const;

/**
 * How much of the bottom of a page the dock covers, without the safe-area inset: what a page leaves free under
 * its last row. A floating pill stands 12 above the edge with 6 of padding round its buttons; a bar on the edge
 * has only its padding.
 */
export function dockSpace(placement: 'float' | 'edge' = 'float', size: 'md' | 'lg' = 'md'): number {
  const bar = DOCK_SIZES[size].height + 12 + 2; // the buttons, the padding above and below, the border
  return placement === 'edge' ? bar - 1 : bar + 12;
}
