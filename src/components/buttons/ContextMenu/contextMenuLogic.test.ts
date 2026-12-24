import { describe, expect, it } from 'vitest';
import { CONTEXT_WORDS, isDoublePress, opensContextMenu, referenceItems } from './contextMenuLogic';

const noop = () => {};
const labels = (items: ReturnType<typeof referenceItems>) => items.map((i) => ('separator' in i ? '-' : i.label));

describe('referenceItems', () => {
  it('leads with Send to chat outside a chat, with the arrow pointing right', () => {
    const items = referenceItems({ onRefer: noop, onShow: noop });
    expect(labels(items)).toEqual(['Send to chat', 'Show in place']);
    expect(items[0]).toMatchObject({ icon: 'send-to-chat-solid', lead: true });
  });

  it('says Reply inside a chat', () => {
    expect(labels(referenceItems({ where: 'chat', onRefer: noop }))).toEqual([CONTEXT_WORDS.reply]);
  });

  it('offers Use this only when the app has a place, in its own words if it has them', () => {
    expect(labels(referenceItems({ onRefer: noop }))).not.toContain('Use this');
    expect(labels(referenceItems({ onRefer: noop, onUse: noop }))).toContain('Use this');
    const own = referenceItems({ where: 'chat', onRefer: noop, onUse: noop, useLabel: 'Save as new version' });
    expect(labels(own)).toEqual(['Reply', 'Save as new version']);
    expect(own[1]).toMatchObject({ iconTone: 'success' });
  });

  it("puts Copy and the app's own items after a line, and no line when nothing comes before", () => {
    const extra = [{ key: 'open', label: 'Open', onSelect: noop }];
    expect(labels(referenceItems({ where: 'chat', onRefer: noop, onUse: noop, onCopy: noop }))).toEqual([
      'Reply',
      'Use this',
      '-',
      'Copy',
    ]);
    expect(labels(referenceItems({ onCopy: noop, extra }))).toEqual(['Copy', 'Open']);
    expect(referenceItems({})).toEqual([]);
  });
});

describe('isDoublePress', () => {
  it('counts two presses close together', () => {
    expect(isDoublePress(1000, 1200)).toBe(true);
    expect(isDoublePress(1000, 1400)).toBe(false);
    expect(isDoublePress(null, 1000)).toBe(false);
    expect(isDoublePress(1000, 900)).toBe(false);
  });
});

describe('opensContextMenu', () => {
  it('is the Menu key or Shift+F10', () => {
    expect(opensContextMenu({ key: 'ContextMenu' })).toBe(true);
    expect(opensContextMenu({ key: 'F10', shiftKey: true })).toBe(true);
    expect(opensContextMenu({ key: 'F10' })).toBe(false);
    expect(opensContextMenu({ key: 'Enter' })).toBe(false);
  });
});
