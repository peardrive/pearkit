import type { IconName } from '@/icons/registry';

/** What a device is, for drawing it. */
export type DeviceKind = 'phone' | 'laptop' | 'desktop' | 'server';

/** A device to choose among: its key, its name, its kind, online (null: not known), and whether it is this one. */
export interface DeviceChoice {
  key: string;
  name: string;
  kind: DeviceKind;
  online: boolean | null;
  here?: boolean;
}

/** The solid icon each kind is drawn with. */
export const DEVICE_ICONS: Record<DeviceKind, IconName> = {
  phone: 'phone-solid',
  laptop: 'laptop-solid',
  desktop: 'monitor-solid',
  server: 'server-solid',
};

/**
 * A device's kind from its name, until devices say what they are: phones and tablets, laptops, servers and
 * Linux boxes, and everything else a desktop. `phone` forces a phone (a device known to hold no folders).
 */
export function deviceKind(name: string, opts: { phone?: boolean } = {}): DeviceKind {
  if (opts.phone || /phone|android|pixel|galaxy|ipad/i.test(name)) return 'phone';
  if (/book|laptop|thinkpad|xps/i.test(name)) return 'laptop';
  if (/zorin|linux|ubuntu|fedora|debian|server|box|nas|pi\b/i.test(name)) return 'server';
  return 'desktop';
}
