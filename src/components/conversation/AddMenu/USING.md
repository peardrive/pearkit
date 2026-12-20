# The add button: adding files and media to a message

This is the guide for one **set** of pieces that always travel together. Read all of it before placing any of them;
do not assemble the set from the pieces by looking at them one by one. It ships inside the package, so an app reads it
at `node_modules/pearkit/src/components/conversation/AddMenu/USING.md`.

**Agents:** where this page says **Ask**, stop and ask the app's owner with the question as written. Never pick for
them, and never fall back to something the app already has.

## The set

| Piece                       | What it is                                                                                            |
| --------------------------- | ----------------------------------------------------------------------------------------------------- |
| `AddFanIcon`                | The button's icon: three cards fanned, with a plus. The default icon of both versions below.          |
| `AddStack`                  | Version 1 and 2: the cards that fan up out of the button like a Dock stack (grid, or the small list). |
| `AddMenu`                   | Version 3: the familiar menu over the button, one row per thing with a line that explains it.         |
| `standardAddItems`          | The things to add, in the standard order, words and colours. Both versions take its list.             |
| `Composer` (`add`)          | Where the button goes: **inside the message field, at its right end**.                                |
| `Chat` (`features.addLook`) | The whole chat places all of this itself; the app only picks the version.                             |

## Ask first: which add button?

> **Which add button should this app use?**
>
> 1. **The Dock stack** (`addLook: 'stack'`): the cards fan up out of the button in a grid, one after another, each
>    a moment after the last; on a phone, or with something above, it becomes the small list by itself.
> 2. **The small list** (`addLook: 'list'`): the same stack, always the compact list of rows over the button.
> 3. **The familiar menu** (`addLook: 'menu'`): a popover with an icon, a name and a line explaining each thing.

```
1. The Dock stack (a grid; the list by itself on a phone)

   ┌───────┐ ┌───────┐ ┌───────┐
   │   ▣   │ │   ▣   │ │   ▣   │
   │ Files │ │ Media │ │ Voice │
   └───────┘ └───────┘ └───────┘
 ( Message…                    ⊞ )  mic  send

2. The small list (always)

                    ┌───────────┐
                    │ ▣ Files   │
                    │ ▣ Media   │
                    │ ▣ Voice   │
                    └───────────┘
 ( Message…                    ⊞ )  mic  send

3. The familiar menu

       ┌──────────────────────────┐
       │ ▣ Add files              │
       │   Any file from this     │
       │   device                 │
       │ ▣ Photos and video       │
       │   From your library      │
       └──────────────────────────┘
 ( Message…                    ⊞ )  mic  send
```

`⊞` is the add button (`AddFanIcon`), inside the field at its right end; then the microphone and Send.

The answer goes in the app's own `AGENTS.md` (one line: "Add button: the Dock stack, the owner, <date>") so the next
agent does not ask again. The Storybook story **Chat/Chat → Add Looks** shows the three side by side, and
**AddMenu → Side By Side** shows the two components alone.

## How to apply it

**With the whole chat (the usual case):** nothing to place. Pick the version and pass what a pick does.

```tsx
import { Chat, chatFeatures, CHAT_ROOM } from 'pearkit';

<Chat
  features={chatFeatures({ addLook: 'stack' }, CHAT_ROOM)} // the owner's answer
  onAttach={(kind) => (kind === 'files' ? pickFiles() : pickPhotosAndVideo())}
  {...theRest}
/>;
```

**With the pieces (an app that places its own list and composer):** give the button to the `Composer`'s `add`.

```tsx
import { AddStack, Composer, standardAddItems } from 'pearkit';

const items = [
  ...standardAddItems({ files: pickFiles, media: pickPhotosAndVideo, voice: recordVoice }),
  // a source connected from a space is one more card: { key: 'gifs', kind: 'space', label: 'GIFs', icon: 'gif-solid', onSelect }
];

<Composer
  value={text}
  onChangeText={setText}
  onSend={send}
  add={<AddStack size="sm" accessibilityLabel="Add to the message" items={items} />}
  // the small list: layout="list" · the familiar menu: <AddMenu size="sm" … items={items} />
/>;
```

