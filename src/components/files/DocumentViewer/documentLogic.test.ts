/** The document viewer's rules: which files are read as words, how much of one, and what is said when it fails. */
import { describe, expect, it } from 'vitest';
import {
  DOCUMENT_MAX_BYTES,
  NotTextError,
  PAGE_FRAME_POLICY,
  PAGE_POLICY,
  pageFrame,
  pageKey,
  pageLinkAllowed,
  readPageMessage,
  documentFailure,
  documentKindOf,
  pageSource,
  readDocument,
} from './documentLogic';

const answer = (body: string | Uint8Array, status = 200) => {
  const bytes = typeof body === 'string' ? new TextEncoder().encode(body) : body;
  return {
    ok: status >= 200 && status < 300,
    status,
    arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer,
    text: async () => new TextDecoder().decode(bytes),
  };
};

describe('a shared web page', () => {
  it('opens as a page, by its name or its type', () => {
    for (const name of ['proposals.html', 'INDEX.HTM']) expect(documentKindOf({ name })).toBe('page');
    expect(documentKindOf({ name: 'x', mime: 'text/html; charset=utf-8' })).toBe('page');
    expect(documentKindOf({ name: 'page.html.txt' })).toBe('text');
  });
  it('is shut in: its policy comes first and lets nothing in from the network', () => {
    const src = pageSource('<script src="https://evil.example/x.js"></script><p>hi</p>');
    expect(src.startsWith('<meta http-equiv="Content-Security-Policy"')).toBe(true);
    expect(src.endsWith('<p>hi</p>')).toBe(true);
    expect(PAGE_POLICY).toContain("default-src 'none'");
    expect(PAGE_POLICY).toContain("form-action 'none'");
    expect(PAGE_POLICY).not.toMatch(/https?:|\*|connect-src/);
  });
});

describe('which files open as a document', () => {
  it('Markdown by its name, whatever type it was given', () => {
    expect(documentKindOf({ name: 'app-spaces-standard.md', mime: 'application/octet-stream' })).toBe('markdown');
    expect(documentKindOf({ name: 'NOTES.MARKDOWN' })).toBe('markdown');
    expect(documentKindOf({ name: 'note', mime: 'text/markdown; charset=utf-8' })).toBe('markdown');
  });
  it('text, code and logs as plain text', () => {
    for (const name of [
      'sync-trace.log',
      'speeds.csv',
      'package.json',
      'room.js',
      'notes.txt',
      'config.yaml',
      'README',
      'Makefile',
    ])
      expect(documentKindOf({ name })).toBe('text');
    expect(documentKindOf({ name: 'x', mime: 'text/plain' })).toBe('text');
    expect(documentKindOf({ name: 'x', mime: 'application/json' })).toBe('text');
  });
  it('nothing else: pictures, film, archives and a pdf are not words', () => {
    for (const [name, mime] of [
      ['a.png', 'image/png'],
      ['a.mp4', 'video/mp4'],
      ['a.zip', 'application/zip'],
      ['a.pdf', 'application/pdf'],
      ['.gitignore', undefined],
      ['noext', undefined],
    ] as const)
      expect(documentKindOf({ name, mime })).toBeNull();
  });
});

