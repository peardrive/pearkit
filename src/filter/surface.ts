import { applyFilter } from './evaluate';
import {
  facetCounts,
  facetOptions,
  isOptionOn,
  isToggleOn,
  isUntaggedOn,
  surfaceFilter,
  type FacetCounts,
  type FacetSpec,
  type FacetState,
  type SurfaceSpec,
  type SurfaceStates,
} from './facets';
import type { NsfwMode } from './nsfw';
import type { Filter, FilterAdapter } from './types';

/** What the host gives a surface to remember its filter (localStorage on web, a file elsewhere). */
export interface SurfaceStorage {
  get(key: string): string | null | undefined;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export interface SurfaceOptions<T> {
  adapter: FilterAdapter<T>;
  storage?: SurfaceStorage;
  /** Default `filter:<spec.id>`; GenBuddy passes `gb_filter_<surface>`. */
  storageKey?: string;
  /** The global NSFW visibility mode; read live, never persisted with the surface. */
  nsfwMode?: () => NsfwMode;
  onChange?: (state: SurfaceState) => void;
}

export interface SurfaceState {
  text: string;
  facets: SurfaceStates;
}

export interface Surface<T> {
  spec: SurfaceSpec;
  state(): SurfaceState;
  /** The effective facet states (the nsfw facet filled from nsfwMode()). */
  states(): SurfaceStates;
  isOn(facetKey: string, option: string): boolean;
  isUntaggedOn(facetKey: string): boolean;
  isToggleOn(facetKey: string): boolean;
  toggleOption(facetKey: string, option: string): void;
  setOption(facetKey: string, option: string, on: boolean): void;
  setUntagged(facetKey: string, on: boolean): void;
  setToggle(facetKey: string, on: boolean): void;
  /** Replace one facet's whole state (a host's per-open defaults, e.g. "this stage's tag on, untagged off"). */
  setFacet(facetKey: string, state: FacetState): void;
  /** Turn every option of a facet on (never clears: the old master-row toggle blanked views). `items` supply the options for a defaultOn:false facet. */
  allOn(facetKey: string, items?: readonly T[]): void;
  /** Only this option on (and the untagged bucket off). `items` supply the other options for a defaultOn facet. */
  only(facetKey: string, option: string, items?: readonly T[]): void;
  setText(text: string): void;
  reset(): void;
  options(facetKey: string, items: readonly T[]): string[];
  filter(items: readonly T[], sort?: Filter['sort']): Filter;
  apply(items: readonly T[], sort?: Filter['sort']): T[];
  counts(items: readonly T[]): FacetCounts;
  /** How many facets are narrowing the list (for the bar's badge). */
  active(): number;
  load(): void;
  save(): void;
}

const clone = <V>(v: V): V => (v === undefined ? v : (JSON.parse(JSON.stringify(v)) as V));
/** A canonical form for comparing facet states (sorted lists, no empty lists, no undefined). */
const normState = (s: FacetState | undefined): Record<string, unknown> => {
  const o: Record<string, unknown> = {};
  if (s?.off?.length) o.off = [...s.off].sort();
  if (s?.on?.length) o.on = [...s.on].sort();
  if (s?.untagged !== undefined) o.untagged = s.untagged;
  if (s?.toggle !== undefined) o.toggle = s.toggle;
  return o;
};

export function createSurface<T>(spec: SurfaceSpec, opts: SurfaceOptions<T>): Surface<T> {
  const key = opts.storageKey ?? `filter:${spec.id}`;
  const byKey = new Map<string, FacetSpec>(spec.facets.map((f) => [f.key, f]));
  let st: SurfaceState = { text: '', facets: clone(spec.defaults ?? {}) };

  const facet = (k: string): FacetSpec => {
    const f = byKey.get(k);
    if (!f) throw new Error(`pearkit/filter: surface ${spec.id} has no facet ${k}`);
    return f;
  };
  const states = (): SurfaceStates => {
    const s: SurfaceStates = { ...st.facets };
    for (const f of spec.facets) if (f.kind === 'nsfw') s[f.key] = { mode: opts.nsfwMode ? opts.nsfwMode() : 'show' };
    return s;
  };
  const changed = () => {
    if (spec.persist) save();
    opts.onChange?.(st);
  };
  const edit = (k: string, fn: (s: FacetState, f: FacetSpec) => void) => {
    const f = facet(k);
    const s: FacetState = { ...(st.facets[k] ?? {}) };
    fn(s, f);
    st = { ...st, facets: { ...st.facets, [k]: s } };
    changed();
  };
  const setOption = (k: string, option: string, on: boolean) =>
    edit(k, (s, f) => {
      if (f.defaultOn === false) {
        const set = new Set(s.on ?? []);
        if (on) set.add(option);
        else set.delete(option);
        s.on = [...set];
      } else {
        const set = new Set(s.off ?? []);
        if (on) set.delete(option);
        else set.add(option);
        s.off = [...set];
      }
    });
  const save = () => {
    if (!opts.storage) return;
    const facets: SurfaceStates = {};
    for (const [k, v] of Object.entries(st.facets)) if (byKey.get(k)?.kind !== 'nsfw' && v) facets[k] = v;
    try {
      opts.storage.set(key, JSON.stringify({ text: st.text, facets }));
    } catch {
      /* storage may be unavailable (private window, quota) — the surface still works */
    }
  };
  const load = () => {
    if (!opts.storage) return;
    try {
      const raw = opts.storage.get(key);
      if (!raw) return;
      const v = JSON.parse(raw) as Partial<SurfaceState>;
      const facets: SurfaceStates = { ...clone(spec.defaults ?? {}) };
      for (const [k, s] of Object.entries(v.facets ?? {}))
        if (byKey.has(k) && s && typeof s === 'object') facets[k] = s;
      st = { text: typeof v.text === 'string' ? v.text : '', facets };
    } catch {
      /* a bad saved value is ignored, not fatal */
    }
  };

  const api: Surface<T> = {
    spec,
    state: () => st,
    states,
    isOn: (k, o) => isOptionOn(facet(k), states()[k], o),
    isUntaggedOn: (k) => isUntaggedOn(facet(k), states()[k]),
    isToggleOn: (k) => isToggleOn(facet(k), states()[k]),
    toggleOption: (k, o) => setOption(k, o, !api.isOn(k, o)),
    setOption,
    setUntagged: (k, on) =>
      edit(k, (s) => {
        s.untagged = on;
      }),
    setToggle: (k, on) =>
      edit(k, (s) => {
        s.toggle = on;
      }),
    setFacet: (k, state) => {
      facet(k);
      st = { ...st, facets: { ...st.facets, [k]: clone(state) } };
      changed();
    },
    allOn: (k, items = []) =>
      edit(k, (s, f) => {
        if (f.defaultOn === false) s.on = [...new Set([...(s.on ?? []), ...facetOptions(f, items, opts.adapter)])];
        s.off = [];
        if (f.untagged) s.untagged = true;
      }),
    only: (k, o, items = []) =>
      edit(k, (s, f) => {
        if (f.defaultOn === false) s.on = [o];
        else s.off = facetOptions(f, items, opts.adapter).filter((x) => x !== o);
        if (f.untagged) s.untagged = false;
      }),
    setText: (text) => {
      st = { ...st, text };
      changed();
    },
    reset: () => {
      st = { text: '', facets: clone(spec.defaults ?? {}) };
      if (opts.storage) {
        try {
          opts.storage.remove(key);
        } catch {
          /* ignore */
        }
      }
      opts.onChange?.(st);
    },
    options: (k, items) => facetOptions(facet(k), items, opts.adapter),
    filter: (items, sort) => surfaceFilter(spec, states(), items, opts.adapter, st.text, sort),
    apply: (items, sort) => applyFilter(items, api.filter(items, sort), opts.adapter),
    counts: (items) => facetCounts(spec, states(), items, opts.adapter, st.text),
    // "active" = narrowing beyond the surface's own defaults (plus the global NSFW hide), so the bar's badge reads as "you changed something"
    active: () => {
      let n = st.text ? 1 : 0;
      const s = states();
      for (const f of spec.facets) {
        if (f.kind === 'nsfw') {
          if (s[f.key]?.mode === 'hide') n++;
          continue;
        }
        const now = JSON.stringify(normState(s[f.key]));
        const def = JSON.stringify(normState(spec.defaults?.[f.key]));
        if (now !== def) n++;
      }
      return n;
    },
    load,
    save,
  };
  return api;
}