## Where it sits (these are the rules, not a style)

- **Inside the field, at its right end**, in the place the paperclip used to take, the same way in every app (Pearkit
  Studio is the model). It is part of the field, not a button of its own beside it.
- **The field stays one line tall** until the person types more; the button is `size="sm"` so it fits that one line,
  centred on it. Never make the field taller to fit the button.
- The row is, left to right: the field (with the add button inside its right end), the microphone, Send. Nothing else
  goes to the left of the field.
- **One height for the row** (the owner, 2026-12-16): the one-line field, the microphone and Send are the same height,
  the buttons round, a little smaller than the dock. That is the `Composer`'s `size` (`COMPOSER_HEIGHTS`: `sm` 34, `md`
  40, `lg` 44; `Chat` `composerSize`). Never size the field or the buttons with the app's own CSS; a darker field is
  `fieldClassName`.
- One add button. Not a second paperclip, not a "+" of the app's own, not a separate "attach" bar.
- The icon is `AddFanIcon` (the default; pass no `icon`). Not the plain plus, not the paperclip.

## What a press does

- A press opens the version chosen above, and only that. A second press, Escape, or a press outside closes it. A letter
  picks a thing while it is open.
- A pick calls that item's handler (`onAttach(kind)` on `Chat`). What happens next is the app's: as a rule the system's
  file or photo picker.
- The add button never opens a sheet, a drop zone or a window of dashed "add" boxes first. PearDrive's add window
  (picked files as tiles, dashed "Add files" and "Download from link" boxes) is a different thing: adding files to a
  space. If the app wants it after "Files", **ask**, and open it from the `files` handler, never in the add button's place.

## Ways it has been got wrong

Each of these happened in a real app. If you are sent back here, find yours, then do it as written above.

1. **The button outside the field, or in its bottom-left corner, with the field made two lines tall to hold it**
   (rKeyChat, 2026-12-16). It goes inside the field at its right end, on a one-line field: `Composer` `add`.
2. **The right icon on a button of the app's own** (a round button the size of Send). Use `AddStack` or `AddMenu`; they
   draw the button, its press, its open state and the cards.
3. **A dashed "add files" layout in place of the add menu** (rKeyChat, 2026-12-16, its staged copy of PearDrive's add
   window). See "What a press does".
4. **Copies of Pearkit pieces kept in the app** (`pending-pearkit/`, `GlassComposer`, `GlassDock`, an `AddFanIcon` of
   its own), because the app's Pearkit was an old checkout without these pieces. Update the app's Pearkit instead (see
   below). If a piece really is missing, add it to Pearkit; never stage a copy in the app.
5. **Picking the version for the owner.** Ask.

## Before calling it done

- [ ] The owner was asked which version, and the answer is in the app's `AGENTS.md`.
- [ ] The button is inside the field at its right end; the empty field is one line tall; the button is centred on it.
- [ ] It is `AddStack` or `AddMenu` from `pearkit`, with `standardAddItems`; no copy of either in the app.
- [ ] Open it: the Dock stack fans up as a grid on a wide window and as the list on a phone-width one (or always the
      list, or the menu, as chosen); Escape and a press outside close it; a letter picks.
- [ ] Both themes.

## Getting these pieces into an app

They are in Pearkit's `develop` from the merge of the chat work (December 2026). An app whose Pearkit does not export
`AddStack`, or whose `Chat` has no `addLook`, has an old Pearkit: point its `pearkit` dependency at a released version
or a `develop` commit (never a feature branch, never someone's working folder), then delete the app's own copies.

The other set that travels with the chat, a message with its reactions and the tools a hold opens: `../Chat/USING.md`.
