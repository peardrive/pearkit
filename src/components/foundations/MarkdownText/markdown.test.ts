import { describe, expect, test } from 'vitest';

import { joinLines, parseInline, parseMarkdown, plainText, safeHref } from './markdown';

describe('blocks', () => {
  test('a paragraph; a blank line starts another; one line break inside is kept', () => {
    expect(parseMarkdown('one\ntwo\n\nthree')).toEqual([
      { type: 'paragraph', children: [{ type: 'text', text: 'one\ntwo' }] },
      { type: 'paragraph', children: [{ type: 'text', text: 'three' }] },
    ]);
  });

  test('headings # to ###; deeper ones become ###', () => {
    expect(parseMarkdown('# One\n## Two\n### Three\n#### Four')).toEqual([
      { type: 'heading', level: 1, children: [{ type: 'text', text: 'One' }] },
      { type: 'heading', level: 2, children: [{ type: 'text', text: 'Two' }] },
      { type: 'heading', level: 3, children: [{ type: 'text', text: 'Three' }] },
      { type: 'heading', level: 3, children: [{ type: 'text', text: 'Four' }] },
    ]);
  });

  test('a # without a space is not a heading', () => {
    expect(parseMarkdown('#hashtag')[0]).toEqual({ type: 'paragraph', children: [{ type: 'text', text: '#hashtag' }] });
  });

  test('a fenced code block keeps its lines as they are, with the language', () => {
    expect(parseMarkdown('before\n```ts\nconst a = **1**;\n\n  indented\n```\nafter')).toEqual([
      { type: 'paragraph', children: [{ type: 'text', text: 'before' }] },
      { type: 'code', lang: 'ts', text: 'const a = **1**;\n\n  indented' },
      { type: 'paragraph', children: [{ type: 'text', text: 'after' }] },
    ]);
  });

  // Sam, 2026-11-30 (debug note 13-50-18): copied code must be the exact code. A fence the reader missed became a
  // paragraph, where * _ and \ are formatting, so the shown and copied command changed.
  test('every fence form is code, and the code comes out character for character', () => {
    const cmd =
      'cd /Users/sam/Anjou/leaf-note && /opt/homebrew/bin/node ../_publishing/lessons/check.mjs leaf-note --platform ios';
    expect(parseMarkdown('```\n' + cmd + '\n```')).toEqual([{ type: 'code', lang: undefined, text: cmd }]);
    const tricky = 'rm -rf build/*_tmp && echo \\*done\\* `date` # **not bold**';
    expect(parseMarkdown('```bash title="clean"\n' + tricky + '\n```')).toEqual([
      { type: 'code', lang: 'bash', text: tricky },
    ]);
    expect(parseMarkdown('~~~sh\n' + tricky + '\n~~~')).toEqual([{ type: 'code', lang: 'sh', text: tricky }]);
    // a longer fence holds a shorter one inside it, as Markdown about Markdown does
    expect(parseMarkdown('````md\n```\ninner\n```\n````')).toEqual([
      { type: 'code', lang: 'md', text: '```\ninner\n```' },
    ]);
  });

  test('a fence indented under a list item loses that indent only', () => {
    expect(parseMarkdown('   ```\n   a\n     b\n   ```')).toEqual([{ type: 'code', lang: undefined, text: 'a\n  b' }]);
  });

  test('a fence without a language, and one never closed, still make a code block', () => {
    expect(parseMarkdown('```\nx\n```')).toEqual([{ type: 'code', lang: undefined, text: 'x' }]);
    expect(parseMarkdown('```\nx\ny')).toEqual([{ type: 'code', lang: undefined, text: 'x\ny' }]);
  });

  test('a bulleted list from -, * or +; an indented line goes on with its item', () => {
    expect(parseMarkdown('- one\n* two\n  more\n+ three')).toEqual([
      {
        type: 'list',
        ordered: false,
        start: 1,
        items: [
          [{ type: 'text', text: 'one' }],
          [{ type: 'text', text: 'two\nmore' }],
          [{ type: 'text', text: 'three' }],
        ],
      },
    ]);
  });

  test('a numbered list starts at the first number', () => {
    expect(parseMarkdown('3. three\n4. four')).toEqual([
      {
        type: 'list',
        ordered: true,
        start: 3,
        items: [[{ type: 'text', text: 'three' }], [{ type: 'text', text: 'four' }]],
      },
    ]);
  });

  test('a bulleted list and a numbered one are two lists', () => {
    const blocks = parseMarkdown('- a\n1. b');
    expect(blocks.map((b) => b.type === 'list' && b.ordered)).toEqual([false, true]);
  });

  test('a quote holds blocks of its own', () => {
    expect(parseMarkdown('> # Title\n> words\n>\n> - item')).toEqual([
      {
        type: 'quote',
        children: [
          { type: 'heading', level: 1, children: [{ type: 'text', text: 'Title' }] },
          { type: 'paragraph', children: [{ type: 'text', text: 'words' }] },
          { type: 'list', ordered: false, start: 1, items: [[{ type: 'text', text: 'item' }]] },
        ],
      },
    ]);
  });

  test('a horizontal rule from ---, *** or ___', () => {
    expect(parseMarkdown('a\n---\n***\n___\nb').map((b) => b.type)).toEqual([
      'paragraph',
      'hr',
      'hr',
      'hr',
      'paragraph',
    ]);
  });

  test('windows line endings read the same', () => {
    expect(parseMarkdown('a\r\n\r\nb')).toEqual(parseMarkdown('a\n\nb'));
  });
});

