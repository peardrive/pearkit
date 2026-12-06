import type { FamilyDef } from './compat';

/**
 * THE model-family table. One place for what used to be nine: lora-manager's three classifiers,
 * the wizard's famGroup / loraCompatible / loraMismatch / modelFamily regexes, the planner's
 * MiniMax folder gate and IntelliLoRA's `base:'wan'`, prompt-intel's family_of, the bridge's
 * WAN 2.1 filename guard. Hosts attach what only they know (which engines run a family) and
 * serve the result; everything else reads it.
 *
 * ORDER MATTERS: `familyOf()` tests the families top to bottom and the first pattern that hits
 * wins, so the specific ones (WAN 2.2 5B before WAN 2.2 before WAN 2.1 before WAN) come first and
 * the broad SD 1.5 catch-all comes last. The patterns are the metadata-miner's, moved here
 * unchanged, written in the regex subset JavaScript and Python share (no lookbehind, no named
 * groups, `[\s\S]*` not `.`) because prompt-intel compiles them with `re`.
 */

/** A whole token: `\b` treats `_` as a letter, so `\bsdxl\b` missed "sdxl_base_v1-0" and `\bt2v\b` missed "_t2v_". This boundary does not. */
const tok = (x: string) => String.raw`(?:^|[^a-z0-9])(?:${x})(?![a-z0-9])`;
const WAN = String.raw`${tok('wan')}|wan ?video|wan2|wan_`;
const both = (a: string, b: string) => String.raw`(?=[\s\S]*(?:${a}))(?=[\s\S]*(?:${b}))`;

