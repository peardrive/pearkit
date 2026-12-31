# A message, what it was given, and its tools: reactions, Reply, Copy, Details, Delete

This is the guide for one **set** of pieces that always travel together: a message in a chat, the reactions it was
given, and the tools a person has for it (the emoji, Reply, Copy, Details, Delete). Read all of it before placing any of
them; do not assemble the set from the pieces by looking at them one by one. It ships inside the package, so an app
reads it at `node_modules/pearkit/src/components/conversation/Chat/USING.md`.

When someone says "emoji reactions and the options for the posts", this whole page is what they mean, the same way in
every app. There is one way to react, everywhere (the owner, 2026-12-31): the chat's. A comment is a message. Under a
post or a file the bar is `SocialBar` with the same reactions. The reactions by themselves: `../EmojiReactions/USING.md`.

**Agents:** where this page says **Ask**, stop and ask the app's owner with the question as written. Never pick for
them, and never keep what the app already has instead.

## The set

**A chat message is calm at rest** (the owner, 2026-12-20): its words, and on its bottom right edge what it was given.
Nothing else: no row of tools, no time, no button. Its tools are one hold away.

```
  At rest                                 Held (a hold on a touch screen, a plain click with a pointer)

  Your message, in its bubble             (mark) Pear                    <- who wrote it, over it ("You" for mine)
                        [❤️ 3] [😂 1]     The message, where it was, the page behind it dimmed
   the reactions given, on the edge,                     [❤️ 3] [😂 1]
   mine in gold; a press on one gives     ( ❤️ 😂 🤔 🔥 👍 👎 😮  more )  <- one pill, seven and the rest
   it or takes mine back                  ┌ Today 2:41 PM · worked 48 s   <- the time is the first line
                                          │ Reply
                                          │ Copy
                                          │ Details                       <- a whole page, like a note
                                          └ Delete                        <- only where allowed; asks first
                                          (<)                             <- the way back, bottom left
```

Reply, Copy, Details and Delete are a small list of an icon and a word each (`reply-solid`, `copy-solid`,
`list-solid`, `trash-solid`). "more" is the `emoji-add` icon; it opens every emoji in the pill's place, with a search under them.

| Piece                                              | What it is                                                                                                                              |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `Chat`                                             | The whole chat. Does all of this for every message by itself. Use it when you can.                                                      |
| `MessageList` with `actions="hold"`                | The messages, each calm at rest, and the held view, for an app that places its own list.                                                |
| `HeldMessage`                                      | The held view itself: the author, the message, the emoji pill, the list. For an app that draws its own rows (`MessageRow` `onHold`).    |
| `MessageDetails`                                   | The Details page: who and when, what the agent did on the way (`ChatStep`), the whole message to select and copy, and the way back.     |
| `WorkLine`                                         | What an agent is doing right now, one short line on top of the message field (`Chat` `workLine`); it also carries Allow and Refuse.     |
| `phraseOf`, `askWords`, `heldActs`, `quickEmoji`   | The rules: the words of the working line, the lines of the list, the seven emoji.                                                       |
| `HeldLine`                                         | A line of the app's own in the held list (`HeldMessage` `more`, `MessageList` and `Chat` `heldMore`), before Delete.                    |
| `SocialBar` with `onReact`                         | The bar under a post or a file: Comment, the reactions and the add button, Share. Never a row of tools.                                 |
| `EmojiReactions`                                   | The reactions alone, under anything else: `ReactionRow` + `ReactionAddButton` + `ReactionBox`. Its guide: `../EmojiReactions/USING.md`. |
| `EmojiPill`, `EmojiEvery`                          | The emoji pill and the list of every emoji, the same ones in the held view and in the add button's box.                                 |
| `toggleReaction`, `mergeReactions`, `REACTION_SET` | The rules: the heart, the counts, mine, the standard set.                                                                               |
| `MadeTile`, `ApprovalCard`                         | Things an agent made, and its approval ask. A made thing keeps its reactions under it; Reply, Copy and Delete are in its menu.          |

**There is no row of tools any more.** The row under every message (reactions, an emoji button, Reply, Copy, Delete)
was the way before 2026-12-20. It was removed from Pearkit on 2026-12-31, with its switches. A chat message, and a
comment, is held. A post or a file has `SocialBar`. Nothing else stands under them.

