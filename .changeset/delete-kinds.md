---
'pearkit': minor
---

Two kinds of delete under a message: `onDeleteForMe` (anyone, any message, this device only) and `onDeleteForEveryone` (its author, the person an agent works for via `ChatAuthor.onBehalfOf`, or `roomOwnerId`), on `MessageActions`, `MessageRow`, `MessageList` and `Chat`; with both, the trash can opens a menu of the two. The rule is `deleteKinds`. A `lost` message (every person deleted it) keeps its place and its replies and reads "Message lost". A removed message no longer offers reactions.
