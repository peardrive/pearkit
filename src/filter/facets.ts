import { isUnder, namespaceOf } from '@/tags/grammar';
import { applyFilter, matches } from './evaluate';
import { nsfwClause, type NsfwMode } from './nsfw';
import type { Filter, FilterAdapter, FilterCond, FilterPrimitive, FilterQuery } from './types';

/**
 * A SURFACE is data: which facets, which defaults, whether it persists. The same spec draws the
 * bar, builds the query, and answers "how many if I turn this on" — so a chip can never lie.
 */
export type FacetKind = 'enum' | 'tags' | 'toggle' | 'nsfw';

export interface FacetSpec {
  key: string;
  kind: FacetKind;
  /** The adapter field (default: key). */
  field?: string;
  label?: string;
  /** enum: the options in display order (default: the distinct values seen). */
  options?: readonly string[];
  /** tags: the namespace the chips come from. */
  namespace?: string;
  /** tags: offer an "untagged" bucket (items with no tag in the namespace). */
  untagged?: boolean;
  /** enum / tags: are options ON unless turned off (true, default) or OFF unless turned on (false)? */
  defaultOn?: boolean;
  /** toggle: the clause applied while the toggle is OFF (e.g. { superseded: false } hides older versions). */
  whenOff?: FilterCond | FilterPrimitive;
  /** toggle: the clause applied while the toggle is ON (e.g. { verdict: 'ok' } for a "compatible only" switch). */
  whenOn?: FilterCond | FilterPrimitive;
  /**
   * The facet applies only to items matching this query; every other item passes it untouched, its options
   * come from those items only and its counts tally only them. GenBuddy's Review: the route-tag axis is for
   * KEPT items (`{ cat: { $in: ['up', 'done'] } }`); a tag on a discarded item is an orphan and never hides it.
   */
  onlyWhen?: FilterQuery;
}

/** Per-facet state. enum / tags: `off` (defaultOn) or `on` (not defaultOn) lists; `untagged` for the bucket; toggle: boolean; nsfw: the mode. */
export interface FacetState {
  off?: string[];
  on?: string[];
  untagged?: boolean;
  toggle?: boolean;
  mode?: NsfwMode;
}

export interface SurfaceSpec {
  id: string;
  facets: FacetSpec[];
  defaults?: Record<string, FacetState>;
  /** Save the state under one key per surface (the host supplies storage). */
  persist?: boolean;
}

export type SurfaceStates = Record<string, FacetState | undefined>;

export function isOptionOn(facet: FacetSpec, state: FacetState | undefined, option: string): boolean {
  if (facet.defaultOn === false) return !!state?.on?.includes(option);
  return !state?.off?.includes(option);
}

export function isUntaggedOn(facet: FacetSpec, state: FacetState | undefined): boolean {
  return state?.untagged ?? facet.defaultOn !== false;
}

export function isToggleOn(facet: FacetSpec, state: FacetState | undefined): boolean {
  return state?.toggle ?? facet.defaultOn ?? false;
}

/** The distinct options a facet offers for these items: the spec's list, or what the items carry. */
/** The items a facet speaks about: all of them, or those matching its `onlyWhen`. */
export function facetScope<T>(facet: FacetSpec, items: readonly T[], adapter: FilterAdapter<T>): readonly T[] {
  return facet.onlyWhen ? items.filter((it) => matches(it, facet.onlyWhen, adapter)) : items;
}

export function facetOptions<T>(facet: FacetSpec, items: readonly T[], adapter: FilterAdapter<T>): string[] {
  const field = facet.field ?? facet.key;
  if (facet.kind === 'enum' && facet.options) return [...facet.options];
  if (facet.kind === 'nsfw') return ['general', 'sensitive', 'questionable', 'explicit'];
  const seen = new Set<string>();
  for (const it of facetScope(facet, items, adapter)) {
    const v = adapter.get(it, field);
    for (const x of Array.isArray(v) ? v : [v]) {
      if (typeof x !== 'string') continue;
      if (facet.kind === 'tags') {
        if (facet.namespace && namespaceOf(x) !== facet.namespace) continue;
        seen.add(x);
      } else seen.add(x);
    }
  }
  return [...seen].sort();
}

/** One facet's contribution to the query; null when it lets everything through. */
export function facetClause<T>(
  facet: FacetSpec,
  state: FacetState | undefined,
  items: readonly T[],
  adapter: FilterAdapter<T>,
): FilterQuery | null {
  const c = facetClauseRaw(facet, state, items, adapter);
  // scoped facet: items outside its scope pass it untouched
  return c && facet.onlyWhen ? { $or: [{ $not: facet.onlyWhen }, c] } : c;
}

