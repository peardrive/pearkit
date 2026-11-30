# Debug notes

A debug note is a voice recording of someone explaining what went wrong, with a timed trace of everything they did while the recording ran. The person presses the microphone, talks while they keep using the app, and presses again. The app saves the voice and the steps together, so another person can listen to a sentence and then read exactly what happened around that moment.

Every Anjou app gets this module, and it is the same code everywhere. That matters because the reading side is shared too: a note made in one app can be opened by the same reader in another.

## What the module gives you

`createDebugNotes(options)` is the headless part. It wires together the recorder, the trace and, on the web, the document capture. It returns the trace, the recorder, an `uninstall` function and the microphone helpers.

`DebugNotesButton` is the ready-made button. It shows a microphone and a label when idle, turns red with a live level and a `m:ss · steps` readout while recording, and goes grey when the app can run a note without a microphone.

`useDebugNotes(notes)` is for apps that want their own UI around the note. It returns the live state: whether a note is active, the audio, the elapsed seconds, the step count and any error.

`useMicLevel(stream)` turns a stream into five bar heights on the web. The smaller exports, `createTrace`, `createWebRecorder`, `createUnavailableRecorder`, `installCapture`, `domPath` and `noteId`, are there for apps that compose their own version of the feature.

## Mounting it

Create the notes object once, at module scope or inside a `useMemo`, because it owns the recorder and the document listeners. Creating it on every render would install the listeners again and again.

```tsx
import { createDebugNotes, DebugNotesButton } from 'pearkit';

const notes = createDebugNotes({
  app: 'peardrop',
  save: async ({ id, meta, steps, blob, type }) => {
    // store note.<ext>, trace.jsonl (one JSON step per line), note.json
    await api.saveDebugNote(id, meta, steps, blob, type);
  },
  where: () => ({ space: current.space, path: current.path }),
  region: (el) => el.closest('[data-region]')?.getAttribute('data-region'),
  describe: (el) => (el.dataset.path ? { text: `file ${el.dataset.path}`, data: { path: el.dataset.path } } : null),
});

<Toolbar>
  …
  <DebugNotesButton notes={notes} onStopped={() => refresh()} />
</Toolbar>;

notes.trace.step('state', `files ${n} · peers ${p}`, undefined, { group: 'state' });
```

Call `notes.uninstall()` if the app unmounts the feature.

## What the app supplies

The `save` function is the store. It receives the note's id, its metadata, its steps, the recorded blob and the recording type. `blob` is null when no voice was recorded, and `meta.noAudio` explains why. A common convention is one pearcore space per app for notes, shared read-only by link.

`where()` describes what is on screen, such as the current space, path or view. It is stamped on the first step and merged into `note.json`.

`region(el)` and `describe(el)` are web-only helpers that make the trace readable. `region` says which area of the screen an element belongs to, such as the sidebar, toolbar, grid or a modal. `describe` says what a clicked thing is, for example “file IMG_5238.MOV” with its path. Give selectable things stable names through `data-name`, `data-path` or `aria-label`; the trace can only be as clear as those names.

`onIdleClick` on the button is the place to open a dialog before a note starts. You might let the person choose a microphone with `recorder.mics()` or show a refusal from `recorder.probe()` before they talk. When they are ready, call `notes.trace.start()`.

## Writing the note while it records

By default a note lives in memory until it is saved. Pass a `sink` if you want it written as it happens, so a crash, a closed window or a button that stops responding does not lose the recording.

```ts
createDebugNotes({
  app: 'my-app',
  sink: {
    begin: ({ id, type, meta }) => store.begin(id, type, meta),
    chunk: async (id, blob) => store.append(id, await blob.arrayBuffer()), // about one a second
    steps: (id, steps) => store.steps(id, steps), // the whole list, every few seconds
  },
  save: ({ id, meta, steps, blob, streamed }) => store.finish(id, meta, steps, streamed ? null : blob),
});
```

`streamed` is true when every piece reached the sink. If a sink call fails, the trace stops using it and `save` receives the whole recording in `blob`, just as it would without a sink. In a pearcore space, write through PearDrive's write gate so the space never sees a half-written file.

Stopping is safe to ask for twice. `trace.stop()` and `recorder.stop()` answer a repeated request with the stop already under way, and a recorder that never confirms is given up on after a few seconds while keeping what it recorded. It is worth giving the app a second way to stop a note, such as a menu item or a shortcut that calls `notes.trace.stop()`.

## Platforms

On the web and in Electron, everything is available. The recorder uses `MediaRecorder`, which produces `audio/webm` in Chromium and `audio/mp4` in Safari. The capture listens on `document` in the capture phase, so even handlers that stop propagation are seen. On macOS, the Electron app needs microphone permission; a refusal appears as `NotAllowedError` in `recorder.error` and in `note.noAudio`.

On React Native, the trace, `useDebugNotes` and the button work, but there is no DOM to capture. The app calls `trace.step()` from its own handlers for navigation and taps on named things. There is also no `MediaRecorder`, so pass a recorder built on expo-av or a similar library with the same `start`, `stop`, `active`, `stream` and `error` members, or let the default `createUnavailableRecorder()` run the note as steps only.

## The files

A note is a folder named after its id, which is the start time, for example `2026-11-08T03-12-45`. It contains up to three files.

The voice file is named after its container, such as `note.webm`, `note.mp4`, `note.m4a` or `note.ogg`. It is absent when there was no audio.

`trace.jsonl` has one step per line. Each step is `{ t, kind, text, data?, until?, times? }`. The `kind` is usually a UI action such as `click`, `tap`, `right-click`, `dblclick`, `scrollbar`, `scroll`, `focus`, `key`, `log`, `state` or `error`, and an app can add kinds of its own. A click's data can include where it happened, the element, its rectangle, the action and any modifiers. Typed text and unmodified keys are never recorded. Repeats of one step within two seconds fold into one with `until` and `times`, and a run of one group, such as scrolling, becomes a “from → to” summary.

`note.json` holds the metadata: when the note started, how many seconds it ran, how many steps it has, the app name, the browser or device details, the window size, whatever `where()` returned, and the `noAudio` reason if there was one.

## Reading a note

Transcribe the voice, then read it in sentences. For each sentence, look at the steps between it and the next sentence. The clock is what joins the two: a step at `t: 41.2` happened while the sentence around 0:41 was being spoken. The goal is one issue per sentence, not a transcript with a separate list of events.

## Moving an app from `pear-ui/debug`

The old `mountDebugNotes({ app, save, where, region, describe, onIdleClick, onStopped })` becomes `createDebugNotes({ app, save, where, region, describe })` plus a `<DebugNotesButton notes={…} onIdleClick onStopped />`. The names on the returned object, such as `trace`, `recorder`, `micId` and `pickMic()`, stay the same. The saved files are byte-for-byte the same, so readers and stores do not need to change.

The design has a history in pearcast (`docs/NOTES-MODE.md`), rKeyChat (`docs/debug-notes-module.md`) and the framework-free copy in `pear-ui/debug/`. This is that module as part of pearkit.
