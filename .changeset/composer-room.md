---
'pearkit': minor
---

What a room's chat needed from the app's own code, now in Pearkit:

- `Composer` `size` (`COMPOSER_HEIGHTS`: `sm` 34, `md` 40, `lg` 44): the one-line field, the microphone, Stop and Send are one height, the buttons round (they were 32 beside a 40 field). `fieldClassName` for a darker field. `sendable`: Send is ready with no words while files wait. `Chat` takes them as `composerSize`, `fieldClassName`, `sendable`.
- `MarkdownText` `renderText`: the app draws each run of plain words (names as buttons, the reader's own in gold); never inside code or a link.
- `MessageRow`, `MessageList`, `Chat`: `renderText`, `below` (the app's blocks under the words, inside the bubble) and `foldLines` (a long message folds, "Show more"; `MessageFold`).
- `SelectionReply` is exported.
