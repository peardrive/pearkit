import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { PresenceRow, type PresencePerson } from './PresenceRow';
import { Showcase } from '@/stories/helpers';

const PEOPLE: PresencePerson[] = [
  { id: 'sam', name: 'Sam', online: true },
  { id: 'ana', name: 'Ana', online: true },
  { id: 'pear', name: 'Pear', agent: true, online: true },
  { id: 'tomas', name: 'Tomas', online: false },
  { id: 'ines', name: 'Ines', online: true },
  { id: 'kofi', name: 'Kofi', online: false },
  { id: 'mai', name: 'Mai', online: true },
  { id: 'rui', name: 'Rui', online: true },
];

const meta: Meta<typeof PresenceRow> = {
  title: 'PresenceRow',
  tags: ['use/people/presence', 'use/people'],
  component: PresenceRow,
  parameters: {
    docs: {
      description: {
        component:
          'Who is around: a row of small avatars, each with its online dot (a bot is drawn with `AgentMark`), and "+N" for everyone past `max`. A person who is away is dimmed and their dot is quiet; pressing a face reports its id, so a host can open that person. Sits anywhere a group is shown — a home block, a Space header, a project page.',
      },
    },
  },
  args: { people: PEOPLE, max: 6 },
};
export default meta;
export const Playground: StoryObj<typeof PresenceRow> = {};
export const Sizes: StoryObj<typeof PresenceRow> = {
  render: () => (
    <Showcase title="A face for every size of header" className="gap-8">
      <PresenceRow people={PEOPLE} size={20} max={5} />
      <PresenceRow people={PEOPLE} size={28} />
      <PresenceRow people={PEOPLE} size={40} max={4} />
    </Showcase>
  ),
};
export const Pressable: StoryObj<typeof PresenceRow> = {
  args: { onPress: fn(), max: 4 },
};
export const Everyone: StoryObj<typeof PresenceRow> = {
  args: { max: PEOPLE.length },
};
export const Alone: StoryObj<typeof PresenceRow> = {
  args: { people: [{ id: 'sam', name: 'Sam', online: true }] },
};
