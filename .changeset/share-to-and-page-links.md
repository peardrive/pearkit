---
'pearkit': minor
---

Sharing a file into another space, and a shared web page whose links work (the owner, 2026-12-25).

- `ShareToSheet` (new, Files): share a file that is already in one space into another. The app gives its places (spaces, projects, rooms, with the conversations inside them, under their headings); the window has a search, picks at a press, opens a place that has several conversations, shows a place that is closed to this device dimmed with its reason (`SharePlace.closed`), takes a line of words and has one button. What sharing means is the app's (`onShare`, which may throw with words for the person). The rules are `shareToLogic`.
- `DocumentViewer`: a link to a place on the same page (`#prices`) now goes there. Before, a page in its frame had no address of its own, the link was read against the app's address and the app opened inside the frame: a black box. A link to somewhere else is no longer followed inside the frame; it is handed to `onLinkPress` (the web and mail only).
- `DocumentViewer`: a page can no longer leave. It could send its own frame to another address, where its policy stopped applying. The page now sits in a frame inside a frame of ours whose policy lets no frame go anywhere (`documentLogic.PAGE_FRAME_POLICY`, `pageFrame`), so the browser refuses before anything is asked of the network; the viewer then puts the page away and shows its code with a line saying why. The policy also blocks WebRTC. `pageSource` takes the opening's key as a second argument.
