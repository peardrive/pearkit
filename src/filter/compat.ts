import { familyTag } from '../tags/adapters';

/**
 * Model compatibility from ONE family table. The planner serves the table (families.list); the
 * LoRA picker's filter, the mismatch badge, IntelliLoRA's family set, prompt-intel's family_of
 * and the folder / filename regexes all become entries here. ok / warn / bad, one function.
 */
export interface FamilyDef {
  /** 'wan22', 'wan21', 'minimaxh3', 'ltx', 'pony', 'sdxl', 'flux' */
  family: string;
  /** 'wan', 'minimax', 'ltx', 'sdxl' — families in a group load on the same engine with a warning. */
  group: string;
  /** Engine ids this family runs on ('wan', 'ltx', 'minimax', 'comfy-image'). */
  engines: string[];
  modality: 'image' | 'video' | 'any';
  /** Weight slots the engine has ('high', 'low' for WAN 2.2). */
  slots?: string[];
  /** Other spellings seen in metadata ('Wan Video 2.2', 'wan2.2'). */
  aliases?: string[];
  /** Filename / folder patterns that identify the family when metadata is missing (lowercased test). */
  match?: RegExp[];
}

export type Compat = 'ok' | 'warn' | 'bad';

/** What the item is being used with: the engine, the model's family, the modality, the slot it goes into. */
export interface CompatContext {
  engine?: string | null;
  family?: string | null;
  modality?: 'image' | 'video' | null;
  slot?: string | null;
}

/** What is being checked: a LoRA's (or checkpoint's) family / group, its slot, its modality. */
export interface CompatSubject {
  family?: string | null;
  group?: string | null;
  slot?: string | null;
  modality?: 'image' | 'video' | 'any' | null;
}

export interface CompatTable {
  families: FamilyDef[];
  get(family: string): FamilyDef | undefined;
  /** Resolve a family from a name, alias or path (the regexes), lowercased. */
  familyOf(nameOrPath: string | null | undefined): FamilyDef | undefined;
  compat(subject: CompatSubject, ctx: CompatContext): Compat;
  /** 'family/<group>/<family>' for the registry. */
  tagOf(family: string): string | null;
}

const lc = (s: string | null | undefined) => (s ?? '').toLowerCase();

export function createCompat(families: FamilyDef[]): CompatTable {
  const byName = new Map<string, FamilyDef>();
  for (const f of families) {
    byName.set(lc(f.family), f);
    for (const a of f.aliases ?? []) byName.set(lc(a), f);
  }
  const get = (family: string) => byName.get(lc(family));
  const familyOf = (s: string | null | undefined) => {
    const x = lc(s);
    if (!x) return undefined;
    const direct = byName.get(x);
    if (direct) return direct;
    for (const f of families) for (const re of f.match ?? []) if (re.test(x)) return f;
    return undefined;
  };
  const compat = (subject: CompatSubject, ctx: CompatContext): Compat => {
    const sub = subject.family ? get(subject.family) : undefined;
    const tgt = ctx.family ? get(ctx.family) : undefined;
    const subGroup = sub?.group ?? lc(subject.group) ?? '';
    // modality is decisive: an image LoRA in a video graph is never fine
    const subMod = subject.modality ?? sub?.modality ?? 'any';
    if (ctx.modality && subMod !== 'any' && subMod !== ctx.modality) return 'bad';
    // nothing known about the subject: can't vouch, can't condemn
    if (!sub && !subGroup) return 'warn';
    // the target: a family, or an engine
    if (tgt) {
      if (sub && sub.family === tgt.family) return slotCheck(subject.slot, ctx.slot);
      if (subGroup && subGroup === tgt.group) return 'warn'; // WAN 2.1 LoRA on a 2.2 model: loads, drifts
      return 'bad';
    }
    if (ctx.engine) {
      const eng = lc(ctx.engine);
      if (sub?.engines.map(lc).includes(eng)) return slotCheck(subject.slot, ctx.slot);
      const groupMates = families.filter((f) => f.group === subGroup);
      if (groupMates.some((f) => f.engines.map(lc).includes(eng))) return 'warn';
      return 'bad';
    }
    return sub ? 'ok' : 'warn';
  };
  const slotCheck = (have: string | null | undefined, want: string | null | undefined): Compat => (have && want && lc(have) !== lc(want) ? 'warn' : 'ok');
  return {
    families,
    get,
    familyOf,
    compat,
    tagOf: (family) => {
      const f = get(family);
      return f ? familyTag(f.group, f.family) : null;
    },
  };
}
