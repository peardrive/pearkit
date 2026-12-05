import { isUnder, namespaceOf } from '@/tags/grammar';
import type { Filter, FilterAdapter, FilterCond, FilterPrimitive, FilterQuery } from './types';

const OPS = new Set([
  '$eq',
  '$ne',
  '$in',
  '$nin',
  '$all',
  '$exists',
  '$gt',
  '$gte',
  '$lt',
  '$lte',
  '$under',
  '$untagged',
]);

const isPrimitive = (v: unknown): v is FilterPrimitive =>
  v === null || ['string', 'number', 'boolean'].includes(typeof v);
// an operator object: every key is an operator (an unknown one throws in condMatches, never silently matches)
const isCond = (v: unknown): v is FilterCond =>
  !!v &&
  typeof v === 'object' &&
  !Array.isArray(v) &&
  Object.keys(v as object).length > 0 &&
  Object.keys(v as object).every((k) => k.startsWith('$'));
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : v === undefined ? [] : [v]);
const list = (v: string | string[]): string[] => (Array.isArray(v) ? v : [v]);

const sameSet = (a: unknown[], b: unknown[]) => a.length === b.length && a.every((x) => b.includes(x));

/** Mongo semantics: a primitive against an array field matches when any element equals it. */
function eq(value: unknown, want: FilterPrimitive | FilterPrimitive[]): boolean {
  if (Array.isArray(want)) return Array.isArray(value) ? sameSet(value, want) : false;
  if (Array.isArray(value)) return value.includes(want);
  if (want === null) return value === null || value === undefined;
  return value === want;
}

function cmp(value: unknown, want: number | string, test: (d: number) => boolean): boolean {
  if (typeof value === 'number' && typeof want === 'number') return test(value - want);
  if (typeof value === 'string' && typeof want === 'string') return test(value < want ? -1 : value > want ? 1 : 0);
  return false;
}

export function condMatches(value: unknown, cond: FilterCond): boolean {
  for (const [op, want] of Object.entries(cond)) {
    if (want === undefined) continue;
    switch (op) {
      case '$eq':
        if (!eq(value, want as FilterPrimitive)) return false;
        break;
      case '$ne':
        if (eq(value, want as FilterPrimitive)) return false;
        break;
      case '$in': {
        const vs = arr(value);
        const ws = want as FilterPrimitive[];
        const hit = vs.length
          ? vs.some((v) => ws.includes(v as FilterPrimitive))
          : ws.includes(null) && value === undefined;
        if (!hit) return false;
        break;
      }
      case '$nin': {
        const vs = arr(value);
        const ws = want as FilterPrimitive[];
        const hit = vs.length
          ? vs.some((v) => ws.includes(v as FilterPrimitive))
          : ws.includes(null) && value === undefined;
        if (hit) return false;
        break;
      }
      case '$all': {
        const vs = arr(value);
        if (!(want as FilterPrimitive[]).every((w) => vs.includes(w))) return false;
        break;
      }
      case '$exists': {
        const has = value !== undefined && value !== null && !(Array.isArray(value) && value.length === 0);
        if (has !== !!want) return false;
        break;
      }
      case '$gt':
        if (!cmp(value, want as number, (d) => d > 0)) return false;
        break;
      case '$gte':
        if (!cmp(value, want as number, (d) => d >= 0)) return false;
        break;
      case '$lt':
        if (!cmp(value, want as number, (d) => d < 0)) return false;
        break;
      case '$lte':
        if (!cmp(value, want as number, (d) => d <= 0)) return false;
        break;
      case '$under': {
        const tags = arr(value).filter((t): t is string => typeof t === 'string');
        const prefixes = list(want as string | string[]);
        if (!tags.some((t) => prefixes.some((p) => isUnder(t, p)))) return false;
        break;
      }
      case '$untagged': {
        const tags = arr(value).filter((t): t is string => typeof t === 'string');
        const nss = list(want as string | string[]);
        if (tags.some((t) => nss.includes(namespaceOf(t)))) return false;
        break;
      }
      default:
        throw new Error(`pearkit/filter: unknown operator ${op}`);
    }
  }
  return true;
}

/** Does one item satisfy the query? */
export function matches<T>(item: T, query: FilterQuery | null | undefined, adapter: FilterAdapter<T>): boolean {
  if (!query) return true;
  for (const [k, v] of Object.entries(query)) {
    if (v === undefined) continue;
    if (k === '$and') {
      if (!(v as FilterQuery[]).every((q) => matches(item, q, adapter))) return false;
    } else if (k === '$or') {
      const qs = v as FilterQuery[];
      if (qs.length && !qs.some((q) => matches(item, q, adapter))) return false;
    } else if (k === '$not') {
      if (matches(item, v as FilterQuery, adapter)) return false;
    } else if (k.startsWith('$')) {
      throw new Error(`pearkit/filter: unknown operator ${k}`);
    } else {
      const value = adapter.get(item, k);
      if (isCond(v)) {
        if (!condMatches(value, v)) return false;
      } else if (isPrimitive(v) || Array.isArray(v)) {
        if (!eq(value, v as FilterPrimitive | FilterPrimitive[])) return false;
      } else {
        throw new Error(`pearkit/filter: bad clause for ${k}`);
      }
    }
  }
  return true;
}

/** The free-text predicate: every term appears (case-insensitive) in adapter.text(item), or in the key. */
export function textMatches<T>(item: T, text: string | null | undefined, adapter: FilterAdapter<T>): boolean {
  const terms = String(text ?? '')
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (!terms.length) return true;
  const hay = (adapter.text ? adapter.text(item) : adapter.key(item)).toLowerCase();
  return terms.every((t) => hay.includes(t));
}

/** One predicate for a whole filter (text + where); build once, run per item. */
export function compileFilter<T>(filter: Filter | null | undefined, adapter: FilterAdapter<T>): (item: T) => boolean {
  const f = filter ?? {};
  return (item) => textMatches(item, f.text, adapter) && matches(item, f.where, adapter);
}

/** Array in, array out; never scans another list per item (perf law). Sorts when the filter says so. */
export function applyFilter<T>(items: readonly T[], filter: Filter | null | undefined, adapter: FilterAdapter<T>): T[] {
  const pred = compileFilter(filter, adapter);
  const out = items.filter(pred);
  const sort = filter?.sort;
  if (sort) {
    const [field, dir] = sort;
    const sign = dir === 'desc' ? -1 : 1;
    out.sort((a, b) => {
      const x = adapter.get(a, field);
      const y = adapter.get(b, field);
      if (x === y) return 0;
      if (x === undefined || x === null) return 1;
      if (y === undefined || y === null) return -1;
      return (x < y ? -1 : 1) * sign;
    });
  }
  return out;
}