export const FAMILIES: FamilyDef[] = [
  // ---- video ----
  {
    family: 'wan225b',
    label: 'WAN 2.2 5B',
    group: 'wan',
    modality: 'video',
    version: '2.2-5b',
    // the TI2V-5B is its own transformer: its LoRAs do not fit the A14B stacks and theirs do not fit it (shape mismatch, not drift)
    rejects: ['wan22', 'wan21', 'wan'],
    match: [both(WAN, String.raw`(?:^|[^0-9a-z])5b(?:[^0-9a-z]|$)`)],
  },
  {
    family: 'wan22',
    label: 'WAN 2.2',
    group: 'wan',
    modality: 'video',
    version: '2.2',
    slots: ['high', 'low'],
    // a 2.1 LoRA on the 2.2 high/low stack loads and drifts (the group's warn); a 5B LoRA does not load at all
    rejects: ['wan225b'],
    aliases: ['wan2.2', 'wan 2.2', 'wan22-i2v', 'wan22-t2v', 'wan video 2.2'],
    match: [both(WAN, String.raw`2[._]2`)],
  },
  {
    family: 'wan21',
    label: 'WAN 2.1',
    group: 'wan',
    modality: 'video',
    version: '2.1',
    // the 2.1 backends (VACE / ATI) choke on 2.2 high/low LoRAs ("pure chaos", compose.js) and on 5B LoRAs — not a drift, a refusal
    rejects: ['wan22', 'wan225b'],
    aliases: ['wan2.1', 'wan 2.1', 'wan21-t2v', 'wan video 2.1'],
    match: [both(WAN, String.raw`2[._]1`)],
  },
  { family: 'wan', label: 'WAN', group: 'wan', modality: 'video', aliases: ['wan video'], match: [WAN] },
  {
    family: 'minimaxh3',
    label: 'MiniMax H3',
    group: 'minimax',
    modality: 'video',
    aliases: ['minimax', 'mh3', 'h3'],
    // the owner's label "MiniMaxH3", the MiniMax/ folder, "MH3", or "H3" as its own token ("H3_Motion_Booster") — never "h3" inside a longer word
    match: [String.raw`minimax|${tok('mh3')}|${tok('h3')}`],
  },
  {
    family: 'hunyuan',
    label: 'Hunyuan',
    group: 'hunyuan',
    modality: 'video',
    aliases: ['hyv'],
    match: [String.raw`hunyuan|${tok('hyv')}`],
  },
  {
    family: 'cogvideo',
    label: 'CogVideo',
    group: 'cogvideo',
    modality: 'video',
    aliases: ['cog'],
    match: ['cogvideo'],
  },
  {
    family: 'ltx',
    label: 'LTX',
    group: 'ltx',
    modality: 'video',
    aliases: ['ltxv', 'ltx 2.3', 'ltx23'],
    match: [String.raw`${tok('ltx')}|ltxv`],
  },
  { family: 'mochi', label: 'Mochi', group: 'mochi', modality: 'video', match: [tok('mochi')] },
  // ---- image ----
  {
    family: 'flux',
    label: 'Flux',
    group: 'flux',
    modality: 'image',
    aliases: ['flux / krea', 'flux.1 d', 'flux.1 s', 'krea'],
    match: [tok('flux'), 'krea'],
  },
  { family: 'qwen', label: 'Qwen', group: 'qwen', modality: 'image', match: ['qwen'] },
  { family: 'animagine', label: 'Animagine', group: 'sdxl', modality: 'image', match: ['animagine'] },
  // word boundary: must NOT match "animation" / "anime"
  { family: 'anima', label: 'Anima', group: 'anima', modality: 'image', match: [tok('anima')] },
  {
    family: 'pony',
    label: 'Pony',
    group: 'sdxl',
    modality: 'image',
    aliases: ['pony-v6', 'pony v6'],
    match: [tok('pony')],
  },
  {
    family: 'illustrious',
    label: 'Illustrious',
    group: 'sdxl',
    modality: 'image',
    aliases: ['il', 'ilxl'],
    match: [String.raw`illustrious|${tok('il')}|ilxl`],
  },
  {
    family: 'noobai',
    label: 'NoobAI',
    group: 'sdxl',
    modality: 'image',
    aliases: ['noob'],
    match: [String.raw`noobai|${tok('noob')}`],
  },
  {
    family: 'sdxl',
    label: 'SDXL',
    group: 'sdxl',
    modality: 'image',
    aliases: ['sdxl 1.0', 'sdxl-generic', 'xl', 'stable-diffusion-xl'],
    match: [String.raw`${tok('sdxl')}|${tok('xl')}|stable-diffusion-xl`],
  },
  { family: 'sd3', label: 'SD 3', group: 'sd3', modality: 'image', match: ['sd ?3'] },
  { family: 'sd2', label: 'SD 2', group: 'sd15', modality: 'image', match: ['sd ?2'] },
  {
    family: 'sd15',
    label: 'SD 1.5',
    group: 'sd15',
    modality: 'image',
    aliases: ['sd1.5', 'sd 1.4', 'sd1', 'nai'],
    match: [
      String.raw`sd ?1\.5|${tok('sd15')}|${tok('sd1')}|sd_v1|stable-diffusion-v1|${tok('nai')}|animefull`,
      // well-known SD 1.5 checkpoints (the wizard's model picker used to know these by hand)
      'dreamshaper|ghostmix|aniverse|realisticvision|meinamix',
    ],
  },
];

/** The i2v / t2v / v2v / t2i mode of a LoRA or a graph, read from any text (the miner's modality regexes, same order). */
export type GenMode = 'i2v' | 'v2v' | 't2v' | 't2i';
const MODE_RE = {
  i2v: new RegExp(String.raw`${tok('i2v')}|image[\s-]?to[\s-]?video`),
  v2v: new RegExp(tok('v2v')),
  t2v: new RegExp(String.raw`${tok('t2v')}|text[\s-]?to[\s-]?video`),
  t2i: new RegExp(tok('t2i')),
};
export function modeOf(text: string | null | undefined): GenMode | null {
  const b = (text ?? '').toLowerCase();
  if (MODE_RE.i2v.test(b)) return 'i2v';
  if (MODE_RE.v2v.test(b)) return 'v2v';
  if (MODE_RE.t2v.test(b)) return 't2v';
  if (MODE_RE.t2i.test(b)) return 't2i';
  return null;
}

/** WAN 2.2 weight slot from a filename / version name (the miner's slotHint + lora-service's detectNoiseSlot, one rule). */
export function slotOf(text: string | null | undefined): 'high' | 'low' | null {
  const s = text ?? '';
  if (/high[\s_-]?noise|A14B[\s_-]?HIGH|(^|[\s_-])HIGH([\s_\-.]|$)/i.test(s)) return 'high';
  if (/low[\s_-]?noise|A14B[\s_-]?LOW|(^|[\s_-])LOW([\s_\-.]|$)/i.test(s)) return 'low';
  return null;
}
