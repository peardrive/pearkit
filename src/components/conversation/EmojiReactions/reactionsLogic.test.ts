import { describe, expect, it } from 'vitest';
import {
  boxPlace,
  chipLabel,
  countLabel,
  HEART,
  LIKE,
  mergeReactions,
  pillReactions,
  reactedByMe,
  reactionTotal,
  REACTION_SET,
  sendReaction,
  showReaction,
  toggleReaction,
} from './reactionsLogic';

// emoji-ok: reaction content (the whole file: the emoji are the data under test)

describe('the heart', () => {
  it("is stored and sent as '+', shown as the heart emoji", () => {
    expect(REACTION_SET[0]).toBe(LIKE);
    expect(showReaction('+')).toBe(HEART);
    expect(showReaction('❤')).toBe(HEART);
    expect(sendReaction('❤️')).toBe('+');
    expect(sendReaction('🔥')).toBe('🔥');
  });

  it("folds '+' and the heart emoji into one heart: counts added, mine if either is", () => {
    const row = mergeReactions([
      { c: '+', n: 2 },
      { c: '🔥', n: 1 },
      { c: '❤️', n: 3, me: true },
    ]);
    expect(row).toEqual([
      { c: '+', n: 5, me: true },
      { c: '🔥', n: 1, me: false },
    ]);
  });
});

describe('mergeReactions', () => {
  it('puts the most given first, keeps ties in order, and leaves out empty and broken entries', () => {
    const row = mergeReactions([
      { c: '😂', n: 1 },
      null,
      { c: '', n: 4 },
      { c: '🤔', n: 0 },
      { c: '👍', n: 1 },
      { c: '🔥', n: 3 },
      { c: '😮', n: Number.NaN },
    ]);
    expect(row.map((r) => r.c)).toEqual(['🔥', '😂', '👍']);
  });

  it('counts one emoji given twice in the list once', () => {
    expect(
      mergeReactions([
        { c: '👍', n: 1 },
        { c: '👍', n: 2, me: true },
      ]),
    ).toEqual([{ c: '👍', n: 3, me: true }]);
  });

  it('takes nothing at all', () => {
    expect(mergeReactions(undefined)).toEqual([]);
    expect(reactionTotal(null)).toBe(0);
    expect(reactedByMe([])).toBe(false);
  });
});

describe('toggleReaction', () => {
  it('gives an emoji not given yet', () => {
    expect(toggleReaction([{ c: '🔥', n: 2 }], '😂')).toEqual([
      { c: '🔥', n: 2, me: false },
      { c: '😂', n: 1, me: true },
    ]);
  });

  it('adds mine to one others gave, and takes mine back', () => {
    const given = toggleReaction([{ c: '🔥', n: 2 }], '🔥');
    expect(given).toEqual([{ c: '🔥', n: 3, me: true }]);
    expect(toggleReaction(given, '🔥')).toEqual([{ c: '🔥', n: 2, me: false }]);
  });

  it('drops an emoji only I gave when I take it back', () => {
    expect(toggleReaction([{ c: '+', n: 1, me: true }], '❤️')).toEqual([]);
  });

  it('lets one person give several', () => {
    const a = toggleReaction([], '🔥');
    const b = toggleReaction(a, '+');
    expect(reactionTotal(b)).toBe(2);
    expect(b.every((r) => r.me)).toBe(true);
  });
});

describe('pillReactions', () => {
  it('is the standard set when the person has used none', () => {
    expect(pillReactions()).toEqual([...REACTION_SET]);
  });

  it("puts the person's own first, then fills from the set, each once, the heart as '+'", () => {
    expect(pillReactions(['🎉', '❤️', '🔥', '🎉'])).toEqual(['🎉', '+', '🔥', '😂', '🤔', '👍', '👎', '😮']);
  });

  it('holds 6 to 8', () => {
    expect(pillReactions([], 6)).toHaveLength(6);
    expect(pillReactions([], 3)).toHaveLength(6);
    expect(pillReactions([], 20)).toHaveLength(8);
  });
});

describe('countLabel', () => {
  it('says thousands short', () => {
    expect(countLabel(7)).toBe('7');
    expect(countLabel(999)).toBe('999');
    expect(countLabel(1000)).toBe('1k');
    expect(countLabel(1250)).toBe('1.2k');
    expect(countLabel(12500)).toBe('12k');
    expect(countLabel(-1)).toBe('0');
  });
});

describe('boxPlace', () => {
  const screen = { width: 800, height: 600 };
  const size = { width: 300, height: 46 };

  it('sits centred above the button', () => {
    expect(boxPlace({ x: 385, y: 300, width: 30, height: 24 }, size, screen)).toEqual({
      left: 250,
      top: 246,
      above: true,
    });
  });

  it('goes below when there is no room above', () => {
    const p = boxPlace({ x: 385, y: 20, width: 30, height: 24 }, size, screen);
    expect(p.above).toBe(false);
    expect(p.top).toBe(52);
  });

  it('stays inside the window at either edge', () => {
    expect(boxPlace({ x: 0, y: 300, width: 30, height: 24 }, size, screen).left).toBe(8);
    expect(boxPlace({ x: 790, y: 300, width: 30, height: 24 }, size, screen).left).toBe(492);
  });
});

describe('chipLabel', () => {
  it('names the heart in words and says whether it is mine', () => {
    expect(chipLabel({ c: '+', n: 3, me: true })).toBe('Heart, 3, yours');
    expect(chipLabel({ c: '🔥', n: 1 })).toBe('🔥, 1');
  });
});