describe('inline', () => {
  test('bold with ** or __', () => {
    expect(parseInline('a **b** c __d__')).toEqual([
      { type: 'text', text: 'a ' },
      { type: 'bold', children: [{ type: 'text', text: 'b' }] },
      { type: 'text', text: ' c ' },
      { type: 'bold', children: [{ type: 'text', text: 'd' }] },
    ]);
  });

  test('italic with * or _', () => {
    expect(parseInline('*a* and _b_')).toEqual([
      { type: 'italic', children: [{ type: 'text', text: 'a' }] },
      { type: 'text', text: ' and ' },
      { type: 'italic', children: [{ type: 'text', text: 'b' }] },
    ]);
  });

  test('an underscore inside a word is a letter, not a mark', () => {
    expect(parseInline('snake_case_name')).toEqual([{ type: 'text', text: 'snake_case_name' }]);
  });

  test('bold and italic nest', () => {
    expect(parseInline('**bold *and italic***')).toEqual([
      {
        type: 'bold',
        children: [
          { type: 'text', text: 'bold ' },
          { type: 'italic', children: [{ type: 'text', text: 'and italic' }] },
        ],
      },
    ]);
    expect(parseInline('*italic **and bold***')).toEqual([
      {
        type: 'italic',
        children: [
          { type: 'text', text: 'italic ' },
          { type: 'bold', children: [{ type: 'text', text: 'and bold' }] },
        ],
      },
    ]);
  });

  test('inline code keeps its marks and is not read further', () => {
    expect(parseInline('run `npm **run** x` now')).toEqual([
      { type: 'text', text: 'run ' },
      { type: 'code', text: 'npm **run** x' },
      { type: 'text', text: ' now' },
    ]);
  });

  test('a mark that never closes is plain text', () => {
    expect(parseInline('2 * 3 and `tick')).toEqual([{ type: 'text', text: '2 * 3 and `tick' }]);
    expect(parseInline('**loud')).toEqual([{ type: 'text', text: '**loud' }]);
  });

  test('a link, with marks inside its words', () => {
    expect(parseInline('see [the **docs**](https://peardrive.com/docs?a=1) here')).toEqual([
      { type: 'text', text: 'see ' },
      {
        type: 'link',
        href: 'https://peardrive.com/docs?a=1',
        children: [
          { type: 'text', text: 'the ' },
          { type: 'bold', children: [{ type: 'text', text: 'docs' }] },
        ],
      },
      { type: 'text', text: ' here' },
    ]);
  });

  test('brackets that are not a link stay as written', () => {
    expect(parseInline('[not a link] and [no](url with space)')).toEqual([
      { type: 'text', text: '[not a link] and [no](url with space)' },
    ]);
  });

  test('only the schemes a person expects become links', () => {
    expect(safeHref('https://peardrive.com/x?y=1')).toBe('https://peardrive.com/x?y=1');
    expect(safeHref('HTTP://PEARDRIVE.COM')).toBe('HTTP://PEARDRIVE.COM');
    expect(safeHref('mailto:sam@peardrive.com')).toBe('mailto:sam@peardrive.com');
    expect(safeHref('tel:+15551234')).toBe('tel:+15551234');
    // no scheme: relative, root-relative, protocol-relative, a fragment — nothing that can run
    expect(safeHref('/docs/editing')).toBe('/docs/editing');
    expect(safeHref('//peardrive.com/x')).toBe('//peardrive.com/x');
    expect(safeHref('#details')).toBe('#details');
  });

  test('a link that could run stays as words', () => {
    for (const bad of [
      'javascript:alert(1)',
      'JaVaScRiPt:alert(1)',
      ' javascript:alert(1)',
      'java\nscript:alert(1)',
      'java\tscript:alert(1)',
      'data:text/html,<script>alert(1)</script>',
      'file:///etc/passwd',
      'intent://x#Intent;scheme=https;end',
      'vbscript:msgbox(1)',
      'blob:https://peardrive.com/x',
    ]) {
      expect(safeHref(bad)).toBeNull();
      expect(parseInline(`[tap](${bad.replace(/\s/g, '')})`)).toEqual([
        { type: 'text', text: `[tap](${bad.replace(/\s/g, '')})` },
      ]);
    }
    expect(safeHref('')).toBeNull();
    expect(safeHref(null)).toBeNull();
  });

  test('a backslash escapes a mark', () => {
    expect(parseInline('\\*not italic\\* and \\`not code\\`')).toEqual([
      { type: 'text', text: '*not italic* and `not code`' },
    ]);
  });

  test('a mark inside a code span does not close an outer one', () => {
    expect(parseInline('**a `*` b**')).toEqual([
      {
        type: 'bold',
        children: [
          { type: 'text', text: 'a ' },
          { type: 'code', text: '*' },
          { type: 'text', text: ' b' },
        ],
      },
    ]);
  });
});

