/**
 * The rules of the document viewer (DocumentViewer), apart from the component so they can be tested without a
 * page: which files can be read as words, how one is fetched (the start of it, when it is long) and what is said
 * when it cannot be.
 */

/**
 * How a file opens as a document: rendered Markdown, a web page shown as the page it is (its code one press away), plain text in a fixed-width
 * face, or not at all.
 */
export type DocumentKind = 'markdown' | 'page' | 'text';

const MARKDOWN = new Set(['md', 'markdown', 'mdown', 'mdx']);
const PAGE = new Set(['html', 'htm']);
const TEXT = new Set([
  'txt',
  'text',
  'log',
  'csv',
  'tsv',
  'json',
  'jsonl',
  'ndjson',
  'yaml',
  'yml',
  'toml',
  'ini',
  'cfg',
  'conf',
  'xml',
  'css',
  'scss',
  'js',
  'mjs',
  'cjs',
  'jsx',
  'ts',
  'tsx',
  'py',
  'rb',
  'go',
  'rs',
  'c',
  'h',
  'cc',
  'cpp',
  'hpp',
  'java',
  'kt',
  'swift',
  'sh',
  'bash',
  'zsh',
  'sql',
  'diff',
  'patch',
  'srt',
  'vtt',
  'tex',
  'plist',
  'gradle',
  'lua',
  'php',
  'pl',
  'r',
  'dart',
  'vue',
  'svelte',
]);
const TEXT_NAMES = new Set([
  'readme',
  'license',
  'licence',
  'changelog',
  'makefile',
  'dockerfile',
  'agents',
  'authors',
  'notice',
  'todo',
]);
const TEXT_TYPES = new Set([
  'application/json',
  'application/xml',
  'application/x-yaml',
  'application/yaml',
  'application/toml',
  'application/javascript',
  'application/x-sh',
  'application/x-ndjson',
  'application/sql',
]);

/** What kind of document a file is, by its name first (a type is often a guess), then its type. `null`: not one. */
export function documentKindOf({ name, mime }: { name?: string | null; mime?: string | null }): DocumentKind | null {
  const base = String(name ?? '')
    .split('/')
    .pop()!
    .toLowerCase();
  const dot = base.lastIndexOf('.');
  const ext = dot > 0 ? base.slice(dot + 1) : '';
  if (MARKDOWN.has(ext)) return 'markdown';
  if (PAGE.has(ext)) return 'page';
  if (TEXT.has(ext)) return 'text';
  if (!ext && TEXT_NAMES.has(base)) return 'text';
  const type = String(mime ?? '')
    .toLowerCase()
    .split(';')[0]!
    .trim();
  if (type === 'text/markdown' || type === 'text/x-markdown') return 'markdown';
  if (type === 'text/html') return 'page';
  if (type.startsWith('text/') || TEXT_TYPES.has(type)) return 'text';
  return null;
}

/** The most of a document that is fetched and drawn: a longer one shows its start, and says so. */
export const DOCUMENT_MAX_BYTES = 400_000;

/** A page is drawn only whole (half a page is a broken page): up to this much; a longer one opens as its code. */
export const PAGE_MAX_BYTES = 5_000_000;

/**
 * What a shared page may do. It is someone else's code, so it runs shut in: its own scripts and styles and what is
 * written into it (data: and blob:), and nothing from the network, so it cannot call the app's own server, load a
 * tracker or send what it shows anywhere. The frame that holds it adds: no access to the app's page, no forms, no
 * pop-ups, no way out of its frame (DocumentViewer, `sandbox`).
 */
export const PAGE_POLICY =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; form-action 'none'; base-uri 'none'; webrtc 'block'";

/**
 * The policy of the frame around the page. A page could otherwise send its own frame to another address, where
 * PAGE_POLICY no longer holds (found in review, 2026-12-23: a page that left could then call the network). A browser
 * checks every address a frame goes to against the `frame-src` of the document that holds the frame, so the page
 * sits in a frame of ours that allows none.
 */
export const PAGE_FRAME_POLICY = `${PAGE_POLICY}; frame-src 'none'`;

/** The name the page's messages to the viewer carry, with the key of this one opening. */
export const PAGE_MESSAGE = 'pearkitPage';

/** What a page's frame tells the viewer: a link to somewhere else was pressed, or the page tried to leave. */
export type PageMessage = { open: string } | { left: true };

/**
 * A link out of a page that the viewer will hand to the app: the web and mail, nothing that runs (`javascript:`),
 * nothing of this device (`file:`), nothing of an app.
 */
export function pageLinkAllowed(url: unknown): url is string {
  return typeof url === 'string' && url.length <= 4000 && /^(https?:\/\/|mailto:)/i.test(url);
}

/** A message from a page's frame, if it is one of this opening's (`key`) and says something the viewer knows. */
export function readPageMessage(data: unknown, key: string): PageMessage | null {
  if (!data || typeof data !== 'object') return null;
  const m = data as Record<string, unknown>;
  if (m[PAGE_MESSAGE] !== key) return null;
  if (m.left === true) return { left: true };
  return pageLinkAllowed(m.open) ? { open: m.open } : null;
}

/** A fresh key for one opening of a page. */
export function pageKey(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
}

const keyText = (key: string): string => JSON.stringify(String(key).replace(/[^a-z0-9]/gi, ''));