## Ask first

> **Who may delete a message in this app?**
>
> 1. **Two kinds** (the rule for rooms and spaces, the owner, 2026-12-16): anyone may delete any message **for
>    themselves** (this device only), and its author, the person an agent works for, or the room's owner may delete it
>    **for everyone**. A message every person deleted becomes **lost**. Pass `onDeleteForMe`, `onDeleteForEveryone`
>    and `roomOwnerId`; give agents `onBehalfOf`.
> 2. **One kind, only its author** (`onDelete`; a one-person chat such as Pearkit Studio's).
> 3. **One kind, its author and the room's owner** (`onDelete` with `canDelete`).
> 4. **Nobody** (`features.delete: false`).

> **Where should it show who is talking?**
>
> 1. **An avatar column** (`avatars: 'column'`, the default): the picture or the agent's mark beside each run, the
>    name over its first message.
> 2. **Name line** (`avatars: 'line'`, `textScale: 1.1`): no column; a small line over the first message of a run
>    with the author's mark and name in their colour; the bubbles reach the whole width and the words are 10% bigger.
>    More words on the screen (rKeyChat, the owner's pick, 2026-12-16).

> **Which add button should the message field have?** (the question in `../AddMenu/USING.md`)

Write the answers in the app's own `AGENTS.md`, dated, so the next agent does not ask again. Nothing else here is a
choice: the order, the icons, the pill, the list and the colours are the same in every app.

## How to apply it

**The whole chat (the usual case):**

```tsx
import { Chat, chatFeatures, CHAT_ROOM, toggleReaction } from 'pearkit';

<Chat
  me={me}
  messages={messages}
  features={chatFeatures({ addLook: 'stack' }, CHAT_ROOM)} // a room; CHAT_SIDEBAR for a chat beside something
  // messages are calm and open by a hold: nothing to pass for it
  onSend={(text, { replyTo, refs }) => send(text, replyTo, refs)}
  onReact={(messageId, c) => react(messageId, c)} // c is the emoji; the heart is '+'
  // Answer 1, two kinds:
  onDeleteForMe={(messageId) => hideHere(messageId)} // gone from this device only
  onDeleteForEveryone={(messageId) => removeForAll(messageId)} // mark it `redacted`: it reads "Message removed"
  roomOwnerId={room.ownerId}
  // Answers 2 and 3, one kind: onDelete={(messageId) => remove(messageId)} and canDelete={(m) => …}
  onAttach={(kind) => pick(kind)}
  // an agent at work: one line on the field, and nothing in the conversation until it answers
  workLine={working ? <WorkLine words={phraseOf(newestStep)} /> : undefined}
/>;
```

`Chat` keeps the person's recent emoji for the pill, the reply being written, the held message, and the field. Reply
puts "Replying to …" above the field. Copy copies the message's words. The app keeps the messages and the network.

**What an agent did on the way to its answer** goes on the message, not into the conversation: `steps` on the
`ChatMessage` (`ChatStep`: `id`, `ts`, `text` as "Tool: what"; `kind: 'ask'` with `status` and `by` for something it
asked first). The held list then says "worked 48 s" beside the time, and the Details page lists the steps. While it
works, the newest step is the working line: `<WorkLine words={phraseOf(step)} />`; when it asks,
`<WorkLine words={askWords(tool)} onAllow={…} onRefuse={…} />`.

**The messages without the whole chat:**

```tsx
<MessageList
  messages={messages}
  currentUserId={me.id}
  actions="hold" // calm at rest, and the held view
  recentReactions={recent}
  onReact={react}
  onReply={setReplyTo}
  onDelete={remove}
/>
```

**Rows of the app's own** (`renderMessage`, or a list that is not `MessageList`): draw each with
`<MessageRow actions="hold" onHold={(message, rect) => …} held={…} />` and show
`<HeldMessage message rect mine can={…} row={…} onClose onReact onReply onCopy onDelete… />` for the one that was held.
`can` (`HeldCan`) is what this person may do; what they may not do is not on the list.

**A comment** (under a post, a file, a video) is a message. Draw the comments with `MessageList`, or each one with
`MessageRow actions="hold"` and `HeldMessage` as above: calm at rest, its reactions on its edge, and a hold opens it
with the emoji pill and Reply, Copy, Details, Delete. A comment gets no row of buttons under it and no heart of its own.

**The app's own lines for a held message** (put a file in another place, show everything from this person) go into
the held list, after Copy and Details and before Delete. They are never buttons on the message:

```tsx
<MessageList
  // … as above
  heldMore={(message, mine) => [
    { key: 'place', label: 'Put the file in a Space', icon: 'folder-solid', onPress: () => place(message) },
  ]}
/>
```

`Chat` takes the same `heldMore`; `HeldMessage` takes the lines themselves as `more` (`HeldLine`: `key`, `label`,
`icon`, `danger`, `onPress`). A press closes the held view first, then runs `onPress`.

**Under a post or a file** the bar is `SocialBar` with reactions: Comment, the reactions and the add button, Share.

```tsx
<SocialBar
  counts={{ comments: post.comments }}
  reactions={post.reactions} // [{ c, n, me }], the heart as '+'
  onReact={(c) => react(post.id, c)} // gives it, or takes mine back
  recent={recent}
  onComment={() => openComments(post)}
  onShare={() => share(post)}
/>
```

Over a full-screen picture or video the same bar is the rail (`vertical`): the reactions are one mark with their total
under it, and a press opens the same emoji pill. What a person can do with the post itself (delete it, copy its link)
goes in the post's own menu, not in this bar.

## The rules of the set

- **At rest, a chat message shows its words and what it was given.** No tools under it, no time, no "…" button, nothing
  on hover. The reactions rest on the bubble's bottom right edge, a little over it, so it is plain they belong to it.
- **A hold opens it on a touch screen, a plain click with a pointer.** A press on a link, a file, a picture or a code
  block's Copy inside the message does that thing and does not open it. A message still arriving does not open.
- **The held message stays where it was**, the page behind it dimmed and blurred. It moves only as far as it takes for
  all of it to be on the screen, above the way back and above the keyboard (`heldPlace`); a message longer than the
  screen scrolls inside its own frame. Mine keeps its right edge, anyone else's its left.
- **In this order, top to bottom:** the author (mark and name; "You" for mine), the message, the emoji pill, the list.
  Never the author's name as a title at the top of the screen, never a grab handle, never a sheet from the bottom.
- **The emoji pill** is one line, rounded at the ends, in the dock's glass: seven emoji (`HELD_QUICK`), the person's
  most recent or most used first, then ❤️ 😂 🤔 🔥 👍 👎 😮, and the `emoji-add` button at its end. A pick gives that
  emoji and closes the held view. The button opens every emoji in the pill's place (the list steps aside): it scrolls,
  and has a search under it.
- **The list**, under the pill: its first line is the time, small and grey ("Today 2:41 PM", and for an agent's answer
  "· worked 48 s"); then Reply, Copy, Details, Delete, an icon and a word each. Leave out what the app does not allow;
  never reorder.
- **The app's own lines** go in that list, after Copy and Details and before Delete (`more` on `HeldMessage`,
  `heldMore` on `MessageList` and `Chat`). They look like the list's own lines. They are never buttons on the message
  or under it. They are not shown while the list asks about a delete, nor for a message removed or lost.
- **Details is a whole page**, like a note (`MessageDetails`): who and when, the steps of the agent's work (eight, then
  "Show all"), then the whole message with its words free to select and copy. One thing to press: the way back, which
  returns to the held message.
  The page starts under the phone's status area, never under the clock: an app that knows its safe-area insets hands
  the top one over (`insetTop` on `HeldMessage` and `MessageDetails`); one that says nothing gets Android's status
  bar height, and on an iPhone the tallest there is.
