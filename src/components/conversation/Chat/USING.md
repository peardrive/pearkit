# Under every message: reactions, Reply, Copy, Delete

This is the guide for one **set** of pieces that always travel together: what sits under every message in every chat,
and the emoji box that opens from it. Read all of it before placing any of them; do not assemble the set from the
pieces by looking at them one by one. It ships inside the package, so an app reads it at
`node_modules/pearkit/src/components/conversation/Chat/USING.md`.

When someone says "emoji reactions and the options for the posts", this whole page is what they mean, the same way in
every app.

**Agents:** where this page says **Ask**, stop and ask the app's owner with the question as written. Never pick for
them, and never keep what the app already has instead.

## The set

```
  Your message, in its bubble
  [❤️ 3] [😂 1]  (emoji+)  |  reply  copy  delete
   │              │        │    │     │     └ only where allowed; asks once
   │              │        │    │     └ turns into a tick once copied
   │              │        │    └ Reply
   │              │        └ a thin line
   │              └ the emoji button: a filled smiley with a plus (the `emoji-add` icon)
   └ the reactions already given, mine in gold

  A press on the emoji button opens the pill above it (below when there is no room):
  ( ❤️ 😂 🤔 🔥 👍 👎 😮 😢  more )
     the person's most recent first, then the standard set; 6 to 8 of them; "more" opens every emoji (EmojiPicker)
```

Reply, Copy and Delete are icons (`reply-solid`, `copy-solid`, `trash-solid`); they are written as words here.

| Piece                                              | What it is                                                                                                                               |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `Chat`                                             | The whole chat. Places all of this under every message by itself. Use it when you can.                                                   |
| `MessageList` with `actions="under"`               | The messages, each with the set under it, for an app that places its own list.                                                           |
| `MessageActions`                                   | The set itself: reactions, emoji button, line, Reply, Copy, Delete. For anything that is not a chat message (a post, a comment, a file). |
| `EmojiReactions`                                   | The reactions part alone: `ReactionRow` + `ReactionAddButton` + `ReactionBox` + `EmojiPicker` for "more".                                |
| `toggleReaction`, `mergeReactions`, `REACTION_SET` | The rules: the heart, the counts, mine, the standard eight.                                                                              |
| `MadeTile`, `ApprovalCard`                         | Things an agent made, and its approval ask: they carry the same set on themselves.                                                       |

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
choice: the order, the icons, the box and the colours are the same in every app.

## How to apply it

**The whole chat (the usual case):**

```tsx
import { Chat, chatFeatures, CHAT_ROOM, toggleReaction } from 'pearkit';

<Chat
  me={me}
  messages={messages}
  features={chatFeatures({ addLook: 'stack' }, CHAT_ROOM)} // a room; CHAT_SIDEBAR for a chat beside something
  onSend={(text, { replyTo, refs }) => send(text, replyTo, refs)}
  onReact={(messageId, c) => react(messageId, c)} // c is the emoji; the heart is '+'
  // Answer 1, two kinds:
  onDeleteForMe={(messageId) => hideHere(messageId)} // gone from this device only
  onDeleteForEveryone={(messageId) => removeForAll(messageId)} // mark it `redacted`: it reads "Message removed"
  roomOwnerId={room.ownerId}
  // Answers 2 and 3, one kind: onDelete={(messageId) => remove(messageId)} and canDelete={(m) => …}
  onAttach={(kind) => pick(kind)}
/>;
```

`Chat` keeps the person's recent emoji for the pill, the reply being written, and the field. Reply puts "Replying to …"
above the field. Copy copies the message's words. The app keeps the messages and the network.

**The messages without the whole chat:**

```tsx
<MessageList
  messages={messages}
  currentUserId={me.id}
  actions="under" // always: "strip" is the old press-to-show strip, kept only for old callers
  recentReactions={recent}
  onReact={react}
  onReply={setReplyTo}
  onDelete={remove}
/>
```

**Under something that is not a chat message** (a post in a feed, a comment, a file):

```tsx
<MessageActions
  reactions={post.reactions} // [{ c, n, me }]
  onReact={(c) => react(post.id, c)}
  recent={recent}
  onReply={() => reply(post)}
  copy={post.text}
  onDelete={mine ? () => remove(post.id) : undefined}
/>
```

## The rules of the set

- **Always shown under the message**, small (`size="sm"`), on the message's side (right under mine in bubbles). Not on
  a press, not on hover, not in a strip over the message, not in a "…" menu.
- **In this order:** the reactions given, the emoji button, a thin line, Reply, Copy, Delete. Leave out what the app
  does not allow; never reorder, never add the app's own buttons into the row.
- **Icons only.** The emoji button is `emoji-add` (filled, embossed); Reply `reply-solid`, Copy `copy-solid`, Delete
  `trash-solid`. The only emoji on screen are the reactions themselves, never as an icon or a label.
