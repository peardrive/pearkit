import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { View } from 'react-native';
import { expect, waitFor } from 'storybook/test';
import { CountBadge } from '@/components/feedback/CountBadge/CountBadge';
import { Text } from '@/components/foundations/Text/Text';
import { TreeList, type TreeListProps } from './TreeList';
import type { TreeRow } from './treeLogic';

type Node = { key: string; parent: string; container?: boolean };
const START: Node[] = [
  { key: 'Projects', parent: 'root', container: true },
  { key: 'Draft', parent: 'Projects' },
  { key: 'Ideas', parent: 'Projects' },
  { key: 'Archive', parent: 'root', container: true },
  { key: 'Running', parent: 'root' },
  { key: 'Chapter 1', parent: 'root' },
];
function Demo({
  select = false,
  many = 0,
  busy = [],
  ...rest
}: Partial<TreeListProps> & { select?: boolean; many?: number; busy?: string[] }) {
  const [nodes, setNodes] = useState<Node[]>([
    ...START,
    ...Array.from({ length: many }, (_, i) => ({ key: `Note ${i + 1}`, parent: 'root' })),
  ]);
  const [open, setOpen] = useState(['Projects']);
  const [picked, setPicked] = useState<string[] | null>(select ? [] : null);
  const [said, say] = useState('');
  const [current, setCurrent] = useState<string | null>(rest.current ?? null);
  const walk = (parent: string, depth: number): TreeRow[] =>
    nodes
      .filter((n) => n.parent === parent)
      .flatMap((n) => {
        const isOpen = open.includes(n.key);
        const row: TreeRow = {
          ...n,
          label: n.key,
          depth,
          open: isOpen,
          busy: busy.includes(n.key),
          trailing: n.container ? String(nodes.filter((x) => x.parent === n.key).length) : undefined,
        };
        return n.container && isOpen ? [row, ...walk(n.key, depth + 1)] : [row];
      });
  return (
    <View style={{ width: 320, height: 360 }}>
      <TreeList
        {...rest}
        rows={walk('root', 0)}
        selected={picked}
        onSelect={setPicked}
        current={current}
        onOpen={(r) => {
          say(`open ${r.key}`);
          setCurrent(r.key);
        }}
        onMenu={(r) => say(`menu ${r.key}`)}
        onToggle={(r) => setOpen((o) => (o.includes(r.key) ? o.filter((k) => k !== r.key) : [...o, r.key]))}
        onDrop={(d) => {
          say(`drop ${d.keys.join('+')} in ${d.parent}`);
          setNodes((all) => {
            const moved = all.map((n) => (d.keys.includes(n.key) ? { ...n, parent: d.parent } : n));
            return d.order
              ? [
                  ...moved.filter((n) => !d.order!.includes(n.key)),
                  ...d.order.map((k) => moved.find((n) => n.key === k)!),
                ]
              : moved;
          });
        }}
      />
      <Text testID="said" variant="caption">
        {said}
      </Text>
    </View>
  );
}
const meta: Meta<typeof TreeList> = {
  title: 'TreeList',
  tags: ['use/files/browsing', 'use/navigation/sidebar'],
  component: TreeList,
  parameters: {
    docs: {
      description: {
        component:
          'A compact, indented list of things and the containers that hold them. Drag to reorder or move into a container (touch: hold first), hold or right-click for a menu, slide left for the three dots, and pick several with checkboxes. The drop rules are in `treeDrop.ts`, free of any screen.',
      },
    },
  },
};
export default meta;
type S = StoryObj<typeof Demo>;
export const Playground: S = { render: (a) => <Demo {...a} /> };
/** The row whose page is open is lit, as a sidebar's chosen row is; opening another moves the light. */
export const CurrentRow: S = { name: 'The open row', render: () => <Demo current="Draft" /> };
/** Work going on inside a folder: the folder breathes, and the app draws its own count at the right end. */
export const Busy: S = {
  name: 'Something is happening inside',
  render: () => (
    <Demo
      busy={['Projects', 'Running']}
      renderTrailing={(r) =>
        r.key === 'Projects' ? (
          <CountBadge value={2} tone="primary" />
        ) : r.trailing ? (
          <Text variant="caption" tone="muted">
            {r.trailing}
          </Text>
        ) : null
      }
    />
  ),
};
export const Selecting: S = { render: () => <Demo select /> };
export const LongList: S = { name: 'A long list', render: () => <Demo many={60} /> };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const rowEl = (c: HTMLElement, k: string) => c.querySelector(`[data-testid="tree-row-${k}"]`) as HTMLElement;
const labels = (c: HTMLElement) =>
  [...c.querySelectorAll('[data-testid^="tree-row-"]')].map((e) => e.getAttribute('data-testid')!.slice(9));