function facetClauseRaw<T>(
  facet: FacetSpec,
  state: FacetState | undefined,
  items: readonly T[],
  adapter: FilterAdapter<T>,
): FilterQuery | null {
  const field = facet.field ?? facet.key;
  switch (facet.kind) {
    case 'enum': {
      const opts = facetOptions(facet, items, adapter);
      const on = opts.filter((o) => isOptionOn(facet, state, o));
      if (on.length === opts.length) return null;
      return { [field]: { $in: on } };
    }
    case 'tags': {
      const opts = facetOptions(facet, items, adapter);
      const on = opts.filter((o) => isOptionOn(facet, state, o));
      const untaggedOn = facet.untagged ? isUntaggedOn(facet, state) : true;
      if (on.length === opts.length && untaggedOn) return null;
      const or: FilterQuery[] = [];
      if (on.length) or.push({ [field]: { $under: on } });
      if (untaggedOn && facet.namespace) or.push({ [field]: { $untagged: facet.namespace } });
      if (!or.length) return { [field]: { $in: [] } }; // nothing on: matches nothing
      return or.length === 1 ? or[0] : { $or: or };
    }
    case 'toggle': {
      const clause = isToggleOn(facet, state) ? facet.whenOn : facet.whenOff;
      return clause === undefined ? null : { [field]: clause };
    }
    case 'nsfw':
      return nsfwClause(state?.mode ?? 'show', field);
    default:
      return null;
  }
}

/** The whole query, with the clause of `except` left out (that is how counts are computed). */
export function buildWhere<T>(
  spec: SurfaceSpec,
  states: SurfaceStates,
  items: readonly T[],
  adapter: FilterAdapter<T>,
  except?: string,
): FilterQuery | undefined {
  const clauses: FilterQuery[] = [];
  for (const f of spec.facets) {
    if (f.key === except) continue;
    const c = facetClause(f, states[f.key], items, adapter);
    if (c) clauses.push(c);
  }
  if (!clauses.length) return undefined;
  return clauses.length === 1 ? clauses[0] : { $and: clauses };
}

export type FacetCounts = Record<string, Record<string, number>>;

/**
 * For every facet, the count each option would show if that facet alone were lifted: the
 * evaluator run with that facet's clause removed, then tallied per option. tags facets tally
 * `''` for the untagged bucket; toggles tally `'on'` = items the OFF clause would hide; nsfw
 * tallies per rating.
 */
export function facetCounts<T>(
  spec: SurfaceSpec,
  states: SurfaceStates,
  items: readonly T[],
  adapter: FilterAdapter<T>,
  text?: string,
): FacetCounts {
  const out: FacetCounts = {};
  for (const f of spec.facets) {
    const field = f.field ?? f.key;
    // the other facets applied, this one lifted; a scoped facet tallies only the items it speaks about
    const base = facetScope(
      f,
      applyFilter(items, { text, where: buildWhere(spec, states, items, adapter, f.key) }, adapter),
      adapter,
    );
    const tally: Record<string, number> = {};
    if (f.kind === 'enum' || f.kind === 'nsfw') {
      for (const o of facetOptions(f, items, adapter)) tally[o] = 0;
      for (const it of base) {
        const v = adapter.get(it, field);
        for (const x of Array.isArray(v) ? v : [v]) if (typeof x === 'string') tally[x] = (tally[x] ?? 0) + 1;
      }
    } else if (f.kind === 'tags') {
      const opts = facetOptions(f, items, adapter);
      for (const o of opts) tally[o] = 0;
      if (f.untagged) tally[''] = 0;
      for (const it of base) {
        const v = adapter.get(it, field);
        const tags = (Array.isArray(v) ? v : []).filter(
          (x): x is string => typeof x === 'string' && (!f.namespace || namespaceOf(x) === f.namespace),
        );
        if (!tags.length) {
          if (f.untagged) tally[''] += 1;
          continue;
        }
        for (const o of opts) if (tags.some((t) => isUnder(t, o))) tally[o] += 1;
      }
    } else if (f.kind === 'toggle') {
      // `on` = items the OFF clause hides (what turning it on reveals); `off` = items the ON clause hides (what turning it off reveals)
      const off = f.whenOff === undefined ? null : ({ [field]: f.whenOff } as FilterQuery);
      const on = f.whenOn === undefined ? null : ({ [field]: f.whenOn } as FilterQuery);
      tally.on = off ? base.length - applyFilter(base, { where: off }, adapter).length : 0;
      if (on) tally.off = base.length - applyFilter(base, { where: on }, adapter).length;
    }
    out[f.key] = tally;
  }
  return out;
}

/** Everything a surface needs in one go. */
export function surfaceFilter<T>(
  spec: SurfaceSpec,
  states: SurfaceStates,
  items: readonly T[],
  adapter: FilterAdapter<T>,
  text?: string,
  sort?: Filter['sort'],
): Filter {
  const f: Filter = {};
  if (text) f.text = text;
  const where = buildWhere(spec, states, items, adapter);
  if (where) f.where = where;
  if (sort) f.sort = sort;
  return f;
}
