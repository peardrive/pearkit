import { describe, expect, it } from 'vitest';
import { DEVICE_ICONS, deviceKind } from './deviceKind';
import { iconNames } from '@/icons/registry';

describe('deviceKind', () => {
  it('tells phones, laptops, servers and desktops apart by name', () => {
    expect(deviceKind("Guy's iPhone")).toBe('phone');
    expect(deviceKind('MacBook Pro')).toBe('laptop');
    expect(deviceKind('Zorin box')).toBe('server');
    expect(deviceKind('Mac mini')).toBe('desktop');
    expect(deviceKind('studio')).toBe('desktop');
  });
  it('a device known to hold no folders is a phone whatever its name', () => {
    expect(deviceKind('studio', { phone: true })).toBe('phone');
  });
  it('every kind has an icon in the one set', () => {
    for (const name of Object.values(DEVICE_ICONS)) expect(iconNames).toContain(name);
  });
});
