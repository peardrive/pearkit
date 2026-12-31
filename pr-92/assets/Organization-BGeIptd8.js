import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{F as t}from"./iframe-P1akJgzi.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-DcUoq5io.js";var s;function c(){return(c=e((()=>{s=`# Working with Pearkit

Pearkit is the one shared library of interface pieces for every PearDrive app. This page is the whole set of rules
for using it and adding to it. It is written for people and for coding agents alike: hand it to either.

## Using Pearkit in an app

1. **Look here before building anything.** If a piece exists, use it. If it nearly fits, change it here; don't copy
   it into the app.
2. **Import by name from the front door, and nowhere else.**

   \`\`\`ts
   import { Button, Scrubber, useTheme } from 'pearkit';
   import { installUpdate } from 'pearkit/electron'; // Electron main process only
   \`\`\`

   Never import from a folder inside the package (\`pearkit/src/...\`, \`pearkit/lib/...\`). Folders move; names don't.

3. **Colours, type and spacing come from the theme.** No hard-coded colours in an app's own screens either.

## Where a piece goes

Every piece has **one home category**, and the category is the folder the piece lives in:
\`src/components/media/Scrubber/\`. Storybook takes the sidebar section from that folder, so the
category is recorded once and the story's \`title\` is just the piece's name (\`title: 'Scrubber'\`).
Folder names are camelCase and, where a single word will do, one word. Ask one question:

> **What is the person making when they reach for this?**

- **Foundations** — the look everything shares: colour, type, icons and themes.
- **Buttons** — things you press.
- **Input** — things you type or drop into.
- **Feedback** — things that tell you something.
- **People** — who someone is.
- **Files** — showing, listing and sending files.
- **Media** — playing and editing audio and video.
- **Conversation** — chat, comments and reactions.
- **Frame** — the window and how you move around it.
- **Tools** — ready-made features every app carries.
- **Layouts** — whole screens, built only from the pieces above.

How to choose:

- **General beats specific.** A button used in a video editor is still a button: Buttons. Only a piece
  that makes no sense outside one kind of work goes in that kind's category (a trim strip: Media).
- **Size does not change the category.** A play button, a scrub bar and the whole player are all Media. Small
  single pieces and assembled ones live side by side.
- **A whole screen is a Layout.** A podcast player screen (artwork, player, controls, settings) is a Layout made
  from Media pieces. If a Layout needs markup of its own, a piece is missing: add the piece.
- **Nothing fits?** Pick the closest and say so in the pull request. A new category is added only when three or
  more pieces share a job no category covers; add it to the list above, add its folder and \`titlePrefix\` to
  \`COMPONENT_CATEGORIES\` in \`.storybook/main.ts\`, and add it to the sidebar order in \`.storybook/preview.tsx\`, in
  the same pull request.
- **Moving a piece to another category is free.** Move the folder. Its Storybook section follows, and no import
  changes: everything across folders is imported as \`@/components/<category>/<Piece>/…\`.

### One folder per piece, or one per family

A folder is named for what a person reaches for, and there are two honest shapes:

- **A piece.** The folder is the piece's name, \`<Name>/<Name>.tsx\` is the piece, and its story is
  \`title: '<Name>'\`. The other files beside it are its parts: imported by it and by nothing else, not exported
  from \`src/components/index.ts\` on their own, and listed under the piece's \`subcomponents\` in its story. The
  folder never carries a broader word than the piece: \`feedback/CountBadge/CountBadge.tsx\`, not
  \`feedback/Badge/CountBadge.tsx\`.
- **A family.** Several pieces that are made to be used together and none of which is the whole (\`Chat\`,
  \`Social\`, \`Setup\`, \`Order\`, \`Transfer\`, \`ShareState\`). The folder names the family, and the family has a story
  titled with the family name. A piece inside a family that a person also reaches for on its own keeps its own
  story, titled \`'<Family>/<Piece>'\` (\`Chat/AskCard\`, \`Social/CommentBox\`); a piece that only appears inside the
  family does not.

Nothing else is shared: a folder is never a second category, and a new family is a sentence in the pull request
saying why its pieces cannot stand alone.

## Names are the promise

Apps break when a name changes, never when a piece moves. So:

1. **A name is permanent once it is released.** Choose it for what the piece is, not for the app it came from:
   \`Scrubber\`, not \`PearcastScrubber\`. No app names inside names.
2. **A rename keeps the old name.** Export the new name, keep the old one as an alias marked \`@deprecated\`, and
   leave it for at least one release. The same goes for a prop: add the new one, keep the old one working.
3. **Removing a name is a breaking change.** It needs a major changeset with a note on what to use instead.
4. **The list is checked.** \`scripts/public-names.txt\` holds every name apps can import. The build fails if a
   listed name disappears, or if a new name is not on the list. After adding a name on purpose:

   \`\`\`sh
   UPDATE_NAMES=1 npx vitest run --project unit organization
   \`\`\`

   and commit the changed list. Never delete a line from it to make the check pass.

## What a piece is for: tags

The folder is a piece's one place on the shelf. Tags say everything it is used for, across shelves, so a person
looking for "everything for a chat" finds Chat, MarkdownText, EmojiPicker and MediaViewer together. They use the
one tag model every app uses (\`pearkit/tags\`, see Docs → Tags and filters): \`namespace/path\`, where a deeper path
sits inside a shorter one.

- **\`use/\`** — what a person is making when they reach for it. Every story has at least one. \`use/conversation\`
  covers \`use/conversation/chat\` and \`use/conversation/comments\`; \`use/media\` covers playback, editing,
  recording and viewing.
- **\`project/\`** — which apps use it (\`project/peardrop\`, \`project/rkeychat\`, …). Optional.

They go on the story's meta, after the title:

\`\`\`ts
const meta = { title: 'Chat', tags: ['use/conversation/chat', 'project/rkeychat'], component: MessageList };
\`\`\`

The allowed values are in \`stories/catalog.ts\`. A tag that is not there fails the build; a new one is a new line
there, in the same pull request as the piece that needs it. In Storybook, the filter button beside the search box
lists every tag; Pearkit Studio reads the same tags.

Never build a second tag or filter model in an app or in Pearkit: a gap is added to \`src/tags\` or \`src/filter\`.

## Icons: one set

Every icon is an SVG in \`icons/<set>/\` and is drawn by \`<Icon name>\`. The set says only where a drawing came from
(Figma, Phosphor, drawn for Pearkit; the media player's are \`player-…\`, the file views' \`file-…\`). A piece never
carries its own icon shapes. After adding an SVG, run \`npm run icons\`, and give the icon its uses in
\`ICON_USES\` in \`stories/catalog.ts\` (the type check refuses an icon without one). The Icons page filters the one
set by use: the media icons are a view of the same icons, never a copy.

**Gilded marks.** The few marks that should stand out are drawn with \`<Icon gilded="gold">\` (a gold gradient, a thin
rim, a sheen, a short shadow), \`gilded="grey"\` for off or offline. The favourites star is always \`star-solid\`,
gilded gold when favourited and gilded grey when not; never a thin-outline star. The host is shown with the crown:
\`<Avatar mark="host">\` (or \`host-offline\`) on a picture, \`HostBadge\` on detailed pages and a person's list of Spaces.

## Sets of pieces: read the set's guide first

Many pieces are made to be used together, the same way in every app: a message, the reactions it was given and the
tools a hold opens (the emoji, Reply, Copy, Details, Delete) are one set; the add button, its fan of cards or its menu,
and its place inside the message field are another; the emoji reactions under anything a person can react to are a
third.
Such a set has a guide, \`USING.md\`, in its folder. It names every piece in the set, what to **ask** the owner before
building, the code to apply it, the rules of where things go, the ways it has been got wrong in real apps, and a list to
check before calling it done. It ships in the package (\`node_modules/pearkit/src/components/...\`), so an app's agent
reads the same page.

- **Before using any piece of a set, read its guide, all of it.** Do not put a set together by looking at its pieces
  one at a time.
- **Where a guide says Ask, ask the owner**, with the question as written, and record the answer in the app's own
  \`AGENTS.md\`. Never pick for them.
- **An agent sent back to a guide** ("this is what you did wrong") finds its mistake under "Ways it has been got
  wrong", then applies the set as written.
- **A new mistake goes into the guide** the same day, under "Ways it has been got wrong": the app, the date, what was
  done, what is right.
- A new set gets a guide in the same pull request, listed here.

The guides:

- \`src/components/conversation/Chat/USING.md\`: a message calm at rest with what it was given on its edge; the held
  view (the emoji pill, the time, Reply, Copy, Details, Delete, and the app's own lines), the Details page, and an
  agent's working line on the field. A comment is a message. Under a post or a file the bar is \`SocialBar\` with
  reactions, never a row of tools.
- \`src/components/conversation/AddMenu/USING.md\`: the add button for files and media, its three versions, and its
  place inside the message field.
- \`src/components/conversation/EmojiReactions/USING.md\`: emoji reactions, the one way everywhere: the chips, the add
  button, the one emoji pill and every emoji behind its last button; \`SocialBar\` for a post or a file.

## Pieces that come in more than one version

Some pieces exist in two versions on purpose, and the app's builder picks. When someone asks for one of these
without saying which, **ask which one** before building; never pick for them.

- **The chat's add button** (the owner, 2026-12-09 and 2026-12-16), three versions: \`AddStack\`, the cards that fan up
  out of the button like a Dock stack (a grid where there is room, the list on a phone); \`AddStack layout="list"\`,
  always the small list; and \`AddMenu\`, the familiar popover, one row per thing with a line that explains it. All take
  the same \`items\` (\`standardAddItems(...)\`, plus sources connected from a space) and go in the \`Composer\`'s \`add\`,
  inside the field at its right end; \`Chat\` picks with \`features.addLook\`. Pearkit Studio uses the Dock stack. The
  question to ask, word for word: \`src/components/conversation/AddMenu/USING.md\`.

## Branches: one road into the library

1. **A piece exists when it is in \`develop\`.** Work on a branch is a draft.
2. **Every pushed branch gets a pull request the same day**, a draft one if it is not ready. That is what makes it
   visible on GitHub and in Pearkit Studio.
3. **No integration branches.** An app that needs a piece before it is released builds from a \`develop\` commit,
   never from a branch that merges other branches together.
4. **Apps build from released versions**: a release tag, not a branch and not a folder on someone's machine.

## Adding a piece: the checklist

1. \`src/components/<category>/<Name>/<Name>.tsx\` (or a family folder, above), plus \`index.ts\`, exported from
   \`src/components/index.ts\`. One folder per piece or family inside the folder of its category; the category
   folder holds no files of its own.
2. \`src/components/<category>/<Name>/<Name>.stories.tsx\` with \`title: '<Name>'\` (or \`'<Family>/<Piece>'\`; the
   category comes from the folder), at least one \`use/\` tag, a \`Playground\` story and at least one story showing
   the real variants.
3. React Native primitives only, styled with \`className\` and theme tokens, icons through \`<Icon>\`. Works in both
   built-in themes. A pop-up window is \`AppModal\` (\`import { AppModal as Modal } from '@/utils/AppModal'\`), never
   React Native's \`Modal\`: on iPhone one pop-up opened from another froze the whole app, and AppModal queues them
   (\`src/modals.test.ts\` checks). Apps use Pearkit's \`AppModal\` too, so there is one queue.
4. Update the names list (command above) and add a changeset (\`npm run changeset\`).
5. Pull request into \`develop\`, titled \`type(Name): subject\` with a lowercase subject, for example
   \`feat(Scrubber): add chapter marks\`.

The longer guide to the code itself is \`CONTRIBUTING.md\`.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Docs/Organization`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};