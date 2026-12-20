---
'pearkit': minor
---

Chat: the calm conversation (the owner, 2026-12-20). A message at rest is its words and, on its bottom right edge, the reactions it was given; a hold on a touch screen or a plain click with a pointer opens it (`HeldMessage`): the author over it, one pill of seven emoji and the whole list with a search, then the time, Reply, Copy, Details and Delete. Details is a whole page (`MessageDetails`) with what the agent did on the way (`ChatMessage.steps`, `ChatStep`) and the words to select. An agent at work is one line on the message field (`WorkLine`, `Chat` `workLine`, `Composer` `above`; `phraseOf`, `askWords`), which also carries Allow and Refuse.

This is now the default of `Chat` (`features.tools: 'held'`) and `actions="hold"` on `MessageList` and `MessageRow` (`onHold`, `held`). An app that moves forward gets it without changing a line; the row of tools under every message is kept as `tools: 'under'` and `actions="under"`. `MessageActions` under posts, comments, files and made things is unchanged. Guide: `Chat/USING.md`.