describe('plainText', () => {
  test('takes every mark off', () => {
    expect(plainText('# Hi **there**\n\n- `a`\n- [b](x)\n\n> *q*\n\n---\n\n```\ncode\n```')).toBe(
      'Hi there\na\nb\nq\ncode',
    );
  });
});

test('takes a missing text as empty (a message with only an attachment)', () => {
  expect(parseMarkdown(undefined)).toEqual([]);
  expect(parseMarkdown(null)).toEqual([]);
  expect(plainText(undefined)).toBe('');
});

describe('soft line ends (a document wrapped at a column)', () => {
  const doc =
    'Every app keeps what it shares in one space. The files in it reach\nevery device that joined.\n\n- one\n  goes on\n- two\n\n> A quote,\n> over two lines.';
  test('a message keeps its line ends: that is the default', () => {
    expect(parseMarkdown('first\nsecond')).toEqual([
      { type: 'paragraph', children: [{ type: 'text', text: 'first\nsecond' }] },
    ]);
    expect(joinLines(['a', 'b'])).toBe('a\nb');
  });
  test('asked for, a line end inside a paragraph, a list item or a quote reads as a space', () => {
    const blocks = parseMarkdown(doc, { softBreaks: true });
    expect(blocks[0]).toEqual({
      type: 'paragraph',
      children: [
        {
          type: 'text',
          text: 'Every app keeps what it shares in one space. The files in it reach every device that joined.',
        },
      ],
    });
    expect(blocks[1]).toMatchObject({
      type: 'list',
      items: [[{ type: 'text', text: 'one goes on' }], [{ type: 'text', text: 'two' }]],
    });
    expect(blocks[2]).toEqual({
      type: 'quote',
      children: [{ type: 'paragraph', children: [{ type: 'text', text: 'A quote, over two lines.' }] }],
    });
  });
  test('two spaces or a backslash at the end of a line still break it', () => {
    expect(joinLines(['12 Rue Haute  ', 'Angers\\', 'France'], true)).toBe('12 Rue Haute\nAngers\nFrance');
    // the last line's ending is no break: there is nothing after it
    expect(joinLines(['one', 'two  '], true)).toBe('one two');
  });
  test('code between fences is never run together', () => {
    expect(parseMarkdown('```\na\nb\n```', { softBreaks: true })).toEqual([
      { type: 'code', lang: undefined, text: 'a\nb' },
    ]);
  });
});
