import { parseTag } from './grammar';
import type { NamespaceDef, TagValidation } from './types';

/** Danbooru's four levels, in order. The one rating scale for every store (MediaMETA 0/1/2 and NSFW booleans map onto it). */
export const RATING_LEVELS = ['general', 'sensitive', 'questionable', 'explicit'] as const;
export type Rating = (typeof RATING_LEVELS)[number];
export const RATING_ORDER: Record<Rating, number> = { general: 0, sensitive: 1, questionable: 2, explicit: 3 };

/** What an item is. Hosts extend (a movie app registers 'movie', a podcast app 'episode'). */
export const KIND_VALUES = [
  'image',
  'video',
  'audio',
  'screenshot',
  'recording',
  'camera',
  'saved',
  'note',
  'document',
] as const;

/** What part an item plays in a process. */
export const ROLE_VALUES = [
  'output',
  'intermediate',
  'mask',
  'poster',
  'seed',
  'face',
  'body',
  'outfit',
  'angle',
  'cutout',
] as const;

/** The namespaces every app shares. `route`, `family`, `entity` and `project` are closed but host-served (supply `values`). */
export const DEFAULT_NAMESPACES: readonly NamespaceDef[] = [
  { name: 'route', kind: 'closed', description: 'what happens next: a stage-type key' },
  { name: 'rating', kind: 'closed', values: RATING_LEVELS, description: 'content rating, Danbooru levels' },
  { name: 'kind', kind: 'closed', values: KIND_VALUES, description: 'what the item is' },
  { name: 'role', kind: 'closed', values: ROLE_VALUES, description: 'what part the item plays' },
  { name: 'family', kind: 'closed', description: 'model family, group/family (wan/wan22)' },
  { name: 'entity', kind: 'closed', description: 'character/<slug>, location/<slug>, object/<slug>, style/<slug>' },
  { name: 'project', kind: 'closed', description: 'an association to a project, never containment' },
  { name: 'content', kind: 'open', description: 'machine vocabulary (booru tags) with confidence' },
  { name: 'user', kind: 'open', description: 'human vocabulary, anything' },
];

export interface TagRegistry {
  namespaces(): NamespaceDef[];
  get(namespace: string): NamespaceDef | undefined;
  /** Add or replace a namespace. Supplying `values` for a host-served namespace turns validation on for it. */
  register(def: NamespaceDef): void;
  /** The allowed paths of a closed namespace ([] for open or host-served-without-values). */
  values(namespace: string): string[];
  validate(tag: string): TagValidation;
  isValid(tag: string): boolean;
}

export interface TagRegistryOptions {
  /** Extra or overriding namespaces. */
  namespaces?: NamespaceDef[];
  /** false = only the namespaces given, not the defaults. */
  defaults?: boolean;
}

export function createTagRegistry(opts: TagRegistryOptions = {}): TagRegistry {
  const defs = new Map<string, NamespaceDef>();
  if (opts.defaults !== false) for (const d of DEFAULT_NAMESPACES) defs.set(d.name, d);
  for (const d of opts.namespaces ?? []) defs.set(d.name, d);

  const values = (ns: string): string[] => {
    const d = defs.get(ns);
    if (!d || d.kind !== 'closed' || !d.values) return [];
    return typeof d.values === 'function' ? [...d.values()] : [...d.values];
  };

  const validate = (tag: string): TagValidation => {
    const p = parseTag(tag);
    if (!p) return { ok: false, reason: 'grammar' };
    const d = defs.get(p.namespace);
    if (!d) return { ok: false, reason: 'namespace' };
    if (d.kind === 'closed' && d.values) {
      const path = p.path.join('/');
      const allowed = typeof d.values === 'function' ? d.values() : d.values;
      for (const v of allowed) if (v === path) return { ok: true };
      return { ok: false, reason: 'value' };
    }
    return { ok: true };
  };

  return {
    namespaces: () => [...defs.values()],
    get: (ns) => defs.get(ns),
    register: (d) => {
      defs.set(d.name, d);
    },
    values,
    validate,
    isValid: (tag) => validate(tag).ok,
  };
}
