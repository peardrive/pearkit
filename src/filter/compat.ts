import { familyTag } from '@/tags/adapters';

/**
 * Model compatibility from ONE family table (./families.ts). A host serves the table with the
 * engines it knows attached (GenBuddy: the planner's families.list); the LoRA picker's filter,
 * the mismatch badge, IntelliLoRA's family set, prompt-intel's family_of and every folder /
 * filename regex become lookups into it. ok / warn / bad, one function.
 */
export interface FamilyDef {
  /** 'wan22', 'wan21', 'minimaxh3', 'ltx', 'pony', 'sdxl', 'flux' */
  family: string;
  /** Display label: 'WAN 2.2', 'MiniMax H3'. */
  label: string;
  /** 'wan', 'minimax', 'video-other', 'sdxl' — families in a group load on the same engine with a warning. */
  group: string;
  modality: 'image' | 'video' | 'any';
  /** Engine ids this family runs on ('wan22', 'ltx23', 'minimaxh3'). The HOST fills this; the table itself ships without it. */
  engines?: string[];
  /** Weight slots the engine has ('high', 'low' for WAN 2.2). */
  slots?: string[];
  /** The model version the family names ('2.2', '2.1'). */
  version?: string;
  /** Other spellings seen in metadata, lowercased on lookup ('wan video 2.2', 'pony-v6'). The label is always an alias. */
  aliases?: string[];
  /** Group-mates whose LoRAs this family's model / engine still cannot load (a shape mismatch, not a drift): 'bad', never 'warn'. */
  rejects?: string[];
  /** Patterns (regex SOURCE strings, or RegExps) that identify the family when metadata is missing; tested case-insensitively. */
  match?: Array<string | RegExp>;
}

export type Compat = 'ok' | 'warn' | 'bad';

/** What the item is being used with: the engine, the model's family, the modality, the i2v/t2v mode, the slot it goes into. */
export interface CompatContext {
  engine?: string | null;
  family?: string | null;
  modality?: 'image' | 'video' | null;
  mode?: string | null;
  slot?: string | null;
}

/** What is being checked: a LoRA's (or checkpoint's) family / group, its slot, its mode, its modality. */
export interface CompatSubject {
  family?: string | null;
  group?: string | null;
  slot?: string | null;
  mode?: string | null;
  modality?: 'image' | 'video' | 'any' | null;
}

export interface CompatTable {
  families: FamilyDef[];
  get(family: string): FamilyDef | undefined;
  /** Resolve a family from a name, alias or path (the regexes), lowercased. */
  familyOf(nameOrPath: string | null | undefined): FamilyDef | undefined;
  compat(subject: CompatSubject, ctx: CompatContext): Compat;
  /** Human label for a family key (falls back to the key itself). */
  labelOf(family: string | null | undefined): string | null;
  /** 'family/<group>/<family>' for the registry. */
  tagOf(family: string): string | null;
  /** The families an engine accepts: ok (listed) and warn (same group as one listed). */
  forEngine(engine: string): { ok: string[]; warn: string[] };
}

const lc = (s: string | null | undefined) => (s ?? '').toLowerCase();
const compile = (p: string | RegExp): RegExp =>
  p instanceof RegExp ? new RegExp(p.source, p.flags.includes('i') ? p.flags : p.flags + 'i') : new RegExp(p, 'i');

export function createCompat(families: FamilyDef[]): CompatTable {
  const byName = new Map<string, FamilyDef>();
  for (const f of families) {
    byName.set(lc(f.family), f);
    byName.set(lc(f.label), f);
    for (const a of f.aliases ?? []) byName.set(lc(a), f);
  }
  const compiled = families.map((f) => ({ f, res: (f.match ?? []).map(compile) }));
  const get = (family: string) => byName.get(lc(family));
  const familyOf = (s: string | null | undefined) => {
    const x = lc(s).trim();
    if (!x) return undefined;
    const direct = byName.get(x);
    if (direct) return direct;
    for (const { f, res } of compiled) for (const re of res) if (re.test(x)) return f;
    return undefined;
  };
  const slotCheck = (have: string | null | undefined, want: string | null | undefined): Compat =>
    have && want && lc(have) !== lc(want) ? 'warn' : 'ok';
  const modeCheck = (have: string | null | undefined, want: string | null | undefined, slot: Compat): Compat =>
    have && want && lc(have) !== lc(want) ? 'warn' : slot;
  const compat = (subject: CompatSubject, ctx: CompatContext): Compat => {
    // a subject family may be a free label from a user ('Krea2'): the table's patterns get a say before it counts as unknown
    const sub = subject.family ? (get(subject.family) ?? familyOf(subject.family)) : undefined;
    const tgt = ctx.family ? (get(ctx.family) ?? familyOf(ctx.family)) : undefined;
    const rejects = (t: FamilyDef | undefined, s: FamilyDef | undefined) =>
      !!(t && s && (t.rejects ?? []).map(lc).includes(lc(s.family)));
    const subGroup = sub?.group ?? lc(subject.group) ?? '';
    // modality is decisive: an image LoRA in a video graph is never fine
    const subMod = subject.modality ?? sub?.modality ?? 'any';
    if (ctx.modality && subMod !== 'any' && subMod !== ctx.modality) return 'bad';
    // nothing known about the subject: can't vouch, can't condemn
    if (!sub && !subGroup) return 'warn';
    const fine = () => modeCheck(subject.mode, ctx.mode, slotCheck(subject.slot, ctx.slot));
    // the target: a family, or an engine
    if (tgt) {
      if (sub && sub.family === tgt.family) return fine();
      if (rejects(tgt, sub)) return 'bad'; // a group-mate the target still cannot load (5B on A14B, 2.2 on the 2.1 backend)
      if (subGroup && subGroup === tgt.group) return 'warn'; // WAN 2.1 LoRA on a 2.2 model: loads, drifts
      return 'bad';
    }
    if (ctx.engine) {
      const eng = lc(ctx.engine);
      const onEngine = families.filter((f) => (f.engines ?? []).map(lc).includes(eng));
      if (sub && onEngine.includes(sub)) return fine();
      if (onEngine.some((f) => rejects(f, sub))) return 'bad';
      if (onEngine.some((f) => f.group === subGroup)) return 'warn';
      return 'bad';
    }
    return sub ? 'ok' : 'warn';
  };
  return {
    families,
    get,
    familyOf,
    compat,
    labelOf: (family) => (family ? (get(family)?.label ?? family) : null),
    tagOf: (family) => {
      const f = get(family);
      return f ? familyTag(f.group, f.family) : null;
    },
    forEngine: (engine) => {
      const eng = lc(engine);
      const ok = families.filter((f) => (f.engines ?? []).map(lc).includes(eng));
      const groups = new Set(ok.map((f) => f.group));
      const warn = families.filter(
        (f) => !ok.includes(f) && groups.has(f.group) && !ok.some((o) => (o.rejects ?? []).includes(f.family)),
      );
      return { ok: ok.map((f) => f.family), warn: warn.map((f) => f.family) };
    },
  };
}