/**
 * What is put before the page's own words. A page in a frame has no address of its own, so a link to a place on the
 * same page (`#prices`) was read against the app's address and the app itself opened inside the frame: a black box
 * where the page was (the owner, 2026-12-25: "rather than jumping to that particular area of the page, it just turns
 * black"). Here such a link goes to its place on the page; a link to somewhere else is not followed in the frame but
 * told to the viewer, which hands it to the app. A page that handles its own press is left alone.
 */
export function pageGuard(key: string): string {
  return `<script>(function(){var K=${keyText(key)};
document.addEventListener("click",function(e){if(e.defaultPrevented)return;var t=e.target;var a=t&&t.closest?t.closest("a[href],area[href]"):null;if(!a)return;var h=a.getAttribute("href")||"";e.preventDefault();
if(h.charAt(0)==="#"){var id=h.slice(1);try{id=decodeURIComponent(id)}catch(_){}var to=id?document.getElementById(id)||document.getElementsByName(id)[0]:document.documentElement;try{location.hash=h}catch(_){}if(to&&to.scrollIntoView)to.scrollIntoView();return}
var m={open:String(a.href)};m[${JSON.stringify(PAGE_MESSAGE)}]=K;try{parent.parent.postMessage(m,"*")}catch(_){}},false);
})();</script>`;
}

/** The page as it is handed to its frame: its own words, under PAGE_POLICY (first in the document, so it binds all of it). */
export function pageSource(html: string, key = ''): string {
  return `<meta http-equiv="Content-Security-Policy" content="${PAGE_POLICY}"><meta name="viewport" content="width=device-width, initial-scale=1">${pageGuard(key)}${html}`;
}

const attribute = (text: string): string => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/**
 * What the viewer's frame is given: a frame of ours, and the page in a frame inside it. The outer one lets no frame
 * go anywhere (PAGE_FRAME_POLICY) and tells the viewer when the page tried to leave, so the viewer can put it away.
 */
export function pageFrame(html: string, key: string): string {
  return `<!doctype html><meta http-equiv="Content-Security-Policy" content="${PAGE_FRAME_POLICY}"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;height:100%;overflow:hidden;background:#fff}iframe{display:block;border:0;width:100%;height:100%}</style><iframe id="page" title="page" sandbox="allow-scripts" referrerpolicy="no-referrer" srcdoc="${attribute(pageSource(html, key))}"></iframe><script>(function(){var n=0;document.getElementById("page").addEventListener("load",function(){if(++n<2)return;var m={left:true};m[${JSON.stringify(PAGE_MESSAGE)}]=${keyText(key)};try{parent.postMessage(m,"*")}catch(_){}})})();</script>`;
}

export type DocumentText = {
  text: string;
  /** Only the start is here (`DOCUMENT_MAX_BYTES`). */
  cut: boolean;
};

/** The file is there but is not words (a zero byte in its first part): it has no place in a reader. */
export class NotTextError extends Error {
  constructor() {
    super('This file is not text.');
  }
}

type FetchLike = (
  url: string,
  init?: { headers?: Record<string, string>; signal?: AbortSignal },
) => Promise<{ ok: boolean; status: number; arrayBuffer(): Promise<ArrayBuffer>; text(): Promise<string> }>;

/**
 * Fetch a document's words: the first `maxBytes` of it (asked for as a range; a server that sends everything is
 * cut here). Throws with words for a person when it cannot be read.
 */
export async function readDocument(
  url: string,
  {
    size,
    maxBytes = DOCUMENT_MAX_BYTES,
    fetchImpl = fetch as unknown as FetchLike,
    failureText = documentFailure,
    signal,
  }: {
    size?: number | null;
    maxBytes?: number;
    fetchImpl?: FetchLike;
    failureText?: (status: number, body: string) => string;
    signal?: AbortSignal;
  } = {},
): Promise<DocumentText> {
  let res: Awaited<ReturnType<FetchLike>>;
  try {
    res = await fetchImpl(url, { headers: { Range: `bytes=0-${maxBytes - 1}` }, signal });
  } catch (e) {
    if ((e as { name?: string }).name === 'AbortError') throw e;
    throw new Error('Could not reach the file.');
  }
  if (!res.ok) throw new Error(failureText(res.status, await res.text().catch(() => '')));
  const all = new Uint8Array(await res.arrayBuffer());
  const bytes = all.byteLength > maxBytes ? all.subarray(0, maxBytes) : all;
  if (bytes.subarray(0, 4096).includes(0)) throw new NotTextError();
  const cut = all.byteLength > maxBytes || (size != null && size > bytes.byteLength);
  let text = new TextDecoder('utf-8').decode(bytes);
  // a cut can fall inside a letter: the half of one is not shown
  if (cut) text = text.replace(/�+$/, '');
  return { text: text.replace(/^﻿/, '').replace(/\r\n?/g, '\n'), cut };
}

/** What a server's refusal says, in words for a person. An app whose server says more passes its own (`failureText`). */
export function documentFailure(status: number, _body = ''): string {
  if (status === 404) return 'The file was not found.';
  if (status === 410) return 'The file has been removed.';
  if (status === 401 || status === 403) return 'You may not open this file.';
  return `Could not open it (${status}).`;
}
