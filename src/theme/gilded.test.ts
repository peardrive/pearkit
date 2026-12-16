import { describe, expect, it } from 'vitest';
import { gildedPaint, gildedRimWidth, gildedShadow } from './gilded';

describe('gildedPaint', () => {
  it('has the gold and the grey the owner chose', () => {
    expect(gildedPaint('gold')!.stops.map((s) => s.color)).toEqual(['#fff0b0', '#f6c84c', '#e3a52b', '#a8701a']);
    expect(gildedPaint('gold')!.rim).toBe('#7a4f0e');
    expect(gildedPaint('grey')!.stops.map((s) => s.color)).toEqual(['#b9bec6', '#6d727a']);
    expect(gildedPaint('grey')!.rim).toBe('#3a3d42');
  });
  it('gilds any other colour from itself', () => {
    const p = gildedPaint('#3b82f6')!;
    expect(p.stops).toHaveLength(4);
    expect(p.rimOpacity).toBe(0.55);
  });
  it('never throws: a colour it cannot read gives null, and the icon is drawn plain', () => {
    for (const bad of ['currentColor', 'not a colour', '#12', '', 'rgb(nope)', undefined, null]) {
      expect(() => gildedPaint(bad as string)).not.toThrow();
      expect(gildedPaint(bad as string)).toBeNull();
    }
  });
  it('scales the rim and the shadow, and survives nonsense sizes', () => {
    expect(gildedRimWidth(24)).toBe(0.5);
    expect(gildedRimWidth(256)).toBeCloseTo(5.33, 2);
    expect(gildedShadow(24).css).toBe('drop-shadow(0px 1.5px 1.5px rgba(0,0,0,0.6))');
    expect(gildedShadow(48).dy).toBe(3);
    expect(() => gildedShadow(NaN)).not.toThrow();
    expect(gildedRimWidth(NaN)).toBe(0.5);
  });
});
