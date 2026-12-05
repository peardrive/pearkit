import { describe, expect, it } from 'vitest';
import { describeSpread } from './spreadState';

const me = { key8: 'aaaaaaaa', name: 'iPhone', me: true };
const linux = { key8: 'bbbbbbbb', name: 'Linux box' };
const mac = { key8: 'cccccccc', name: 'Mac' };

describe('describeSpread', () => {
  it('says nothing while nothing is known', () => {
    expect(describeSpread(null)).toEqual({ kind: 'none' });
    expect(describeSpread({ holders: [me] })).toEqual({ kind: 'none' });
  });
  it('is a pie while the file goes out and nobody else holds it', () => {
    expect(
      describeSpread({
        holders: [me],
        sending: [
          { ...linux, fraction: 0.4 },
          { ...mac, fraction: 0.7 },
        ],
      }),
    ).toEqual({ kind: 'sending', fraction: 0.7, count: 0 });
  });
  it('is a tick once another device holds all of it, counting the others only', () => {
    expect(describeSpread({ holders: [me, linux] })).toEqual({ kind: 'held', count: 1, sending: false });
    expect(describeSpread({ holders: [me, linux, mac], sending: [] })).toEqual({
      kind: 'held',
      count: 2,
      sending: false,
    });
    expect(describeSpread({ holders: [linux], sending: [{ ...mac, fraction: 0.2 }] })).toEqual({
      kind: 'held',
      count: 1,
      sending: true,
    });
  });
});