describe('reading a document', () => {
  it('asks for the start of the file and gives its words', async () => {
    const asked: Record<string, string>[] = [];
    const doc = await readDocument('/api/file/abc/plan.md', {
      fetchImpl: async (_u, init) => {
        asked.push(init?.headers ?? {});
        return answer('﻿# Plan\r\n\r\ncafé\r\n');
      },
    });
    expect(doc).toEqual({ text: '# Plan\n\ncafé\n', cut: false });
    expect(asked[0]?.Range).toBe(`bytes=0-${DOCUMENT_MAX_BYTES - 1}`);
  });
  it('shows the start of a long one and says it is cut, never half a letter', async () => {
    // the server ignored the range: everything came
    const long = await readDocument('x', { maxBytes: 5, fetchImpl: async () => answer('abcdé-more') });
    expect(long).toEqual({ text: 'abcd', cut: true });
    // the server sent the range: the size says there is more
    const ranged = await readDocument('x', { maxBytes: 4, size: 900, fetchImpl: async () => answer('abcd', 206) });
    expect(ranged).toEqual({ text: 'abcd', cut: true });
    expect((await readDocument('x', { size: 4, fetchImpl: async () => answer('abcd') })).cut).toBe(false);
  });
  it('refuses a file that is not words', async () => {
    await expect(
      readDocument('x', { fetchImpl: async () => answer(new Uint8Array([80, 75, 3, 4, 0, 0, 1])) }),
    ).rejects.toBeInstanceOf(NotTextError);
  });
  it("says why in a person's words, the app's own where it has them", async () => {
    await expect(readDocument('x', { fetchImpl: async () => answer('', 404) })).rejects.toThrow(
      'The file was not found.',
    );
    await expect(
      readDocument('x', {
        fetchImpl: async () => answer('gone here', 404),
        failureText: (status, body) => `${status}: ${body}`,
      }),
    ).rejects.toThrow('404: gone here');
    await expect(
      readDocument('x', {
        fetchImpl: async () => {
          throw new TypeError('Failed to fetch');
        },
      }),
    ).rejects.toThrow('Could not reach the file.');
    expect(documentFailure(410)).toBe('The file has been removed.');
    expect(documentFailure(500)).toBe('Could not open it (500).');
  });
});

describe('a page in its frame', () => {
  it('sits in a frame of ours that lets no frame go anywhere', () => {
    expect(PAGE_FRAME_POLICY).toContain("frame-src 'none'");
    expect(PAGE_FRAME_POLICY).toContain("default-src 'none'");
    const frame = pageFrame('<p title="a &amp; b">"hi"</p>', 'k1');
    expect(frame.indexOf('Content-Security-Policy')).toBeLessThan(frame.indexOf('<iframe'));
    expect(frame).toContain('sandbox="allow-scripts"');
    // the page is carried whole inside one attribute: its own quotes cannot end it
    const carried = /srcdoc="([^"]*)"/.exec(frame)![1]!;
    expect(carried.replace(/&quot;/g, '"').replace(/&amp;/g, '&')).toBe(
      pageSource('<p title="a &amp; b">"hi"</p>', 'k1'),
    );
  });
  it('a key is letters and digits, and a new one each time', () => {
    expect(pageKey()).toMatch(/^[a-z0-9]{12,}$/);
    expect(pageKey()).not.toBe(pageKey());
    // a key that is not one cannot write itself into the page
    expect(pageSource('', '";alert(1);"')).toContain('var K="alert1";');
  });
  it('hears only its own page, and only what it knows', () => {
    expect(readPageMessage({ pearkitPage: 'k1', open: 'https://example.com/a' }, 'k1')).toEqual({
      open: 'https://example.com/a',
    });
    expect(readPageMessage({ pearkitPage: 'k1', left: true }, 'k1')).toEqual({ left: true });
    expect(readPageMessage({ pearkitPage: 'other', left: true }, 'k1')).toBeNull();
    expect(readPageMessage({ pearkitPage: 'k1', open: 'javascript:alert(1)' }, 'k1')).toBeNull();
    expect(readPageMessage('left', 'k1')).toBeNull();
    expect(readPageMessage(null, 'k1')).toBeNull();
  });
  it('hands on links to the web and mail, nothing else', () => {
    for (const url of ['https://example.com', 'HTTP://example.com/x', 'mailto:a@example.com'])
      expect(pageLinkAllowed(url)).toBe(true);
    for (const url of [
      'javascript:alert(1)',
      'file:///etc/passwd',
      'pearcore://join/abc',
      'data:text/html,x',
      '',
      7,
      null,
    ])
      expect(pageLinkAllowed(url)).toBe(false);
  });
});
