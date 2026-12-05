import { describe, expect, it } from 'vitest';
import { embossGradient, shade } from './emboss';

describe('shade', () => {
  it('lightens and darkens a hex colour', () => {
    expect(shade('#000000', 0.5)).toBe('#808080');
    expect(shade('#ffffff', -0.5)).toBe('#808080');
    expect(shade('#fff', -1)).toBe('#000000');
  });
  it('keeps a see-through colour see-through', () => {
    expect(shade('rgba(255,255,255,0.62)', -0.5)).toBe('rgba(128,128,128,0.62)');
    expect(shade('rgb(0, 0, 0)', 0.5)).toBe('#808080');
  });
  it('never throws: a colour it cannot read comes back as it was', () => {
    expect(shade('currentColor', 0.2)).toBe('currentColor');
    expect(() => embossGradient('rgba(255,255,255,0.62)')).not.toThrow();
  });
});
