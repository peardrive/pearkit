import { describe, expect, it } from 'vitest';
import { appendSpoken, levelFromSamples, voiceButtonLabel, voiceErrorWords } from './voiceLogic';

describe('appendSpoken', () => {
  it('fills an empty field', () => {
    expect(appendSpoken('', '  hello there ')).toBe('hello there');
    expect(appendSpoken('   ', 'hi')).toBe('hi');
  });
  it('adds after what is written, one space between', () => {
    expect(appendSpoken('Look at', 'the avatar')).toBe('Look at the avatar');
    expect(appendSpoken('Look at ', 'the avatar')).toBe('Look at the avatar');
    expect(appendSpoken('Line one\n', 'line two')).toBe('Line one\nline two');
  });
  it('keeps the field when nothing was said', () => {
    expect(appendSpoken('draft', '   ')).toBe('draft');
    expect(appendSpoken('draft', undefined as unknown as string)).toBe('draft');
  });
});

describe('voiceErrorWords', () => {
  it('says a refused microphone in words', () => {
    expect(voiceErrorWords('NotAllowedError: Permission denied')).toMatch(/refused/);
    expect(voiceErrorWords({ name: 'NotAllowedError', message: 'x' })).toMatch(/refused/);
  });
  it('knows a missing and a busy microphone', () => {
    expect(voiceErrorWords('NotFoundError: Requested device not found')).toMatch(/No microphone/);
    expect(voiceErrorWords('NotReadableError: Could not start audio source')).toMatch(/busy/);
  });
  it('passes an unknown failure through, never swallowed', () => {
    expect(voiceErrorWords(new Error('PPQ said 502'))).toBe('Could not write it down: PPQ said 502');
    expect(voiceErrorWords('')).toBe('Could not write it down. Try again.');
    expect(() => voiceErrorWords(null)).not.toThrow();
  });
});

describe('voiceButtonLabel', () => {
  it('names what a press will do', () => {
    expect(voiceButtonLabel('idle', false)).toBe('Talk instead of typing');
    expect(voiceButtonLabel('recording', false)).toBe('Stop and write it down');
    expect(voiceButtonLabel('error', true)).toBe('Try writing it down again');
  });
});

describe('levelFromSamples', () => {
  it('is 0 for silence and nothing', () => {
    expect(levelFromSamples(new Uint8Array(256).fill(128))).toBe(0);
    expect(levelFromSamples([])).toBe(0);
  });
  it('rises with the voice and stays within 0..1', () => {
    const quiet = Uint8Array.from({ length: 256 }, (_, i) => 128 + (i % 2 ? 3 : -3));
    const loud = Uint8Array.from({ length: 256 }, (_, i) => (i % 2 ? 255 : 0));
    expect(levelFromSamples(quiet)).toBeGreaterThan(0);
    expect(levelFromSamples(loud)).toBeGreaterThan(levelFromSamples(quiet));
    expect(levelFromSamples(loud)).toBeLessThanOrEqual(1);
  });
});
