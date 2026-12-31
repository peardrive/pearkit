# Emoji reactions: one way, everywhere

This is the guide for reactions in every app and every place: a chat message, a comment, a post, a file, anything a
person can react to. It is one way with one look (the owner, 2026-12-31). Read all of it before placing any of these
pieces. It ships inside the package, so an app reads it at
`node_modules/pearkit/src/components/conversation/EmojiReactions/USING.md`.

Reactions on a chat message and on a comment are part of a larger set (the held message, Reply, Copy, Details,
Delete). That set has its own guide: `../Chat/USING.md`. Read it too before building a chat or a comment list.

**Agents:** nothing on this page is a choice. Never keep what the app already has instead, never build the app's own
copy, never give these pieces a second look.

## What a person sees

```
  [❤️ 3] [😂 1] (add)        <- the chips: each emoji given, its count, mine in gold; then the add button

  ( ❤️ 😂 🤔 🔥 👍 👎 😮  more )   <- the one emoji pill, opened by the add button: seven, mine in gold

  ┌──────────────────────┐
  │ every emoji, 8 a line │   <- behind the pill's last button, in the pill's place
  │ [ Search emoji      ] │
  └──────────────────────┘
```

- **The chips.** Each emoji given shows once with its count. Mine is lit gold. A press on a chip gives that emoji, or
  takes mine back.
- **The add button** is the `emoji-add` icon. It is a toggle: a press opens the pill, a press again closes it.
- **The one pill** has seven emoji: the person's most recent or most used first (`recent`), then the standard set.
  The ones this person already gave are lit gold. A pick gives the emoji and closes the pill.
- **Every emoji** is behind the pill's last button: eight to a line, scrolling, with a search under it. It stands in
  the pill's place, inside the window and above the keyboard. A pick gives the emoji and closes.
- **Stepping back.** A press outside, Escape, or the system's way back goes from every emoji to the pill, then from
  the pill to closed.

## Which piece

| Where                                     | Use                                                                                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------- |
| A chat message, a comment                 | `Chat`, or `MessageList` with `actions="hold"`. They place the reactions by themselves. |
| Under a post or a file                    | `SocialBar` with `reactions` and `onReact`: Comment, the reactions, Share.              |
| Over a full-screen picture or video       | `SocialBar` with `vertical`: one mark with the total under it, and the same pill.       |
| Under anything else a person can react to | `EmojiReactions`.                                                                       |
| A place that draws its own surface        | `EmojiPill` and `EmojiEvery`, the pill and the list by themselves.                      |
| The chips and the add button placed apart | `ReactionRow`, `ReactionAddButton`, `ReactionBox`.                                      |

## How to apply it

```tsx
import { EmojiReactions, SocialBar, toggleReaction } from 'pearkit';

// under anything a person can react to
<EmojiReactions
  reactions={thing.reactions} // [{ c, n, me }], the heart as '+'
  onToggle={(c) => react(thing.id, c)} // gives it, or takes mine back
  recent={recent} // the person's recent emoji, kept by the app
  size="lg" // on a touch screen; "md" or "sm" with a pointer
/>;

// under a post or a file
<SocialBar
  counts={{ comments: post.comments }}
  reactions={post.reactions}
  onReact={(c) => react(post.id, c)}
  recent={recent}
  onComment={() => openComments(post)}
  onShare={() => share(post)}
/>;
```

The app keeps the reactions and sends them. `toggleReaction(reactions, c)` gives the list after a press, to show the
change at once. Pearkit sends nothing.

## The rules

- **Sizes.** `sm` and `md` are for a pointer. `lg` is for a finger: use it on a touch screen. `SocialBar` uses `lg` by
  itself.
- **One line or several.** Under a message many chips fold onto the next line. In a bar that holds other marks beside
  the reactions, pass `wrap={false}`: the chips keep to one line and slide sideways, and the add button stays at their
  end. `SocialBar` does this by itself.
- **The heart is the like.** It is stored and sent as `'+'`. A ❤️ that came another way counts as the same heart
  (`sendReaction`, `mergeReactions`). Never store the heart emoji.
- **Mine is gold**, on the chips and on the pill. Never the brand colour.
- **Several per person.** Each emoji is given on its own. One person can give several different emoji, and takes each
  one back by itself.
- **`recent`** is the person's most recent or most used emoji, first first. The app keeps the list (`pushRecent`) and
  passes it to every place, so the pill is the same pill everywhere.
- **Under a post or a file the bar is `SocialBar`**, with the reactions between Comment and Share. Never a row of
  tools (Reply, Copy, Delete) there, and never a lone heart where the app has reactions.
- **A place that draws its own surface** (a full-screen viewer, a card that is not a list row) uses `EmojiPill` and
  `EmojiEvery`. It decides where they stand; it does not draw its own pill.
- **Emoji are reaction content only.** Never an emoji as an icon, a button or a label.
- **Never an app's own copy, never a second look.** No reaction chips, pill or picker built in the app. If something
  is missing, add it to Pearkit.

## Ways it has been got wrong

1. **A row of tools under every post, comment and file** (PearDrive's phone app, 2026-12-31: `MessageActions
size="sm"`, as the guides then said). It took the place of the comment, react and share buttons and was too small to
   press. That piece is gone. What is right: `SocialBar` with reactions under a post or a file, a hold on a comment.
2. **The app's own reaction tools** (rKeyChat, 2026-12-16: its own chips and logic, mine lit in the brand colour).
   Delete them and use the pieces above.

## Before calling it done

- [ ] Every place a person reacts uses one of the pieces in the table. Nothing of the app's own.
- [ ] On a phone the chips and the add button are `lg`, or the bar is `SocialBar`.
- [ ] The add button opens the pill; its last button opens every emoji with a search; both stay inside the window, and
      above the keyboard.
- [ ] A pick gives the emoji and closes. A press outside steps back.
- [ ] Mine is gold, on the chips and on the pill. A press on my chip takes it back.
- [ ] The heart arrives as `'+'`.
- [ ] Both themes, a phone and a computer.

Storybook shows it working: **EmojiReactions** (Pick One, Any Other Emoji, For A Finger, Sizes),
**EmojiReactions/EmojiPill**, **EmojiReactions/ReactionBox** (Steps Back) and **Social/SocialBar** (With Reactions,
Rail With Reactions).
