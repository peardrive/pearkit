import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { DebugNotesButton } from './DebugNotesButton';
import { createDebugNotes, createUnavailableRecorder, type SaveNoteInput } from '@/debug';
import { Button } from '@/components/buttons/Button/Button';
import { Card } from '@/components/frame/Card/Card';
import { SearchField } from '@/components/input/SearchField/SearchField';
import { SectionLabel } from '@/components/frame/SectionLabel/SectionLabel';
import { Text } from '@/components/foundations/Text/Text';
import { Toolbar, ToolbarSpacer } from '@/components/frame/Toolbar/Toolbar';

const meta: Meta<typeof DebugNotesButton> = {
  title: 'DebugNotesButton',
  tags: ['use/debugging'],
  component: DebugNotesButton,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The debug-notes button every app gets (pearcast\'s look). Idle: a mic and a label. `variant="compact"`: just the mic, and the red circle with three bars while recording. Recording: red, a five-bar level following the voice, and `m:ss · steps`. Without a microphone: grey, steps only, and the reason is kept on the note. Press to start, press again to stop; `save` receives `{ id, meta, steps, blob }`. Pair it with `createDebugNotes` (headless) and `useDebugNotes`.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof DebugNotesButton>;

/** A small app to click around in while a note records; the saved notes appear underneath. */
function Playground({ noMic, variant }: { noMic?: boolean; variant?: 'expanded' | 'compact' }) {
  const [saved, setSaved] = useState<SaveNoteInput[]>([]);
  const [view, setView] = useState('Files');
  const notes = useMemo(
    () =>
      createDebugNotes({
        app: 'storybook',
        where: () => ({ view }),
        describe: (_target, hit) => {
          const f = hit.closest('[data-file]')?.getAttribute('data-file');
          return f ? { text: `file ${f}`, data: { path: `/Photos/${f}` } } : null;
        },
        save: async (note) => {
          setSaved((s) => [note, ...s]);
          return { stored: true };
        },
        recorder: noMic ? createUnavailableRecorder('NotAllowedError: Permission denied') : undefined,
        log: (level, msg) => console[level === 'error' ? 'error' : 'log'](`[debug-notes] ${msg}`),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [noMic],
  );
  useEffect(() => () => notes.uninstall(), [notes]);
  useEffect(() => {
    notes.trace.step('state', `view ${view}`, undefined, { group: 'view' });
  }, [notes, view]);

  return (
    <View className="min-h-[560px] bg-background">
      <Toolbar>
        <Text variant="body-lg">PearDrop</Text>
        <ToolbarSpacer />
        <SearchField placeholder="Search" className="w-56" />
        <DebugNotesButton notes={notes} variant={variant} onStopped={(s) => console.log('stopped', s)} />
      </Toolbar>
      <View className="flex-row gap-5 p-5">
        <View className="w-60 gap-2" accessibilityRole={'navigation' as never} aria-label="sidebar">
          <SectionLabel label="Library" />
          {['Files', 'Shared', 'Peers'].map((v) => (
            <Button
              key={v}
              label={v}
              variant={view === v ? 'secondary' : 'ghost'}
              size="sm"
              onPress={() => setView(v)}
              className="self-stretch"
            />
          ))}
        </View>
        <View className="flex-1 gap-3" aria-label="grid" accessibilityRole={'main' as never}>
          <Text variant="title">{view}</Text>
          <View className="flex-row flex-wrap gap-3">
            {['IMG_5238.MOV', 'notes.md', 'lego-7min.mp4', 'peardrive_v0.6.112.zip'].map((f) => (
              <Card key={f} className="w-44 p-3" {...({ dataSet: { file: f } } as object)}>
                <Text variant="body" truncate>
                  {f}
                </Text>
                <Text variant="caption" tone="muted">
                  click me while recording
                </Text>
              </Card>
            ))}
          </View>
          <Text variant="caption" tone="muted">
            Start a note, talk, click a few things, use ⌘K, scroll, then press the button again. The note lands below.
          </Text>
        </View>
      </View>
      <View className="gap-3 px-5 pb-5">
        <SectionLabel label={`Saved notes (${saved.length})`} />
        {saved.map((n) => (
          <Card key={n.id} className="gap-2 p-3">
            <Text variant="body-lg">
              {n.id} · {n.meta.seconds}s · {n.steps.length} steps
              {n.blob ? ` · audio ${Math.round(n.blob.size / 1024)} KB (${n.type})` : ` · NO AUDIO: ${n.meta.noAudio}`}
            </Text>
            <ScrollView className="max-h-56" nestedScrollEnabled>
              {n.steps.map((s, i) => (
                <Text key={i} variant="caption" tone="muted" style={{ fontFamily: 'ui-monospace, Menlo, monospace' }}>
                  {s.t.toFixed(1).padStart(6)} {s.kind.padEnd(11)} {s.text}
                  {s.times ? ` ×${s.times}` : ''}
                </Text>
              ))}
            </ScrollView>
          </Card>
        ))}
      </View>
    </View>
  );
}

export const Default: Story = {
  name: 'In a toolbar',
  render: () => <Playground />,
};

export const Compact: Story = {
  name: 'Compact (phone, crowded bar)',
  parameters: {
    docs: {
      description: {
        story:
          '`variant="compact"`: a round mic when idle; recording, a red circle with three bars and nothing else. The time and steps are in the accessibility label.',
      },
    },
  },
  render: () => <Playground variant="compact" />,
};

/** Both variants side by side, each with its own note: top row records a voice, bottom row has no microphone. */
function SideBySide() {
  const notes = useMemo(
    () =>
      [false, false, true, true].map((noMic) =>
        createDebugNotes({
          app: 'storybook',
          save: async () => ({ stored: true }),
          recorder: noMic ? createUnavailableRecorder('NotAllowedError: Permission denied') : undefined,
        }),
      ),
    [],
  );
  useEffect(() => () => notes.forEach((n) => n.uninstall()), [notes]);
  return (
    <View className="gap-4 bg-background p-6">
      <Text variant="caption" tone="muted">
        Press any of them. Top row records a voice; bottom row has no microphone (grey).
      </Text>
      {[0, 2].map((row) => (
        <View key={row} className="flex-row items-center gap-4">
          <DebugNotesButton notes={notes[row]!} />
          <DebugNotesButton notes={notes[row + 1]!} variant="compact" />
        </View>
      ))}
    </View>
  );
}

export const Variants: Story = {
  name: 'Expanded and compact',
  render: () => <SideBySide />,
};

export const NoMicrophone: Story = {
  name: 'Without a microphone',
  parameters: {
    docs: {
      description: {
        story:
          'The recorder was refused: the note runs grey, keeps every step, and `note.json` carries `noAudio` with the reason.',
      },
    },
  },
  render: () => <Playground noMic />,
};