const said = (c: HTMLElement) => c.querySelector('[data-testid="said"]')!.textContent;
const mid = (el: HTMLElement, f = 0.5) => {
  const b = el.getBoundingClientRect();
  return { clientX: b.left + 120, clientY: b.top + b.height * f };
};
const ptr = (el: Element, type: string, p: object, kind: string) =>
  el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, button: 0, pointerType: kind, ...p }));
const mouse = (el: Element, type: string, p: object, more: object = {}) =>
  el.dispatchEvent(
    new MouseEvent(type, {
      bubbles: true,
      cancelable: true,
      button: 0,
      buttons: type === 'mouseup' ? 0 : 1,
      ...p,
      ...more,
    }),
  );
async function mouseDrag(c: HTMLElement, from: string, to: string, f: number) {
  const a = rowEl(c, from),
    p = mid(a),
    q = mid(rowEl(c, to), f);
  ptr(a, 'pointerdown', p, 'mouse');
  mouse(a, 'mousedown', p);
  await wait(60);
  for (let i = 1; i <= 6; i++) {
    mouse(a, 'mousemove', { clientX: p.clientX, clientY: p.clientY + ((q.clientY - p.clientY) * i) / 6 });
    await wait(30);
  }
  mouse(a, 'mouseup', q);
  await wait(60);
}
const touchEv = (el: HTMLElement, type: string, p: { clientX: number; clientY: number }) => {
  const t = new Touch({ identifier: 1, target: el, ...p, pageX: p.clientX, pageY: p.clientY });
  const live = type === 'touchend' ? [] : [t];
  el.dispatchEvent(
    new TouchEvent(type, { bubbles: true, cancelable: true, touches: live, targetTouches: live, changedTouches: [t] }),
  );
};
async function touch(c: HTMLElement, key: string, hold: number, steps: [number, number][]) {
  const a = rowEl(c, key),
    p = mid(a);
  ptr(a, 'pointerdown', p, 'touch');
  touchEv(a, 'touchstart', p);
  await wait(hold);
  let q = p;
  for (const [dx, dy] of steps) {
    q = { clientX: p.clientX + dx, clientY: p.clientY + dy };
    touchEv(a, 'touchmove', q);
    await wait(40);
  }
  touchEv(a, 'touchend', q);
  await wait(80);
}
export const MouseDrag: S = {
  name: 'Check: mouse drag',
  render: () => <Demo />,
  play: async ({ canvasElement: c }) => {
    await waitFor(() => expect(rowEl(c, 'Running')).toBeTruthy());
    await wait(150);
    await mouseDrag(c, 'Running', 'Archive', 0.5);
    await waitFor(() => expect(said(c)).toBe('drop Running in Archive'));
    await mouseDrag(c, 'Chapter 1', 'Draft', 0.2);
    await waitFor(() => expect(said(c)).toBe('drop Chapter 1 in Projects'));
    expect(labels(c).slice(0, 2)).toEqual(['Projects', 'Chapter 1']);
  },
};
export const MouseMenu: S = {
  name: 'Check: click, right-click, cmd-click',
  render: () => <Demo />,
  play: async ({ canvasElement: c }) => {
    await waitFor(() => expect(rowEl(c, 'Running')).toBeTruthy());
    await wait(150);
    const a = rowEl(c, 'Running'),
      p = mid(a);
    ptr(a, 'pointerdown', p, 'mouse');
    mouse(a, 'mousedown', p);
    mouse(a, 'mouseup', p);
    await waitFor(() => expect(said(c)).toBe('open Running'));
    ptr(a, 'pointerdown', { ...p, button: 2 }, 'mouse');
    mouse(a, 'contextmenu', p, { button: 2 });
    await waitFor(() => expect(said(c)).toBe('menu Running'));
    ptr(a, 'pointerdown', { ...p, metaKey: true }, 'mouse');
    mouse(a, 'mousedown', p, { metaKey: true });
    mouse(a, 'mouseup', p, { metaKey: true });
    await waitFor(() => expect(a.getAttribute('aria-selected')).toBe('true'));
  },
};
export const TouchHold: S = {
  name: 'Check: touch hold, drag, swipe',
  render: () => <Demo />,
  play: async ({ canvasElement: c }) => {
    await waitFor(() => expect(rowEl(c, 'Running')).toBeTruthy());
    await wait(150);
    await touch(c, 'Running', 450, []);
    await waitFor(() => expect(said(c)).toBe('menu Running'));
    await touch(c, 'Running', 40, [
      [0, -20],
      [0, -40],
    ]); // a scroll: nothing
    expect(said(c)).toBe('menu Running');
    await touch(c, 'Chapter 1', 450, [
      [0, -20],
      [0, -50],
      [0, -80],
    ]);
    await waitFor(() => expect(said(c)).toBe('drop Chapter 1 in Archive'));
    await touch(c, 'Running', 40, [
      [-20, 0],
      [-60, 0],
    ]);
    await waitFor(() => expect(c.querySelector('[aria-label="More for Running"]')).toBeTruthy());
  },
};
