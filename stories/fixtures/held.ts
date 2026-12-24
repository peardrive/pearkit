/** Messages for the stories of the held view (`HeldMessage`, `MessageDetails`, `WorkLine`). Not part of the library. */
import type { ChatAuthor, ChatMessage, ChatStep } from '@/components/conversation/Chat/types';

export const ME: ChatAuthor = { id: 'me', name: 'Sam' };
export const ANA: ChatAuthor = { id: 'ana', name: 'Ana' };
export const PEAR: ChatAuthor = { id: 'pear', name: 'Pear', agent: true };

const at = new Date();
at.setHours(14, 41, 0, 0);
/** Today, 2:41 PM. */
export const AT = at.getTime();

const step = (after: number, text: string, more: Partial<ChatStep> = {}): ChatStep => ({
  id: `s${after}`,
  ts: AT - 48_000 + after * 1000,
  text,
  ...more,
});

/** What the agent did on the way to its answer: eleven steps, one of them asked for. */
export const STEPS: ChatStep[] = [
  step(0, 'Read: src/components/layout/ResizeHandle/ResizeHandle.tsx'),
  step(3, 'Grep: bg-white'),
  step(6, 'Read: src/theme/tokens.ts'),
  step(9, 'Edit: src/components/layout/ResizeHandle/ResizeHandle.tsx'),
  step(14, 'Run the tests', { kind: 'ask', status: 'allowed', by: 'Sam' }),
  step(21, 'allowed Bash: npx vitest run ResizeHandle'),
  step(30, 'Read: src/components/layout/ResizeHandle/ResizeHandle.stories.tsx'),
  step(34, 'Edit: src/components/layout/ResizeHandle/ResizeHandle.stories.tsx'),
  step(39, 'allowed (auto) Bash: npx tsc --noEmit'),
  step(44, 'WebFetch: https://peardrive.github.io/pearkit'),
  step(47, 'Wrote the answer'),
];

export const ANSWER: ChatMessage = {
  id: 'answer',
  author: PEAR,
  ts: AT,
  text: "The drag bar now takes the **overlay** colour, so it shows on the light theme too.\n\nTo check it:\n\n```sh\nnpm run storybook\n```\n\nMore in [the handle's story](https://peardrive.github.io/pearkit).",
  steps: STEPS,
  reactions: [
    { emoji: '+', count: 2, mine: true }, // emoji-ok: reaction content
    { emoji: '🎉', count: 1 }, // emoji-ok: reaction content
  ],
};

export const THEIRS: ChatMessage = {
  id: 'theirs',
  author: ANA,
  ts: AT - 4 * 60_000,
  text: 'One thing: it disappears on the light theme.',
};

export const MINE: ChatMessage = {
  id: 'mine',
  author: ME,
  ts: AT - 2 * 60_000,
  text: 'Good catch. It should use the overlay colour, not white.',
  re: ['theirs'],
};

export const REMOVED: ChatMessage = { id: 'removed', author: ANA, ts: AT - 60_000, text: '', redacted: true };

export const LONG: ChatMessage = {
  id: 'long',
  author: PEAR,
  ts: AT,
  text: Array.from(
    { length: 28 },
    (_, i) => `Paragraph ${i + 1} of a long answer: more than the screen holds, so it scrolls inside its own frame.`,
  ).join('\n\n'),
};
