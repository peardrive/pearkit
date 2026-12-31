import { describe, expect, it } from 'vitest';
import { describeSpread, orderSpread, spreadHeading } from './spreadState';

const me = { key8: 'aaaaaaaa', name: 'iPhone', me: true };
const linux = { key8: 'bbbbbbbb', name: 'Linux box' };
const mac = { key8: 'cccccccc', name: 'Mac' };

describe('describeSpread', () => {
  it('says nothing while nothing is known', () => {
    expect(describeSpread(null)).toEqual({ kind: 'none' });
    expect(describeSpread({ holders: [me] })).toEqual({ kind: 'none' });
  });
  it('is a pie while the file goes out and nobody else holds it', () => {
    expect(
      describeSpread({
        holders: [me],
        sending: [
          { ...linux, fraction: 0.4 },
          { ...mac, fraction: 0.7 },
        ],
      }),
    ).toEqual({ kind: 'sending', fraction: 0.7, count: 0 });
  });
  it('is a tick once another device holds all of it, counting the others only', () => {
    expect(describeSpread({ holders: [me, linux] })).toEqual({ kind: 'held', count: 1, sending: false });
    expect(describeSpread({ holders: [me, linux, mac], sending: [] })).toEqual({
      kind: 'held',
      count: 2,
      sending: false,
    });
    expect(describeSpread({ holders: [linux], sending: [{ ...mac, fraction: 0.2 }] })).toEqual({
      kind: 'held',
      count: 1,
      sending: true,
    });
  });
});

describe('orderSpread', () => {
  const fedora = { key8: 'dddddddd', name: 'Fedora', online: true, host: true };
  const zorin = { key8: 'eeeeeeee', name: 'Zorin', online: true, host: true };
  const jeff = { key8: 'ffffffff', name: "Jeff's MacBook", online: true };
  const phone = { key8: '11111111', name: 'localhost', online: false };
  it('puts announced hosts first, then online, and an offline device that only has it last', () => {
    const rows = orderSpread({ holders: [phone, jeff, zorin, fedora] });
    expect(rows.map((r) => r.name)).toEqual(['Fedora', 'Zorin', "Jeff's MacBook", 'localhost']);
    expect(rows.every((r) => r.pct === null)).toBe(true);
  });
  it('keeps an offline host with the hosts, after the online ones', () => {
    const rows = orderSpread({ holders: [jeff, { ...zorin, online: false }, fedora] });
    expect(rows.map((r) => r.name)).toEqual(['Fedora', 'Zorin', "Jeff's MacBook"]);
    expect(rows[1]).toMatchObject({ host: true, online: false });
  });
  it('lists the devices still receiving after the holders, furthest first, never at 100', () => {
    const rows = orderSpread({
      holders: [me],
      sending: [
        { ...linux, fraction: 0.4 },
        { ...mac, fraction: 1 },
      ],
    });
    expect(rows.map((r) => [r.name, r.pct])).toEqual([
      ['iPhone', null],
      ['Mac', 99],
      ['Linux box', 40],
    ]);
  });
  it('heads the list with the count of the others', () => {
    expect(spreadHeading({ holders: [me, linux, mac] })).toBe('On 2 other devices');
    expect(spreadHeading({ holders: [me, linux] })).toBe('On 1 other device');
    expect(spreadHeading({ holders: [me] })).toBe('Not on another device yet');
  });
});
