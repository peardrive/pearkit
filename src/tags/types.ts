/**
 * pearkit tags — ONE tag model for every app (GenBuddy, MediaMETA, PearDrive, the
 * movie / podcast / notes apps that are "a GUI plus a space filter").
 *
 * A tag is one string `namespace/segment[/segment…]`. The first segment is the
 * namespace and must be registered; deeper segments are hierarchy. A tag is
 * attached to an item through a tag RECORD (who said so, how sure), and the
 * human layer on one item is its MARKS. Disposition (up / done / down) is a
 * field on the marks, deliberately not a tag: tags describe, disposition decides.
 * See docs/tags-filter.md.
 */

/** Who put the tag there. A `user` record carries no confidence. */
export type TagSource = 'user' | 'model' | 'derived' | 'import';

/** One tag on one item. Never deleted by a machine pass: a human silences a model tag with a verdict of -1. */
export interface TagRecord {
  tag: string;
  source: TagSource;
  /** 0..1 for model / derived / import records; absent on user records (treated as 1). */
  confidence?: number;
  /** The model name, the importing tool, or the person (a pubkey, or 'owner'). */
  by?: string;
  /** Epoch ms. */
  at?: number;
}

/** The workflow verdict on an item. A field, not a tag: it has side effects (delivery, pools, supersession). */
export type Disposition = 'up' | 'done' | 'down';

/** The human layer on one item. Keyed by the host (a path today, a content hash tomorrow). */
export interface Marks {
  disposition?: Disposition | null;
  viewedAt?: number;
  notes?: string;
  tags?: TagRecord[];
  /** tag → -1 | +1. Effective confidence = clamp(confidence + verdict, 0, 1.5); 0 means silenced. */
  verdicts?: Record<string, number>;
}

export interface ParsedTag {
  tag: string;
  namespace: string;
  /** The segments after the namespace. */
  path: string[];
  leaf: string;
}

/** closed = the allowed values come from a registry (stage types, the four ratings, the family table…); open = any string. */
export type NamespaceKind = 'closed' | 'open';

export interface NamespaceDef {
  name: string;
  kind: NamespaceKind;
  /**
   * Closed namespaces: the allowed paths under the namespace ('image_edit', 'character/jessica').
   * A function lets the host serve a live registry. A closed namespace WITHOUT values is
   * host-served and not yet supplied: it accepts any path (the host validates).
   */
  values?: readonly string[] | (() => Iterable<string>);
  description?: string;
}

export interface TagValidation {
  ok: boolean;
  /** grammar = not a tag string; namespace = unregistered; value = not in a closed namespace's values. */
  reason?: 'grammar' | 'namespace' | 'value';
}
