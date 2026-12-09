import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { VoiceButton } from './VoiceButton';
import type { Transcribe } from './useVoiceInput';
import type { DebugRecorder } from '@/debug/types';
import { Composer } from '@/components/conversation/Chat/Composer';
import { Text } from '@/components/foundations/Text/Text';
import { Column, Showcase } from '@/stories/helpers';

const meta: Meta<typeof VoiceButton> = {
  title: 'VoiceInput',
  tags: ['use/forms/text', 'use/media/recording', 'use/conversation/chat', 'project/studio'],
  component: VoiceButton,
  parameters: {
    docs: {
      description: {
        component:
          "Talk instead of typing. Press the microphone to record (a red dot, the clock and the level show); press again and the words are written into the field. **Nothing is sent and no audio is attached**: the words wait in the field until Send. Esc cancels. The app supplies `transcribe(audio, mime)`, so Pearkit never holds a key (Pearkit Studio sends the audio to PPQ's transcription from its main process). A failure is said in words; if only the writing failed, the recording is kept and a press tries again. `onStart` / `onStop` let an app do something while listening. In a chat: `<Composer voice={{ transcribe }} />` puts it right of the field, left of Send. For your own look: `useVoiceInput` and `VoiceButtonView`. These stories use a stand-in microphone.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof VoiceButton>;

/** A stand-in microphone: records nothing real, hands back a small webm, or refuses like a denied permission. */
function fakeRecorder(refuse = false): DebugRecorder {
  let on = false;
  return {
    start: async () => {
      if (refuse) return false;
      on = true;
      return true;
    },
    stop: async () => {
      if (!on) return null;
      on = false;
      return { blob: new Blob(['voice'], { type: 'audio/webm' }), type: 'audio/webm', seconds: 3 };
    },
    probe: async () => (refuse ? 'NotAllowedError: Permission denied' : null),
    get active() {
      return on;
    },
    stream: null,
    get error() {
      return refuse ? 'NotAllowedError: Permission denied' : null;
    },
  };
}

const SAID = 'Make the avatar a little bigger on the profile page';
const slowly =
  (text: string, ms = 300): Transcribe =>
  () =>
    new Promise((resolve) => setTimeout(() => resolve(text), ms));

function InAComposer({ transcribe, refuse }: { transcribe: Transcribe; refuse?: boolean }) {
  const [value, setValue] = useState('');
  const [sent, setSent] = useState<string[]>([]);
  const recorder = useMemo(() => fakeRecorder(refuse), [refuse]);
  return (
    <View style={{ width: 460, paddingTop: 90 }}>
      <Composer
        value={value}
        onChangeText={setValue}
        onSend={() => {
          setSent((s) => [...s, value]);
          setValue('');
        }}
        onAttach={() => {}}
        placeholder="What do you want to work on?"
        voice={{ transcribe, recorder }}
      />
      <Text variant="caption" tone="muted" style={{ padding: 10 }}>
        Sent: {sent.length ? sent.join(' | ') : 'nothing'}
      </Text>
    </View>
  );
}

export const Playground: Story = {
  render: () => <InAComposer transcribe={slowly(SAID)} />,
};

/** In the chat composer: right of the field, left of Send. Talk, stop, and the words wait in the field. */
export const InTheComposer: Story = {
  name: 'In the composer',
  render: () => <InAComposer transcribe={slowly(SAID)} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Talk instead of typing' }));
    await waitFor(() => expect(c.getByRole('button', { name: 'Stop and write it down' })).toBeTruthy());
    await userEvent.click(c.getByRole('button', { name: 'Stop and write it down' }));
    await waitFor(() => expect(c.getByText('Writing it down…')).toBeTruthy());
    await waitFor(() =>
      expect((c.getByLabelText('What do you want to work on?') as HTMLTextAreaElement).value).toBe(SAID),
    );
    // Nothing was sent: the words wait for Send.
    await expect(c.getByText('Sent: nothing')).toBeTruthy();
  },
};

export const EscCancels: Story = {
  name: 'Esc cancels',
  render: () => <InAComposer transcribe={slowly(SAID)} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Talk instead of typing' }));
    await waitFor(() => expect(c.getByRole('button', { name: 'Stop and write it down' })).toBeTruthy());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(c.getByRole('button', { name: 'Talk instead of typing' })).toBeTruthy());
    await expect((c.getByLabelText('What do you want to work on?') as HTMLTextAreaElement).value).toBe('');
  },
};

export const MicrophoneRefused: Story = {
  name: 'The microphone refused',
  render: () => <InAComposer transcribe={slowly(SAID)} refuse />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Talk instead of typing' }));
    await waitFor(() => expect(c.getByRole('alert').textContent).toMatch(/microphone was refused/));
  },
};

/** The writing fails once: the words say so, the recording is kept, and a press tries again. */
export const WritingFailsThenRetries: Story = {
  name: 'The writing fails, then a retry',
  render: () => {
    let calls = 0;
    const flaky: Transcribe = () =>
      new Promise((resolve, reject) =>
        setTimeout(() => (++calls === 1 ? reject(new Error('the service answered 502')) : resolve(SAID)), 200),
      );
    return <InAComposer transcribe={flaky} />;
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Talk instead of typing' }));
    await waitFor(() => expect(c.getByRole('button', { name: 'Stop and write it down' })).toBeTruthy());
    await userEvent.click(c.getByRole('button', { name: 'Stop and write it down' }));
    await waitFor(() => expect(c.getByRole('alert').textContent).toMatch(/502/));
    await userEvent.click(c.getByRole('button', { name: 'Try writing it down again' }));
    await waitFor(() =>
      expect((c.getByLabelText('What do you want to work on?') as HTMLTextAreaElement).value).toBe(SAID),
    );
  },
};

export const OnItsOwn: Story = {
  name: 'On its own',
  render: () => {
    const [text, setText] = useState('');
    const recorder = useMemo(() => fakeRecorder(), []);
    return (
      <Column width={420}>
        <Showcase>
          <VoiceButton transcribe={slowly(SAID)} recorder={recorder} onText={setText} />
          <Text variant="body">{text || 'Press the microphone, then press it again.'}</Text>
        </Showcase>
      </Column>
    );
  },
};

/** The real microphone (the browser asks first). The words are a stand-in: they say how long the recording was. */
export const RealMicrophone: Story = {
  name: 'With the real microphone',
  render: () => {
    const [value, setValue] = useState('');
    const describe: Transcribe = async (audio, mime) => `(${Math.round(audio.size / 1024)} KB of ${mime})`;
    return (
      <View style={{ width: 460, paddingTop: 90 }}>
        <Composer value={value} onChangeText={setValue} onSend={() => setValue('')} voice={{ transcribe: describe }} />
      </View>
    );
  },
};
