import { describe, expect, it } from 'vitest';
import {
  askWords,
  detailsTop,
  everyEmoji,
  gaveEmoji,
  heldActs,
  heldPlace,
  heldWords,
  HELD_MIN_WIDTH,
  HELD_QUICK,
  HELD_TOP,
  phraseOf,
  quickEmoji,
  stepParts,
  tookWords,
  whenWords,
  workWords,
} from './heldLogic';
import { showReaction } from '@/components/conversation/EmojiReactions/reactionsLogic';
import type { ChatMessage, ChatStep } from './types';

// emoji-ok: reaction content (the whole file: the emoji are the data under test)

const AT = new Date(2026, 11, 20, 14, 41, 0).getTime();
const message = (more: Partial<ChatMessage> = {}): ChatMessage => ({
  id: 'm',
  author: { id: 'a', name: 'A friend' },
  ts: AT,
  text: 'Words',
  ...more,
});
const step = (text: string, after: number, more: Partial<ChatStep> = {}): ChatStep => ({
  id: `${after}`,
  ts: AT - 48_000 + after * 1000,
  text,
  ...more,
});

describe('phraseOf', () => {
  it('says what an agent is doing in a few words', () => {
    expect(phraseOf(null)).toBe('Thinking');
    expect(phraseOf('started')).toBe('Thinking');
    expect(phraseOf('Read: src/app.ts')).toBe('Reading');
    expect(phraseOf('allowed Bash: npm test')).toBe('Running tests');
    expect(phraseOf('allowed (auto) Bash: npx tsc --noEmit')).toBe('Building');
    expect(phraseOf('Bash: ls')).toBe('Running a command');
    expect(phraseOf('Edit: src/app.ts')).toBe('Writing');
    expect(phraseOf('WebFetch: https://example.com')).toBe('Browsing the web');
    expect(phraseOf('TodoWrite: three things')).toBe('Planning');
    expect(phraseOf('asks for Bash')).toBe('Waiting for you');
    expect(phraseOf('Something else entirely')).toBe('Working');
  });
});

describe('askWords', () => {
  it('asks in the words of what would happen', () => {
    expect(askWords('Bash')).toBe('Run a command?');
    expect(askWords('Edit')).toBe('Change a file?');
    expect(askWords('WebFetch')).toBe('Open a web page?');
    expect(askWords('Read')).toBe('Read a file?');
    expect(askWords('Deploy')).toBe('Use Deploy?');
    expect(askWords(null)).toBe('Go ahead?');
  });
});

describe('the words of a held message', () => {
  const steps = [step('Read: a.ts', 0), step('Bash: npm test', 12), step('Edit: a.ts', 30)];

  it('says how long the work took', () => {
    expect(tookWords(steps, AT)).toBe('48 s');
    expect(tookWords([step('Read: a.ts', 0)], AT + 150_000)).toBe('3 min');
    expect(tookWords([], AT)).toBe('');
    expect(tookWords(undefined, AT)).toBe('');
  });

  it('says when, nearest first', () => {
    expect(whenWords(AT, AT + 60_000)).toMatch(/^Today /);
    expect(whenWords(AT - 86_400_000, AT)).toMatch(/^Yesterday /);
    expect(whenWords(AT - 3 * 86_400_000, AT)).not.toMatch(/^(Today|Yesterday)/);
    expect(whenWords(AT - 30 * 86_400_000, AT)).toMatch(/, /);
  });

  it('puts the work after the time, only where there was work', () => {
    expect(heldWords(AT, steps, AT)).toMatch(/^Today .+ · worked 48 s$/);
    expect(heldWords(AT, undefined, AT)).toMatch(/^Today [^·]+$/);
    expect(workWords(steps, AT)).toBe('Thought for 48 s · 3 steps');
    expect(workWords([step('Read: a.ts', 47)], AT)).toBe('Thought for 1 s · 1 step');
    expect(workWords([], AT)).toBe('');
  });

  it('splits a step for its line', () => {
    const first = steps[0]!.ts;
    expect(stepParts(steps[1]!, first)).toEqual({ at: '+12s', tool: 'Bash', what: 'npm test' });
    expect(stepParts(step('Thinking about it', 200), first)).toEqual({
      at: '+3m',
      tool: 'Step',
      what: 'Thinking about it',
    });
    expect(stepParts(step('Run npm test', 5, { kind: 'ask', status: 'allowed', by: 'Guy' }), first)).toEqual({
      at: '+5s',
      tool: 'Asked',
      what: 'Run npm test (allowed by Guy)',
    });
    expect(stepParts(step('Run rm', 5, { kind: 'ask' }), first).what).toBe('Run rm (no answer)');
  });
});

