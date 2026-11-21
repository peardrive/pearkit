import type { Rating } from '../tags/registry';
import type { FilterQuery } from './types';

/**
 * NSFW is a FACET of the filter, not a separate gate. One place decides, for a rating and the
 * global visibility mode, whether an item is in the list and whether its tile blurs.
 *   hide  → questionable and explicit leave the list
 *   blur  → everything stays, questionable and explicit tiles blur
 *   show  → nothing happens
 * `sensitive` is never hidden or blurred (mild content is ungated, MediaMETA's rule). An item with no
 * rating passes every mode: a rating is a known fact, not a guess.
 */
export type NsfwMode = 'hide' | 'blur' | 'show';
export const NSFW_MODES: readonly NsfwMode[] = ['hide', 'blur', 'show'];
export const NSFW_GATED: readonly Rating[] = ['questionable', 'explicit'];

export function nsfwClause(mode: NsfwMode, field = 'rating'): FilterQuery | null {
  return mode === 'hide' ? { [field]: { $nin: [...NSFW_GATED] } } : null;
}

export function isGated(rating: Rating | null | undefined): boolean {
  return !!rating && NSFW_GATED.includes(rating);
}

export function isBlurred(rating: Rating | null | undefined, mode: NsfwMode): boolean {
  return mode === 'blur' && isGated(rating);
}

export function nsfwVisibility(rating: Rating | null | undefined, mode: NsfwMode): 'shown' | 'blurred' | 'hidden' {
  if (!isGated(rating)) return 'shown';
  return mode === 'hide' ? 'hidden' : mode === 'blur' ? 'blurred' : 'shown';
}
