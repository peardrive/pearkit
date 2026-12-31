---
'pearkit': minor
---

One way to react, everywhere: the chat's. The row of tools under a message is removed.

**Removed (breaking):**

- `MessageActions`, `MessageActionsProps` and `DELETE_ARMED_MS`: the row of the reactions, an emoji button, Reply, Copy and Delete under a message, a post, a comment or a file.
- `actions="under"` on `MessageRow` and `MessageList`, and `features.tools: 'under'` on `Chat`. The types no longer take the value; a value this version does not know is read as the hold.
- On `MadeTile`: `onDeleteForMe`, `onDeleteForEveryone` and `confirmDelete`, which it only had through the row's props.

**What to use instead:**

- A chat message, and a comment: hold it. `Chat`, `MessageList` with `actions="hold"`, or `HeldMessage` for rows of the app's own. The held view has the emoji pill and Reply, Copy, Details, Delete.
- Reactions under a post or a file: `SocialBar` with `reactions` and `onReact` (Comment, the reactions and the add button, Share).
- Reactions anywhere else: `EmojiReactions`.
- Reply, Copy and Delete of a comment: hold it. Of a made thing (`MadeTile`): its menu, which the tile builds from `onReply`, `copy` and `onDelete`; Delete asks first.

**New:**

- `EmojiPill` and `EmojiEvery`: the emoji pill (seven emoji, the person's own first, mine lit gold, the `emoji-add` button at its end) and the list of every emoji with a search. The same two are in `HeldMessage` and in `ReactionBox`; they are exported for a place that draws its own surface.
- `ReactionBox` is that pill. Its last button shows every emoji in the pill's place, inside the window and above the keyboard. A press outside, Escape or the system's way back steps back: every emoji, the pill, closed. New props `reactions` (mine lit) and `more`. `count` and `onMore` are still accepted and no longer read (`@deprecated`), and so is `pillCount` on `EmojiReactions`, which no longer opens `EmojiPicker`.
- A third size, `lg`, for `EmojiReactions`, `ReactionRow` and `ReactionAddButton`: chips 30 high, for a finger.
- `wrap={false}` on `EmojiReactions` and `ReactionRow`: one line, the chips slide sideways and the add button stays at their end. `SocialBar` uses it.
- `SocialBar` takes `reactions`, `onReact` and `recent`. With `onReact` the lone heart is not drawn and the bar is Comment, the reactions, Share. On the rail (`vertical`) the reactions are one mark with their total under it, gold when one is mine, opening the same pill.
- `HeldMessage` takes `more` (`HeldLine`: `key`, `label`, `icon`, `danger`, `onPress`): the app's own lines in the held list, after Copy and Details and before Delete. `MessageList` and `Chat` pass them as `heldMore`.

The guides say all of this: `src/components/conversation/Chat/USING.md` and `src/components/conversation/EmojiReactions/USING.md`.
