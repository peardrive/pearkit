/**
 * pearkit/filter — ONE filter model: a JSON query object (the MongoDB subset everyone already
 * knows, plus two tag-aware operators), one evaluator, facets as data. Fields come from an
 * ADAPTER the host registers per item type, never from the item's own shape.
 */

export type FilterPrimitive = string | number | boolean | null;

export interface FilterCond {
  $eq?: FilterPrimitive | FilterPrimitive[];
  $ne?: FilterPrimitive | FilterPrimitive[];
  $in?: FilterPrimitive[];
  $nin?: FilterPrimitive[];
  /** Array fields: every listed value is present. */
  $all?: FilterPrimitive[];
  $exists?: boolean;
  $gt?: number | string;
  $gte?: number | string;
  $lt?: number | string;
  $lte?: number | string;
  /** Tag fields: any tag at or below one of these paths ('route/image_edit', 'entity/character'). */
  $under?: string | string[];
  /** Tag fields: NO tag in this namespace (or any of these). */
  $untagged?: string | string[];
}

/** `{ field: cond | value, $and: [...], $or: [...], $not: {...} }`. A bare value means $eq. */
export interface FilterQuery {
  $and?: FilterQuery[];
  $or?: FilterQuery[];
  $not?: FilterQuery;
  [field: string]: FilterCond | FilterPrimitive | FilterPrimitive[] | FilterQuery | FilterQuery[] | undefined;
}

export interface Filter {
  /** Free text; every whitespace-separated term must appear (case-insensitive) in the adapter's text. */
  text?: string;
  where?: FilterQuery;
  sort?: [field: string, dir: 'asc' | 'desc'];
}

/** How the evaluator reads one item type. Register one per type (output, source image, LoRA, entity, project…). */
export interface FilterAdapter<T> {
  key(item: T): string;
  /** The value of a field: a primitive, or an array of primitives (tags). Undefined when the item has none. */
  get(item: T, field: string): unknown;
  /** The text the free-text search runs over (default: the key). */
  text?(item: T): string;
}