describe('the emoji of a held message', () => {
  it("puts seven on the one line, the person's own first, each once", () => {
    const quick = quickEmoji(['🎉', '❤️', '🎉']);
    expect(quick).toHaveLength(HELD_QUICK);
    expect(showReaction(quick[0]!)).toBe('🎉');
    expect(new Set(quick.map(showReaction)).size).toBe(HELD_QUICK);
    expect(quickEmoji()).toHaveLength(HELD_QUICK);
    expect(quickEmoji([], 3)).toHaveLength(3);
  });

  it("lists every emoji once, the person's own first", () => {
    const all = everyEmoji(['🎉']);
    expect(all[0]).toBe('🎉');
    expect(new Set(all).size).toBe(all.length);
    expect(all.length).toBeGreaterThan(100);
  });

  it('knows the ones I gave, a heart in any spelling', () => {
    const m = message({
      reactions: [
        { emoji: '+', count: 2, mine: true },
        { emoji: '🎉', count: 1 },
      ],
    });
    expect(gaveEmoji(m, '❤️')).toBe(true);
    expect(gaveEmoji(m, '+')).toBe(true);
    expect(gaveEmoji(m, '🎉')).toBe(false);
  });
});

describe('heldActs', () => {
  it('lists Reply, Copy, Details, Delete, in that order, and only what is allowed', () => {
    expect(heldActs(message(), { reply: true, forMe: true })).toEqual(['reply', 'copy', 'details', 'delete']);
    expect(heldActs(message(), {})).toEqual(['copy', 'details']);
    expect(heldActs(message({ text: '' }), { reply: true })).toEqual(['reply', 'details']);
  });

  it('asks before it deletes: two kinds, or one', () => {
    expect(heldActs(message(), { forMe: true, forEveryone: true }, true)).toEqual(['for-me', 'for-everyone', 'keep']);
    expect(heldActs(message(), { forMe: true }, true)).toEqual(['for-me', 'keep']);
    expect(heldActs(message(), { deleteOne: true }, true)).toEqual(['delete-one', 'keep']);
  });

  it('keeps Reply only on a message removed or lost, and no Delete while it is sending', () => {
    expect(heldActs(message({ redacted: true }), { reply: true, forMe: true })).toEqual(['reply']);
    expect(heldActs(message({ lost: true }), { reply: true, forMe: true }, true)).toEqual(['reply']);
    expect(heldActs(message({ pending: true }), { reply: true, forMe: true })).toEqual(['reply', 'copy', 'details']);
  });
});

describe('heldPlace', () => {
  const window = { width: 390, height: 844 };

  it('leaves the message where it was when everything fits', () => {
    const p = heldPlace({ rect: { x: 8, y: 300, width: 200, height: 60 }, window, over: 26, height: 360 });
    expect(p.top).toBe(274);
    expect(p.left).toBe(8);
    expect(p.right).toBeUndefined();
    expect(p.width).toBe(HELD_MIN_WIDTH);
  });

  it('moves it up only as far as it takes to stay above the way back', () => {
    const p = heldPlace({
      rect: { x: 8, y: 700, width: 200, height: 60 },
      window,
      touch: true,
      floor: 770,
      over: 26,
      height: 360,
    });
    expect(p.top + 360).toBeLessThanOrEqual(760);
    expect(p.top).toBe(400);
  });

  it('keeps my message on its right edge', () => {
    const p = heldPlace({ rect: { x: 182, y: 300, width: 200, height: 60 }, mine: true, window, height: 360 });
    expect(p.right).toBe(8);
    expect(p.left).toBeUndefined();
  });

  it('never leaves the screen: a long message gets a frame, a narrow screen a narrower column', () => {
    const p = heldPlace({
      rect: { x: 8, y: -400, width: 300, height: 2000 },
      window: { width: 320, height: 600 },
      touch: true,
      floor: 520,
      height: 2300,
    });
    expect(p.top).toBe(56);
    expect(p.max).toBe(510 - 56);
    expect(p.width).toBe(296);
    expect(p.left).toBe(8);
  });

  it('stays above the keyboard', () => {
    const p = heldPlace({
      rect: { x: 8, y: 500, width: 200, height: 60 },
      window,
      inset: 300,
      height: 300,
    });
    expect(p.top + 300).toBeLessThanOrEqual(844 - 300 - 10);
  });
});

// issue 91 (2026-12-31): the Details page stands in a full-screen modal drawn under the status bar. With 20 from the
// top and nothing else, the author's line was under the clock on Android and beside the camera on an iPhone.
describe('detailsTop', () => {
  it('starts 20 under what the app says the status area takes', () => {
    expect(detailsTop(47, 'ios')).toBe(67);
    expect(detailsTop(0, 'android', 40)).toBe(20);
    expect(detailsTop(-4, 'ios')).toBe(20);
  });
  it('is never 20 alone on a phone when the app says nothing', () => {
    expect(detailsTop(undefined, 'android', 40)).toBe(60);
    expect(detailsTop(undefined, 'android', null)).toBe(44);
    expect(detailsTop(undefined, 'ios')).toBe(20 + HELD_TOP);
  });
  it('asks the device on the web, or takes the length it is given', () => {
    expect(detailsTop(undefined, 'web')).toBe('calc(20px + env(safe-area-inset-top, 0px))');
    expect(detailsTop('12px', 'web')).toBe('calc(20px + 12px)');
  });
});
