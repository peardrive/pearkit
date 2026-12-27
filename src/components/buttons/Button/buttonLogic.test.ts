import { describe, expect, it } from 'vitest';
import { progressWidth } from './buttonLogic';

describe('progressWidth', () => {
  it('turns 0–1 into a percentage', () => {
    expect(progressWidth(0)).toBe('0%');
    expect(progressWidth(0.4)).toBe('40%');
    expect(progressWidth(1)).toBe('100%');
  });

  it('clamps values outside 0–1', () => {
    expect(progressWidth(-0.5)).toBe('0%');
    expect(progressWidth(1.7)).toBe('100%');
  });

  it('treats a value that is not a number as 0', () => {
    expect(progressWidth(Number.NaN)).toBe('0%');
    expect(progressWidth(Number.POSITIVE_INFINITY)).toBe('0%');
  });
});
