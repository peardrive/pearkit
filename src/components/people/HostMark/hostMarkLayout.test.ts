import { describe, expect, it } from 'vitest';
import { hostMarkLayout, hostMarkSize } from './hostMarkLayout';

describe('hostMarkLayout', () => {
  it('is about half the avatar at the sizes the owner set', () => {
    expect(hostMarkSize(30)).toBe(16);
    expect(hostMarkSize(42)).toBe(22);
    expect(hostMarkSize(78)).toBe(34);
  });
  it('sits 11 up and 7 right of the corner on a 42 px avatar', () => {
    expect(hostMarkLayout(42)).toEqual({ size: 22, top: -11, right: -7 });
  });
  it('scales the offset with the size', () => {
    const big = hostMarkLayout(78);
    expect(big.top).toBe(-17);
    expect(big.right).toBeCloseTo(-10.8, 1);
  });
  it('still lays out with no avatar size, or a nonsense one', () => {
    for (const a of [undefined, null, 0, -4, NaN, Infinity]) {
      const l = hostMarkLayout(a as number);
      expect(l).toEqual(hostMarkLayout(42));
    }
  });
  it('never reaches the bottom half, where the online dot sits', () => {
    for (const a of [12, 18, 24, 30, 36, 42, 56, 78, 120]) {
      const { size, top } = hostMarkLayout(a);
      expect(top + size).toBeLessThanOrEqual(a / 2);
    }
  });
});
