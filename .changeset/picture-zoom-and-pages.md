---
'pearkit': minor
---

A close look at a picture, and shared web pages (the owner, 2026-12-23).

- `MediaPlayer` (and so `MediaViewer`): a picture can be looked at closely. Two fingers pinch it bigger and smaller, a double tap goes close on that spot and back, a finger or the mouse drags it around while it is close, the wheel and a trackpad pinch grow it about the pointer, and a row at the bottom has the minus, the plus, "Fit" and a quarter turn. While it is close the swipes belong to the picture; fitted, left, right and up work as before. `pictureSize` stops a close picture at its real edges (`MediaViewer` passes an attachment's `width` and `height`); `zoomable={false}` keeps the old fitted picture. The rules are `zoomLogic`.
- `DocumentViewer` (new, Files): a shared file opened to be read. Markdown as Markdown, text, code and logs in a fixed-width face, and a web page as the page it is, to look at and press, with a "Code" button for what it is written in. A page runs shut in a frame: its own inline scripts and styles, nothing from the network, no access to the app's page, no forms, no pop-ups (`documentLogic.PAGE_POLICY`); `pages={false}` shows pages as code only. `failureText` takes the app's own words for its server's refusals. The rules are `documentLogic`.
