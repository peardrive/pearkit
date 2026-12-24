import { describe, expect, it } from 'vitest';
import { aboutLine, addRef, hasRef, parseRef, removeRef, withAbout, type ChatRef } from './refsLogic';

const icon: ChatRef = { subject: 'pearkit:icon/group', kind: 'icon', label: 'group' };
const clip: ChatRef = {
  subject: 'pearcast:clip/7#t=41,58',
  kind: 'clip',
  label: '0:41 to 0:58',
  detail: 'Hearing, take 2',
};

describe('the references waiting above the field', () => {
  it('adds each thing once, in order, and takes one out', () => {
    const a = addRef(addRef([], icon), clip);
    expect(addRef(a, { ...icon, label: 'again' })).toEqual([icon, clip]);
    expect(removeRef(a, icon.subject)).toEqual([clip]);
    expect(hasRef(a, clip.subject)).toBe(true);
    expect(hasRef(undefined, clip.subject)).toBe(false);
  });
});

describe('parseRef', () => {
  it('reads a reference back from a drag', () => {
    expect(parseRef(JSON.stringify(clip))).toEqual(clip);
    expect(parseRef(JSON.stringify({ subject: 's', label: 'l' }))).toEqual({ subject: 's', kind: 'thing', label: 'l' });
  });

  it('refuses anything else', () => {
    expect(parseRef('')).toBeNull();
    expect(parseRef('not json')).toBeNull();
    expect(parseRef('null')).toBeNull();
    expect(parseRef(JSON.stringify({ label: 'no subject' }))).toBeNull();
    expect(parseRef(JSON.stringify({ subject: 's', label: 3 }))).toBeNull();
  });
});

describe('what the agent reads', () => {
  it('puts one About line per reference before the words', () => {
    expect(aboutLine(icon)).toBe('[About: the icon "group"]');
    expect(withAbout('Make it rounder.', [icon, clip])).toBe(
      '[About: the icon "group"]\n[About: the clip "0:41 to 0:58", Hearing, take 2]\nMake it rounder.',
    );
    expect(withAbout('Hello', [])).toBe('Hello');
  });

  it("takes the app's own words for a line", () => {
    expect(withAbout('Hi', [icon], (r) => `[About: the icon "${r.label}" (get_icon reads it)]`)).toBe(
      '[About: the icon "group" (get_icon reads it)]\nHi',
    );
  });
});
