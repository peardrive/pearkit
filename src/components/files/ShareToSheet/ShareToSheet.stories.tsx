import React, { useState } from 'react';
import { View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/components/buttons/Button/Button';
import { Text } from '@/components/foundations/Text/Text';
import { ShareToSheet } from './ShareToSheet';
import { targetWords, type SharePlace } from './shareToLogic';

const PLACES: SharePlace[] = [
  { id: 'notes', name: 'My notes', detail: 'Only you' },
  {
    id: 'peardrive',
    name: 'PearDrive',
    group: 'Anjou',
    places: [
      { id: 'general', name: 'General' },
      { id: 'sync', name: 'Sync speeds' },
      { id: 'old', name: 'Release 0.9', closed: 'This conversation is archived.' },
    ],
  },
  { id: 'lab', name: 'rKeyChat Lab', group: 'Anjou', places: [{ id: 'general', name: 'General' }] },
  { id: 'design', name: 'Pearkit and design', group: 'Anjou', places: [{ id: 'general', name: 'General' }] },
  { id: 'family', name: 'Family photos', group: 'Home' },
  { id: 'board', name: 'Board', group: 'Work', closed: 'Only the host shares files here.' },
  { id: 'audible', name: 'Bitcoin Audible', group: 'Work', places: [{ id: 'general', name: 'General' }] },
];

function Demo({ places, files, fails }: { places: SharePlace[]; files: string[]; fails?: boolean }) {
  const [open, setOpen] = useState(false);
  const [said, setSaid] = useState('');
  return (
    <View className="items-start gap-3 p-4">
      <Button size="sm" variant="secondary" label="Share to…" onPress={() => setOpen(true)} />
      {said ? <Text variant="body-sm">{said}</Text> : null}
      <ShareToSheet
        open={open}
        onClose={() => setOpen(false)}
        files={files}
        places={places}
        onShare={async (target, note) => {
          await new Promise((r) => setTimeout(r, 500));
          if (fails) throw new Error('It is not on this device yet. Download it first.');
          setSaid(`Shared to ${targetWords(target)}${note ? `, with “${note}”` : ''}`);
        }}
      />
    </View>
  );
}

const meta: Meta<typeof Demo> = {
  title: 'ShareToSheet',
  tags: ['use/files/sharing', 'use/conversation/chat', 'project/rkeychat'],
  component: Demo,
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Playground: Story = { args: { places: PLACES, files: ['sync-speeds.html'] } };
/** Few places: no search. A place with one conversation is picked at a press. */
export const AFewPlaces: Story = { args: { places: PLACES.slice(0, 4), files: ['plan.md', 'ridge.jpg', 'notes.txt'] } };
/** The app could not share it: the window stays, with the app's words. */
export const CouldNotShare: Story = { args: { places: PLACES, files: ['big-film.mov'], fails: true } };
export const NowhereYet: Story = { args: { places: [], files: ['plan.md'] } };