- **The way back** is one round button at the bottom left, the same on the held view and on the Details page. A press
  on the page behind, and Escape, also step back: from every emoji or the delete question to the list, from Details to
  the held message, from the held message to the conversation.
- **Reactions:** each emoji given shows once with its count; mine is lit **gold**, on the edge and in the pill; a press
  on one on the edge gives it or takes mine back. One person can give several different emoji. The heart is stored and
  sent as `'+'` (the old "like") and a ❤️ that came another way counts as the same heart. The only emoji on screen are
  the reactions themselves, never as an icon or a label.
- **Delete** is on the list only where the app allows it, never on a message still sending, removed or lost. It asks
  first, in the list's own place: "Delete this message?".
  - **One kind** (`onDelete`): "Delete" and "Keep".
  - **Two kinds**: "For me" and, where this person may, "For everyone"; then "Keep".
  - **Who may delete for everyone** is `deleteKinds`: the author, the person an agent works for (`onBehalfOf` on the
    agent's author), and `roomOwnerId`. Anyone may delete any message for themselves.
  - **Removed** (`redacted`, deleted for everyone): struck through, "Message removed", Reply only.
  - **Lost** (`lost`, every person deleted it for themselves, like a file with no seeders): it keeps its place in the
    conversation, replies and quotes still point at it, it reads "Message lost" in italics, and only Reply stays. The
    app decides when a message is lost; Pearkit only shows it.
- **An agent's work is not a message.** While it works, one short line sits on top of the message field (`WorkLine`):
  its mark, breathing, and what it is doing in the fewest words (`phraseOf`: "Thinking", "Reading", "Running tests").
  When it must ask first, the same line asks (`askWords`: "Run a command?") with Refuse and Allow. When the answer
  arrives the line goes, and the work is kept on the answer (`steps`), one hold away in Details.
- **Name line** (`avatars="line"` on `MessageList` or `MessageRow`, `features.avatars` on `Chat`): the mark is
  18 px (the agent's mark for an agent, `Avatar` for a person); an agent's name is in the primary, a person's in a
  steady colour of their own (`personColor`), never green. Mine has no name line. A press on the mark or the name is
  `onAuthorPress`. Everything else about the message is the same set as in the column look.
- **Made things** (an agent's pictures) keep their reactions under the tile, with the add button (`EmojiReactions`),
  and nothing else there. Reply, Copy and Delete are lines of the tile's menu (a right-click, a long press on a
  phone); Delete asks first. `MadeTile` builds that menu from `onReply`, `copy` and `onDelete`, or uses the `menu` the
  app passes. An approval (`ApprovalCard`, the "Use / Not yet" card) has its two buttons and its menu.
- **A comment is a message.** Calm at rest, its reactions on its edge, held for the pill and the list. The same pieces,
  the same rules as in a chat.
- **Under a post or a file the bar is `SocialBar` with reactions:** Comment, the reactions and the add button, Share,
  in that order. The reactions are the size a finger presses. Never a row of tools (Reply, Copy, Delete) under a post,
  a comment or a file, and never a lone heart where the app has reactions.
- **One way to react.** The chips, the add button, the emoji pill and the list of every emoji are the same pieces in
  every place (`EmojiReactions`, `EmojiPill`, `EmojiEvery`). An app builds none of its own and gives them no second look.

## Ways it has been got wrong

Each of these happened in a real app. If you are sent back here, find yours, then do it as written above.

1. **The app's own reaction tools** (rKeyChat, 2026-12-16: a staged `EmojiReactions` and `reactionsLogic` of its own, a
   strip of icons that opens on a press, reaction pills in the brand colour). Delete them and use `Chat`, or
   `MessageList` with `actions="hold"`, from `pearkit`; under a post or a file, `SocialBar` with reactions.
2. **Delete built in the app** beside Pearkit's Reply and Copy. Delete is part of the set now: `onDelete`, `canDelete`.
3. **Emoji used as icons or labels** (a smiley emoji for the button, a wastebasket emoji for Delete). The button is the `emoji-add` icon.
4. **Copies of Pearkit pieces kept in the app** (`pending-pearkit/MessageRow.tsx` and others), because the app's Pearkit
   was an old checkout. Update the app's Pearkit (below); if something really is missing, add it to Pearkit.
5. **A message row of the app's own for a new look** (rKeyChat, 2026-12-16: `WideRow`, a sketch of the Name line
   drawn through `renderMessage`). A look the owner picks is added to Pearkit's `MessageRow`; the app passes a prop.
