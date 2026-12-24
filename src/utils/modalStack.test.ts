import { describe, expect, it } from 'vitest';
import { EMPTY_MODAL_STACK, dismissed, isPresented, isSettled, requestClose, requestOpen } from './modalStack';

describe('modalStack', () => {
  it('shows the first pop-up straight away', () => {
    const s = requestOpen(EMPTY_MODAL_STACK, 'pill');
    expect(isPresented(s, 'pill')).toBe(true);
    expect(isSettled(s)).toBe(true);
  });
  it('never has two up at once: the second waits for the first to leave the screen', () => {
    let s = requestOpen(EMPTY_MODAL_STACK, 'pill');
    s = requestOpen(s, 'picker');
    expect(isPresented(s, 'pill')).toBe(false);
    expect(isPresented(s, 'picker')).toBe(false);
    expect(isSettled(s)).toBe(false);
    s = dismissed(s, 'pill');
    expect(isPresented(s, 'picker')).toBe(true);
  });
  it('the reaction pill\'s "more": the pill closes and the picker opens in one press', () => {
    let s = requestOpen(EMPTY_MODAL_STACK, 'pill');
    s = requestOpen(requestClose(s, 'pill'), 'picker');
    expect(isPresented(s, 'picker')).toBe(false);
    s = dismissed(s, 'pill');
    expect(isPresented(s, 'picker')).toBe(true);
    expect(s.stack).toEqual(['picker']);
  });
  it('brings the one underneath back when the top closes', () => {
    let s = requestOpen(EMPTY_MODAL_STACK, 'sheet');
    s = dismissed(requestOpen(s, 'menu'), 'sheet');
    s = requestClose(s, 'menu');
    expect(isPresented(s, 'menu')).toBe(false);
    s = dismissed(s, 'menu');
    expect(isPresented(s, 'sheet')).toBe(true);
  });
  it('ends empty and free when everything closes, in any order', () => {
    let s = requestOpen(EMPTY_MODAL_STACK, 'sheet');
    s = dismissed(requestOpen(s, 'menu'), 'sheet');
    s = requestClose(s, 'sheet');
    expect(isPresented(s, 'menu')).toBe(true);
    s = dismissed(requestClose(s, 'menu'), 'menu');
    expect(s).toEqual(EMPTY_MODAL_STACK);
  });
  it('ignores a dismissal it was not waiting for, and repeats', () => {
    let s = requestOpen(EMPTY_MODAL_STACK, 'a');
    expect(dismissed(s, 'a')).toBe(s);
    expect(dismissed(s, 'b')).toBe(s);
    expect(requestOpen(s, 'a')).toBe(s);
    s = requestClose(s, 'a');
    expect(isSettled(s)).toBe(false);
    expect(requestClose(s, 'a')).toBe(s);
  });
  it('reopening while closing brings it back after the dismissal', () => {
    let s = requestOpen(EMPTY_MODAL_STACK, 'a');
    s = requestOpen(requestClose(s, 'a'), 'a');
    s = dismissed(s, 'a');
    expect(isPresented(s, 'a')).toBe(true);
  });
});
