/**
 * The rules of sharing a file that is already in one space into another: which places are offered, how they are
 * searched and grouped, which one a press picks, and the words. No drawing here, so every rule is tested without a
 * screen. The app says what its places are (spaces, projects, rooms, and the conversations inside them) and does the
 * sharing; nothing here knows how a file travels.
 */

/**
 * Somewhere a file can be shared to. A place with `places` inside it (a project and its conversations) is shared to
 * through one of them. `closed` is why this device may not share here (the space's own rule, a permission it was not
 * given): the place is still shown, with that reason, and cannot be picked.
 */
export type SharePlace = {
  id: string;
  name: string;
  /** The heading it is listed under (an organization, "Direct messages"). */
  group?: string;
  /** A short line under the name. */
  detail?: string;
  closed?: string;
  places?: SharePlace[];
};

/** Where the person chose: a place, and the place inside it when it has any. */
export type ShareTarget = { place: SharePlace; inside: SharePlace | null };

const lower = (s: unknown): string => String(s ?? '').toLowerCase();

/** May this device share here? */
export function placeOpen(place: SharePlace | null | undefined): boolean {
  return !!place && !place.closed;
}

/** The places inside one that can be shared to. */
export function openInside(place: SharePlace): SharePlace[] {
  return (place.places ?? []).filter(placeOpen);
}

/**
 * What a press on a place picks. A place with nothing inside is the target itself; one with a single open place
 * inside goes straight to it; one with several is opened so the person chooses (`null`). A closed place picks nothing.
 */
export function pressTarget(place: SharePlace): ShareTarget | null {
  if (!placeOpen(place)) return null;
  if (!place.places?.length) return { place, inside: null };
  const open = openInside(place);
  return open.length === 1 ? { place, inside: open[0]! } : null;
}

/** Is a place with places inside it one that opens on a press (several to choose from)? */
export function opensOnPress(place: SharePlace): boolean {
  return placeOpen(place) && openInside(place).length > 1;
}

/**
 * The places that match what was typed, by their name, their heading or a place inside them. A place found by its
 * own name keeps everything inside it; one found through a place inside keeps only those.
 */
export function searchPlaces(places: readonly SharePlace[], query: string): SharePlace[] {
  const q = lower(query).trim();
  if (!q) return [...places];
  const out: SharePlace[] = [];
  for (const place of places) {
    if (lower(place.name).includes(q) || lower(place.group).includes(q)) {
      out.push(place);
      continue;
    }
    const inside = (place.places ?? []).filter((p) => lower(p.name).includes(q));
    if (inside.length) out.push({ ...place, places: inside });
  }
  return out;
}

/** The places under their headings, in the order the app gave them; those with no heading come first. */
export function groupPlaces(places: readonly SharePlace[]): { group: string; places: SharePlace[] }[] {
  const groups: { group: string; places: SharePlace[] }[] = [];
  for (const place of places) {
    const name = place.group ?? '';
    let at = groups.find((g) => g.group === name);
    if (!at) {
      at = { group: name, places: [] };
      if (name === '') groups.unshift(at);
      else groups.push(at);
    }
    at.places.push(place);
  }
  return groups;
}

/** "PearDrive · General", or the place alone. */
export function targetWords(target: ShareTarget | null): string {
  if (!target) return '';
  return target.inside ? `${target.place.name} · ${target.inside.name}` : target.place.name;
}

/** What is being shared, in a few words: the one name, or how many. */
export function filesWords(names: readonly string[]): string {
  if (names.length === 0) return '';
  if (names.length === 1) return names[0]!;
  return `${names.length} files`;
}

/** Is this the chosen target? */
export function isTarget(target: ShareTarget | null, place: SharePlace, inside: SharePlace | null): boolean {
  return !!target && target.place.id === place.id && (target.inside?.id ?? null) === (inside?.id ?? null);
}
