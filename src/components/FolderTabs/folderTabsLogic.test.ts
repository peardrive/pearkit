import { describe, expect, it } from 'vitest';
import { tabOpening } from './folderTabsLogic';

describe('tabOpening', () => {
  it('is the tab itself when the tabs start where the page does', () => {
    expect(tabOpening({ x: 40, w: 60 }, 0, null)).toEqual({ start: 40, end: 100 });
    expect(tabOpening({ x: 40, w: 60 }, 25, null)).toEqual({ start: 15, end: 75 });
  });

  it('moves with the row of tabs when something stands before it', () => {
    expect(tabOpening({ x: 0, w: 48 }, 0, { x: 300, w: 150 })).toEqual({ start: 300, end: 348 });
    expect(tabOpening({ x: 102, w: 48 }, 0, { x: 300, w: 150 })).toEqual({ start: 402, end: 450 });
  });

  it('opens nothing past the ends of the row for a tab scrolled out of sight', () => {
    // half out on the left
    expect(tabOpening({ x: 0, w: 48 }, 24, { x: 300, w: 150 })).toEqual({ start: 300, end: 324 });
    // wholly out on the right: an opening of no width at the row's end
    expect(tabOpening({ x: 200, w: 48 }, 0, { x: 300, w: 150 })).toEqual({ start: 450, end: 450 });
  });
});
