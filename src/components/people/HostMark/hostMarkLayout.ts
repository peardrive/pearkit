/**
 * Where the host's crown sits on an avatar, and how big it is (the owner, 2026-12-05): top-right, about half the
 * avatar: 16 px on a 30 px avatar, 22 on 42, 34 on 78, in between along a straight line and in proportion beyond.
 * It is set out past the corner, 11 px up and 7 px right on a 42 px avatar, scaled with the crown. So it only ever
 * covers the top of the picture: the online dot (bottom-right) stays clear.
 *
 * Plain numbers, no screen: a missing, zero or nonsense avatar size still lays out (as a 42 px avatar).
 */
const POINTS: readonly [avatar: number, crown: number][] = [
  [30, 16],
  [42, 22],
  [78, 34],
];

/** The size an avatar is assumed to be when none is given. */
export const HOST_MARK_DEFAULT_AVATAR = 42;

export interface HostMarkLayout {
  /** The crown's side, in px. */
  size: number;
  /** Offsets from the avatar's top-right corner (negative: outside it). */
  top: number;
  right: number;
}

/** The crown's side for an avatar of `avatar` px. */
export function hostMarkSize(avatar?: number | null): number {
  const a = typeof avatar === 'number' && Number.isFinite(avatar) && avatar > 0 ? avatar : HOST_MARK_DEFAULT_AVATAR;
  const first = POINTS[0]!;
  const last = POINTS[POINTS.length - 1]!;
  if (a <= first[0]) return round((first[1] * a) / first[0]);
  if (a >= last[0]) return round((last[1] * a) / last[0]);
  for (let i = 1; i < POINTS.length; i++) {
    const [a0, c0] = POINTS[i - 1]!;
    const [a1, c1] = POINTS[i]!;
    if (a <= a1) return round(c0 + ((c1 - c0) * (a - a0)) / (a1 - a0));
  }
  return round(last[1]);
}

/** The crown's size and place on an avatar of `avatar` px (11 up and 7 right of the corner for a 22 px crown). */
export function hostMarkLayout(avatar?: number | null): HostMarkLayout {
  const size = hostMarkSize(avatar);
  return { size, top: -round((11 / 22) * size), right: -round((7 / 22) * size) };
}

const round = (n: number) => Math.round(n * 10) / 10;
