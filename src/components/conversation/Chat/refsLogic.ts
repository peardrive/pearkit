/**
 * References: the things on screen a message is about ("reply to anything", the owner, 2026-12-09). A person sends a
 * thing to the chat (the right-click's Send to chat, a drag, a click while the microphone listens) and it waits above
 * the field as a chip; sent, it rides on the message. A double click on it goes back to the thing.
 *
 * The shape is the contract's `Ref`: the app decides what a reference to one of its things holds.
 */

/** A thing on screen a message is about. */
export interface ChatRef {
  /**
   * What it is, once and for all: Pear Threads' ids (`blob:<sha256>`, `path:<space>/<path>`, `rec:<id>`) or the
   * app's own (`pearkit:icon/group`, `pearcast:clip/<id>#t=12.0,24.0`). Two references with one subject are one.
   */
  subject: string;
  /** What kind of thing, in the app's words: `icon`, `component`, `file`, `clip`. */
  kind: string;
  /** Its name, as the chip shows it. */
  label: string;
  /** A quiet second line: where it lives, its times ("Clip · 0:41 to 0:58"). */
  detail?: string;
  /** A small picture of it (a data: or file URL). */
  preview?: string;
  /** Whatever else the app needs to find it again and to tell an agent about it. */
  data?: unknown;
}

/** The drag type a reference travels under, so it never mixes with files dragged in from the desktop. */
export const REF_MIME = 'application/x-pearkit-ref';

/** `refs` with `ref` added at the end, unless one with its subject is already there. */
export function addRef(refs: readonly ChatRef[], ref: ChatRef): ChatRef[] {
  return refs.some((r) => r.subject === ref.subject) ? [...refs] : [...refs, ref];
}

/** `refs` without the one with `subject`. */
export function removeRef(refs: readonly ChatRef[], subject: string): ChatRef[] {
  return refs.filter((r) => r.subject !== subject);
}

/** Whether `subject` is among `refs` (to keep the thing's outline on while it waits above the field). */
export function hasRef(refs: readonly ChatRef[] | null | undefined, subject: string): boolean {
  return !!refs?.some((r) => r.subject === subject);
}

/** A reference read back from a drag's data, or null when it is not one (anything can be dropped). */
export function parseRef(raw: string | null | undefined): ChatRef | null {
  if (!raw) return null;
  try {
    const r = JSON.parse(raw) as Partial<ChatRef>;
    if (!r || typeof r !== 'object') return null;
    if (typeof r.subject !== 'string' || !r.subject || typeof r.label !== 'string') return null;
    return {
      subject: r.subject,
      kind: typeof r.kind === 'string' ? r.kind : 'thing',
      label: r.label,
      ...(typeof r.detail === 'string' ? { detail: r.detail } : null),
      ...(typeof r.preview === 'string' ? { preview: r.preview } : null),
      ...(r.data !== undefined ? { data: r.data } : null),
    };
  } catch {
    return null;
  }
}

/** The line an agent reads for a reference: `[About: the icon "group"]`. An app passes its own words. */
export function aboutLine(ref: ChatRef): string {
  return `[About: ${ref.kind ? `the ${ref.kind} ` : ''}"${ref.label}"${ref.detail ? `, ${ref.detail}` : ''}]`;
}

/**
 * The message as the agent gets it: one `[About: …]` line per reference, then the words. In the OpenAI
 * chat-completions format each reference's picture goes alongside as an image part; that is the app's to add.
 */
export function withAbout(text: string, refs: readonly ChatRef[] | null | undefined, line = aboutLine): string {
  const lines = (refs ?? []).map(line).filter(Boolean);
  return lines.length ? `${lines.join('\n')}\n${text}` : text;
}
