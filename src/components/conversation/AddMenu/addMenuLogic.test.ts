import { describe, expect, it } from 'vitest';
import { itemForKey, popoverPlace, stackPlace, standardAddItems, STACK_CARD } from './addMenuLogic';

const noop = () => {};
const screen = { width: 1200, height: 800 };
const button = { x: 900, y: 700, width: 32, height: 32 };

describe('standardAddItems', () => {
  it('offers the standard things in order, and leaves out what has no handler', () => {
    const all = standardAddItems({ files: noop, media: noop, voice: noop, video: noop, gif: noop });
    expect(all.map((i) => i.key)).toEqual(['files', 'media', 'voice', 'video', 'gif']);
    expect(all.find((i) => i.key === 'voice')!.title).toBe('Record a voice memo');
    expect(standardAddItems({ files: noop, gif: noop }).map((i) => i.key)).toEqual(['files', 'gif']);
  });
});

describe('itemForKey', () => {
  it('picks by letter, any case, never a disabled one', () => {
    const items = [
      { shortcut: 'F', disabled: false, k: 1 },
      { shortcut: 'G', disabled: true, k: 2 },
    ];
    expect(itemForKey(items, 'f')?.k).toBe(1);
    expect(itemForKey(items, 'g')).toBeUndefined();
    expect(itemForKey(items, 'Escape')).toBeUndefined();
  });
});

describe('stackPlace', () => {
  it('is a grid above the button, right-aligned to it, where there is room', () => {
    const p = stackPlace(6, button, { screen });
    expect(p.mode).toBe('grid');
    const right = Math.max(...p.cards.map((c) => c.left + c.width));
    expect(right).toBe(button.x + button.width);
    expect(Math.max(...p.cards.map((c) => c.top + c.height))).toBeLessThanOrEqual(button.y);
    expect(new Set(p.cards.map((c) => c.top)).size).toBe(2); // two rows of three
  });
  it('is a list on a phone, even with room above', () => {
    expect(stackPlace(6, { x: 300, y: 600, width: 32, height: 32 }, { screen: { width: 390, height: 844 } }).mode).toBe(
      'list',
    );
  });
  it('is a straight list on a small screen', () => {
    const p = stackPlace(5, { x: 300, y: 600, width: 32, height: 32 }, { screen: { width: 340, height: 700 } });
    expect(p.mode).toBe('list');
    expect(new Set(p.cards.map((c) => c.left)).size).toBe(1);
  });
  it('is a list when something above leaves no room for the grid', () => {
    const p = stackPlace(6, { ...button, y: 200 }, { screen, reserveTop: 80 });
    expect(p.mode).toBe('list');
    for (const c of p.cards) expect(c.top).toBeGreaterThanOrEqual(88);
  });
  it('grows a row for one more source, and stays inside the window', () => {
    const p = stackPlace(7, { x: 4, y: 700, width: 32, height: 32 }, { screen });
    expect(p.mode).toBe('grid');
    expect(new Set(p.cards.map((c) => c.top)).size).toBe(3);
    for (const c of p.cards) expect(c.left).toBeGreaterThanOrEqual(8);
    expect(p.cards[0]!.width).toBe(STACK_CARD);
  });
  it('can be told which', () => {
    expect(stackPlace(5, button, { screen, layout: 'list' }).mode).toBe('list');
    expect(stackPlace(0, button, { screen }).cards).toEqual([]);
  });
});

describe('popoverPlace', () => {
  it('opens above the button, right edges together', () => {
    const p = popoverPlace(button, { width: 248, height: 260 }, screen);
    expect(p.above).toBe(true);
    expect(p.left + 248).toBe(932);
  });
  it('opens below when there is no room above', () => {
    expect(popoverPlace({ ...button, y: 40 }, { width: 248, height: 260 }, screen).above).toBe(false);
  });
});
