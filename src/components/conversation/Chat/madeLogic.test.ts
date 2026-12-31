import { describe, expect, it } from 'vitest';
import { madeAgo, madeRef, newestFirst, type ChatMade } from './madeLogic';

const made: ChatMade = { id: '7', kind: 'icon', label: 'group · marbles', preview: 'data:x', payload: '<svg/>' };

describe('madeRef', () => {
  it('makes a made thing the next reference', () => {
    expect(madeRef(made)).toEqual({
      subject: 'made:7',
      kind: 'icon',
      label: 'group · marbles',
      detail: undefined,
      preview: 'data:x',
      data: '<svg/>',
    });
  });
});

describe('newestFirst', () => {
  it('puts the newest first and those with no time last, in their order', () => {
    const list = [{ id: 'a', at: 1 }, { id: 'b' }, { id: 'c', at: 3 }, { id: 'd' }, { id: 'e', at: 2 }];
    expect(newestFirst(list).map((x) => x.id)).toEqual(['c', 'e', 'a', 'b', 'd']);
  });
});

describe('madeAgo', () => {
  it('says how long ago in a few letters', () => {
    const now = 10_000_000;
    expect(madeAgo(now - 5_000, now)).toBe('just now');
    expect(madeAgo(now - 120_000, now)).toBe('2 min');
    expect(madeAgo(now - 3 * 3_600_000, now)).toBe('3 h');
    expect(madeAgo(now - 2 * 86_400_000 - 1, now)).toBe('2 d');
    expect(madeAgo(undefined, now)).toBe('');
    expect(madeAgo(now + 5_000, now)).toBe('just now');
  });
});
