# ShareState

The universal states of a share: one word, one colour and one progress bar for each state, the same in every app and every layout. An app works out which state a share is in; this piece decides everything a person sees about it.

See it in Storybook: `npm run storybook`, then open the Files category.

## The vocabulary

An **active** share is finished and available. It is green, has no bar and needs no action.

A **sharing** share is on its way out. It says “Sharing 12%”, is amber, and shows a moving bar.

A **downloading** share is on its way in. It says “Downloading 48%”, is amber, and shows a moving bar with a Pause action.

A **starting** share has begun but has not produced a percentage yet. It says “Starting”, is amber, and shows a moving bar with a Pause action.

A **waiting** share is held up by something outside the share, such as the other side not being there yet. It says “Waiting 23%”, is amber, and shows a flat, faint amber bar with a Pause action. Waiting is not paused: it carries on by itself when the other side appears.

A **paused** share was stopped by the person. It says “Paused 23%”, is amber, and shows a flat grey bar with a Resume action. Paused is only ever the person's own choice, and it never restarts by itself.

An **inactive** share is switched off. It says “Inactive”, is grey, and the row is drawn fainter. Only a share that is switched off is dimmed; a file that is here is never dimmed.

A **choose** state invites the person to pick files. It says “Choose files”, is amber, and has no bar.

An **attention** state says what is wrong, such as “Not enough space”. It is red and has no bar.

## The rules it holds

Green means finished, amber means not finished, grey means off and red needs the person. The three amber states that are not moving are told apart by the bar, not by another colour.

A share has one state, never a chain. There is no “Saved · Sharing” and no “Paused · sender offline”. Why a share is waiting belongs in its details window.

Waiting and paused look similar but mean different things. Waiting continues on its own; paused waits for the person. Keeping them separate is what makes the pause button trustworthy.

The line never includes the type of file. “Picture” and “Video” are shown by the icon, not written next to the state.

## Using it

```ts
import { describeShareState, ShareProgressBar } from '.../ShareState';

const view = describeShareState({ kind: 'downloading', percent: 48 });
// view.label "Downloading 48%", view.tone "busy", view.bar { look: 'moving', value: 0.48 },
// view.toggle "pause", view.dim false
```

`ShareProgressBar` has the look of pearkit's progress bar and needs only `react-native-svg`, so an app that copies the piece needs nothing else. `shareBarColorsFrom({ busy, good })` makes its colours from the app's own amber and green. `FileViews` uses both: `transferStatus()` speaks these words, and the expanded row draws the bar from a file's `bar`.
