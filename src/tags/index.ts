/**
 * pearkit/tags — one tag model for every app. Headless: no DOM, no React, no storage.
 * The host supplies item keys and persistence; this module owns the grammar, the
 * namespaces, the record shape, the verdict arithmetic, the read-time adapters for
 * today's stores and the exports to foreign formats. See docs/tags-filter.md.
 */
export * from './types';
export * from './grammar';
export * from './registry';
export * from './marks';
export * from './adapters';
export * from './export';
