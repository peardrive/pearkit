import { describe, expect, it } from 'vitest';
import { chatFeatures, CHAT_ROOM, CHAT_SIDEBAR, typingLine } from './features';

describe('chatFeatures', () => {
  it('is a preset with some switched', () => {
    expect(chatFeatures()).toEqual(CHAT_SIDEBAR);
    expect(chatFeatures({ times: true }).times).toBe(true);
    expect(chatFeatures({ compact: true }, CHAT_ROOM)).toEqual({ ...CHAT_ROOM, compact: true });
  });

  it('opens a message by a hold: there is no other way to its tools (the row under a message is gone)', () => {
    expect(CHAT_SIDEBAR.tools).toBe('held');
    expect(CHAT_ROOM.tools).toBe('held');
    expect(chatFeatures().tools).toBe('held');
    expect(chatFeatures({ compact: true }, CHAT_ROOM).tools).toBe('held');
  });
});

describe('typingLine', () => {
  it('names who is writing', () => {
    expect(typingLine([])).toBe('');
    expect(typingLine(['The owner'])).toBe('The owner is writing…');
    expect(typingLine(['The owner', 'a friend'])).toBe('The owner and a friend are writing…');
    expect(typingLine(['The owner', 'a friend', 'a guest'])).toBe('The owner, a friend and a guest are writing…');
  });
});