- **Reactions:** each emoji given shows once with its count; mine is lit **gold**; a press on one gives it or takes mine
  back. One person can give several different emoji. The heart is stored and sent as `'+'` (the old "like") and a ❤️
  that came another way counts as the same heart.
- **The emoji button is a toggle:** a press opens the pill, a press again closes it; a pick gives that emoji and closes
  it; Escape or a press outside closes it. The pill sits above the button (below when there is no room), inside the
  window, and holds 6 to 8: the person's most recent or most used first, then ❤️ 😂 🤔 🔥 👍 👎 😮 😢. The "more"
  button at its right end opens the full `EmojiPicker`.
- **Delete** shows only where the app allows it, never on a message still sending, removed or lost.
  - **One kind** (`onDelete`, or only one of the two below): the first press turns the trash can red and says "Press
    again to delete"; a second press within three seconds deletes.
  - **Two kinds**: where both are allowed, the trash can opens a menu, "Delete for me" and "Delete for everyone" (in
    red). Where only "for me" is (someone else's message), it is the one-kind press, "Delete for me".
  - **Who may delete for everyone** is `deleteKinds`: the author, the person an agent works for (`onBehalfOf` on the
    agent's author), and `roomOwnerId`. Anyone may delete any message for themselves.
  - **Removed** (`redacted`, deleted for everyone): struck through, "Message removed", Reply only.
  - **Lost** (`lost`, every person deleted it for themselves, like a file with no seeders): it keeps its place in the
    conversation, replies and quotes still point at it, it reads "Message lost" in italics, and only Reply stays. The
    app decides when a message is lost; Pearkit only shows it.
- **Name line** (`avatars="line"` on `MessageList` or `MessageRow`, `features.avatars` on `Chat`): the mark is
  18 px (the agent's mark for an agent, `Avatar` for a person); an agent's name is in the primary, a person's in a
  steady colour of their own (`personColor`), never green. Mine has no name line. A press on the mark or the name is
  `onAuthorPress`. Everything else under and inside the message is the same set as in the column look.
- **Made things and approvals** (an agent's pictures, its "Use / Not yet" card) carry the set on themselves; the message
  holding them shows no second row.

## Ways it has been got wrong

Each of these happened in a real app. If you are sent back here, find yours, then do it as written above.

1. **The app's own reaction tools** (rKeyChat, 2026-12-16: a staged `EmojiReactions` and `reactionsLogic` of its own, a
   strip of icons that opens on a press, reaction pills in the brand colour). Delete them and use `Chat`, or
   `MessageList` with `actions="under"`, or `MessageActions`, from `pearkit`.
2. **Delete built in the app** beside Pearkit's Reply and Copy. Delete is part of the set now: `onDelete`, `canDelete`.
3. **Emoji used as icons or labels** (a smiley emoji for the button, a wastebasket emoji for Delete). The button is the `emoji-add` icon.
4. **Copies of Pearkit pieces kept in the app** (`pending-pearkit/MessageRow.tsx` and others), because the app's Pearkit
   was an old checkout. Update the app's Pearkit (below); if something really is missing, add it to Pearkit.
5. **A message row of the app's own for a new look** (rKeyChat, 2026-12-16: `WideRow`, a sketch of the Name line
   drawn through `renderMessage`). A look the owner picks is added to Pearkit's `MessageRow`; the app passes a prop.
6. **A different set in each place** (one way under messages, another under posts). It is one set everywhere:
   `MessageActions` wherever a person can react.

## Before calling it done

- [ ] The owner was asked who may delete, where it shows who is talking, and which add button; the answers are in the app's `AGENTS.md`.
- [ ] Under every message, always visible: reactions, emoji button, line, Reply, Copy, Delete (where allowed), in that
      order, and nothing of the app's own in that row.
- [ ] The emoji button opens the pill above it; a pick reacts and closes it; a second press closes it; "more" opens
      every emoji; a reaction of mine is gold and a press takes it back; the heart arrives as `'+'`.
- [ ] Delete as the owner answered: one kind asks once, then deletes; two kinds open "for me" and "for everyone", and
      "for everyone" shows only on my messages, my agent's, or anyone's in a room I own. A lost message keeps its
      place and its replies.
- [ ] No copy of any of these pieces in the app; everything imported from `pearkit`.
- [ ] Both themes.

## Getting these pieces into an app

They are in Pearkit's `develop` from the merge of the chat work (December 2026). An app whose Pearkit has no
`MessageActions` with `onDelete`, or no `Chat`, has an old Pearkit: point its `pearkit` dependency at a released
version or a `develop` commit (never a feature branch, never someone's working folder), then delete the app's own
copies.

Storybook shows the set working: **Chat/Chat** (Playground, Delete Mine, Room), **EmojiReactions** (Under A Message),
and **Chat/MadeTile**. The message field and its add button: `../AddMenu/USING.md`.
