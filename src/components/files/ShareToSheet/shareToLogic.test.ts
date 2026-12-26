import { describe, expect, test } from 'vitest';

import {
  filesWords,
  groupPlaces,
  isTarget,
  opensOnPress,
  placeOpen,
  pressTarget,
  searchPlaces,
  targetWords,
  type SharePlace,
} from './shareToLogic';

const general = { id: 'c1', name: 'General' };
const design = { id: 'c2', name: 'Design' };
const PLACES: SharePlace[] = [
  { id: 'a', name: 'PearDrive', group: 'Anjou', places: [general, design] },
  { id: 'b', name: 'rKeyChat Lab', group: 'Anjou', places: [{ id: 'c3', name: 'General' }] },
  { id: 'c', name: 'Family photos' },
  { id: 'd', name: 'Board', group: 'Work', closed: 'Only the host shares files here.' },
  {
    id: 'e',
    name: 'Archive',
    group: 'Work',
    places: [
      { id: 'c4', name: 'Old', closed: 'Archived.' },
      { id: 'c5', name: 'New' },
    ],
  },
];

describe('which place a press picks', () => {
  test('a place with nothing inside is the target', () => {
    expect(pressTarget(PLACES[2]!)).toEqual({ place: PLACES[2], inside: null });
  });
  test('one conversation inside: straight to it', () => {
    expect(pressTarget(PLACES[1]!)?.inside?.id).toBe('c3');
    // only one of the two is open
    expect(pressTarget(PLACES[4]!)?.inside?.id).toBe('c5');
    expect(opensOnPress(PLACES[4]!)).toBe(false);
  });
  test('several inside: it opens, and the person chooses', () => {
    expect(pressTarget(PLACES[0]!)).toBeNull();
    expect(opensOnPress(PLACES[0]!)).toBe(true);
  });
  test('a closed place is shown and picks nothing', () => {
    expect(placeOpen(PLACES[3])).toBe(false);
    expect(pressTarget(PLACES[3]!)).toBeNull();
    expect(opensOnPress(PLACES[3]!)).toBe(false);
  });
});

describe('finding a place', () => {
  test('nothing typed: everything', () => {
    expect(searchPlaces(PLACES, '  ')).toHaveLength(PLACES.length);
  });
  test('by its name or its heading, whatever the case', () => {
    expect(searchPlaces(PLACES, 'pear').map((p) => p.id)).toEqual(['a']);
    expect(searchPlaces(PLACES, 'WORK').map((p) => p.id)).toEqual(['d', 'e']);
  });
  test('by a place inside it, keeping only what matched', () => {
    const found = searchPlaces(PLACES, 'design');
    expect(found.map((p) => p.id)).toEqual(['a']);
    expect(found[0]!.places).toEqual([design]);
    // found by its own name, it keeps everything inside
    expect(searchPlaces(PLACES, 'peardrive')[0]!.places).toHaveLength(2);
  });
});

describe('the list and its words', () => {
  test('headings in the order given, no heading first', () => {
    expect(groupPlaces(PLACES).map((g) => [g.group, g.places.map((p) => p.id).join('')])).toEqual([
      ['', 'c'],
      ['Anjou', 'ab'],
      ['Work', 'de'],
    ]);
  });
  test('where it goes, in words', () => {
    expect(targetWords({ place: PLACES[0]!, inside: general })).toBe('PearDrive · General');
    expect(targetWords({ place: PLACES[2]!, inside: null })).toBe('Family photos');
    expect(targetWords(null)).toBe('');
  });
  test('what goes, in words', () => {
    expect(filesWords(['plan.md'])).toBe('plan.md');
    expect(filesWords(['a', 'b', 'c'])).toBe('3 files');
  });
  test('which row is the chosen one', () => {
    const target = { place: PLACES[0]!, inside: general };
    expect(isTarget(target, PLACES[0]!, general)).toBe(true);
    expect(isTarget(target, PLACES[0]!, design)).toBe(false);
    expect(isTarget(target, PLACES[1]!, { id: 'c1', name: 'General' })).toBe(false);
    expect(isTarget(null, PLACES[0]!, general)).toBe(false);
  });
});
