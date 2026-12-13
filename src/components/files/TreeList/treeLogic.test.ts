import { expect, test } from 'vitest';
import { treeDropZone, treePlace, treeRowAt } from './treeDrop';
import { planTreeDrop, treeHitAt, treeRange, treeTops, treeWithout, type TreeRow } from './treeLogic';

const row = (key: string, parent = 'root', depth = 0, more: Partial<TreeRow> = {}): TreeRow => ({
  key,
  label: key,
  parent,
  depth,
  ...more,
});
const rows = [
  row('A', 'root', 0, { container: true, open: true }),
  row('a1', 'A', 1),
  row('B', 'A', 1, { container: true, open: true }),
  row('b1', 'B', 2),
  row('C', 'root', 0, { container: true }),
  row('x'),
  row('y'),
];
const drop = (keys: string[], key: string, zone: any) => planTreeDrop(rows, keys, { key, zone, gapAt: 0 }, 'root');

test('zones: halves; a container 20 / 60 / 20, the bottom of an open one is first inside', () => {
  expect([0.49, 0.51].map((r) => treeDropZone(false, r))).toEqual(['before', 'after']);
  expect([0.1, 0.21, 0.79, 0.9].map((r) => treeDropZone(true, r))).toEqual(['before', 'into', 'into', 'after']);
  expect(treeDropZone(true, 0.9, true)).toBe('first');
});
test('the open gap shifts the rows under it and is no row itself', () => {
  const r = [0, 1, 2].map((i) => ({ top: i * 10, bottom: i * 10 + 10 }));
  expect(treeRowAt(r, 15, 1, 10)).toBeNull();
  expect(treeRowAt(r, 25, 1, 10)).toEqual({ index: 1, rel: 0.5 });
});
test('place: before, after, the ends, several at once', () => {
  expect(treePlace(['a', 'b', 'c'], ['a'], 'after', 'c')).toEqual(['b', 'c', 'a']);
  expect(treePlace(['a', 'b', 'c'], ['c', 'n'], 'before', 'b')).toEqual(['a', 'c', 'n', 'b']);
  expect(treePlace(['a'], ['n'], 'start')).toEqual(['n', 'a']);
});
test('reorder, into a closed folder, first in an open one', () => {
  expect(drop(['x'], 'y', 'after')).toEqual({ keys: ['x'], parent: 'root', order: ['A', 'C', 'y', 'x'] });
  expect(drop(['x'], 'C', 'into')).toEqual({ keys: ['x'], parent: 'C', order: null });
  expect(drop(['x'], 'A', 'first')).toEqual({ keys: ['x'], parent: 'A', order: ['x', 'a1', 'B'] });
});
test('never into itself or what is inside it; a drop that changes nothing is none', () => {
  for (const [k, z] of [
    ['A', 'into'],
    ['B', 'into'],
    ['b1', 'after'],
    ['a1', 'before'],
  ] as const)
    expect(drop(['A'], k, z)).toBeNull();
  expect(drop(['x'], 'y', 'before')).toBeNull();
});
test('several rows keep their order, and one inside another goes along with it', () => {
  expect(treeTops(rows, ['y', 'b1', 'A'])).toEqual(['A', 'y']);
  expect(drop(['y', 'a1'], 'C', 'before')).toEqual({
    keys: ['a1', 'y'],
    parent: 'root',
    order: ['A', 'a1', 'y', 'C', 'x'],
  });
  expect(treeWithout(rows, ['A']).map((r) => r.key)).toEqual(['C', 'x', 'y']);
});
test('a locked row does not move', () =>
  expect(
    planTreeDrop(
      [row('a', 'root', 0, { locked: true }), row('b')],
      ['a'],
      { key: 'b', zone: 'after', gapAt: 2 },
      'root',
    ),
  ).toBeNull());
test('below the last row is the end of the top level; holding the only row is safe', () => {
  expect(treeHitAt(treeWithout(rows, ['x']), 999, 30, -1, 'root')).toEqual({ key: 'root', zone: 'into', gapAt: 6 });
  expect(drop(['x'], 'root', 'into')!.order).toEqual(['A', 'C', 'y', 'x']);
  expect(planTreeDrop([row('a')], ['a'], treeHitAt([], 5, 30, -1, 'root')!, 'root')).toBeNull();
});
test('shift-click takes the rows between', () => expect(treeRange(rows, 'x', 'B')).toEqual(['B', 'b1', 'C', 'x']));