6. **A different set in each place** (one way under posts, another under comments). It is one way everywhere: a
   comment is a message and is held; a post or a file has `SocialBar` with reactions; the emoji pill is the same one.
7. **The calm conversation built in the app** (rKeyChat, 2026-12-20: `CalmRow`, `CalmHeld`, `CalmLine` and their rules
   staged in `pending-pearkit/` while the owner picked the look, with the reactions of mine lit in the brand colour).
   It is in Pearkit now: `Chat`, or `MessageList` with `actions="hold"`, `HeldMessage`, `MessageDetails`, `WorkLine`.
   Delete the staged copies; mine is gold.
8. **An agent's every step posted into the conversation** (a row per tool call, a "Working…" bubble, a permission card
   between the messages). One line on the field while it works (`WorkLine`), the steps on its answer (`steps`).
9. **The row of tools kept under every message** after the app's Pearkit moved forward, by passing `tools: 'under'`
   to make the new version look like the old one. The switch and the row are gone from Pearkit since 2026-12-31. A
   message is held; do not build the row again in the app.
10. **The row of tools under every post, comment and file** (PearDrive's phone app, 2026-12-31). Following this guide
    as it then read, the row (`MessageActions size="sm"`) was put under every post, comment and file. It took the
    place of the comment, react and share buttons and was too small to press. The owner had stopped using that row in
    the chat on 2026-12-20. What is right: `SocialBar` with reactions under a post or a file, a hold on a comment.

## Before calling it done

- [ ] The owner was asked who may delete, where it shows who is talking, and which add button; the answers are in the app's `AGENTS.md`.
- [ ] A message at rest: its words and, on its bottom right edge, what it was given. Nothing under it, nothing on
      hover, and nothing of the app's own.
- [ ] A hold on a phone and a plain click on a computer open it; a press on a link or a file inside it does not.
- [ ] Held: the author over it, the message where it was, the pill of seven and "more", then the list with the time on
      top and Reply, Copy, Details, Delete (where allowed), all of it on the screen above the way back, with the
      keyboard up too. A long message scrolls in its own frame.
- [ ] A pick reacts and closes; "more" opens every emoji with a search; a reaction of mine is gold and a press on it
      takes it back; the heart arrives as `'+'`.
- [ ] A comment is drawn as a message: calm at rest, held for its tools. No row of buttons under it.
- [ ] Under a post or a file: `SocialBar` with `onReact`. Comment, the reactions and the add button, Share, each large
      enough for a finger. No row of tools, no lone heart beside the reactions.
- [ ] The app's own lines for a message are in the held list (`heldMore`), before Delete. None is a button on the
      message.
- [ ] Details opens a whole page; the words can be selected; the way back returns to the held message.
- [ ] Delete as the owner answered: it asks first; two kinds offer "For me" and "For everyone", and "For everyone"
      shows only on my messages, my agent's, or anyone's in a room I own. A lost message keeps its place and its
      replies.
- [ ] An agent at work is one line on the field, never a message; what it asks is on that line; its steps are in
      Details of its answer.
- [ ] No copy of any of these pieces in the app; everything imported from `pearkit`.
- [ ] Both themes, a phone and a computer.

## Getting these pieces into an app

They are in Pearkit's `develop` from the merge of the chat work (December 2026); the calm conversation (`HeldMessage`,
`MessageDetails`, `WorkLine`, `tools`) from the pull request "calm chat" of 2026-12-20. An app whose Pearkit has no
`HeldMessage`, or no `Chat`, has an old Pearkit: point its `pearkit` dependency at a released version or a `develop`
commit (never a feature branch, never someone's working folder), then delete the app's own copies.

An app that moves its Pearkit forward gets the calm conversation in `Chat` without changing a line. Say so to its
owner before it ships, and walk the chat once: tests that looked for a Reply or Delete button under a message now
open the message first.

An app that used the row of tools (the piece removed on 2026-12-31, or `actions="under"`, or `tools: 'under'`) has to
change when its Pearkit moves past that date: a chat message and a comment are held (`MessageList` with
`actions="hold"`, or `HeldMessage`); a post or a file gets `SocialBar` with reactions; reactions anywhere else are
`EmojiReactions`. A value of `actions` or `tools` this version does not know is read as the hold.

Storybook shows the set working: **Chat/Chat** (Held Tools, Delete Mine, Delete Kinds, Agent At Work, Room),
**Chat/HeldMessage** (Own Lines), **Chat/MessageDetails**, **Chat/WorkLine**, **Chat/MadeTile** (Reply Copy Delete On
The Menu), **Social/SocialBar** (With Reactions, Rail With Reactions), **EmojiReactions** (Pick One, Any Other Emoji,
For A Finger) and **EmojiReactions/EmojiPill**. The message field and its add button: `../AddMenu/USING.md`.
