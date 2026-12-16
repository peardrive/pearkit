---
'pearkit': minor
---

`AppModal`: every Pearkit pop-up (Menu, the add menu, the reaction pill, Dialog, KeyboardSheet, EmojiPicker, MediaViewer) now goes through one queue, so an iPhone never has two up at once; opening one from another (the reaction pill's "more") froze the whole app. Apps use it in place of React Native's `Modal` (`import { AppModal as Modal } from 'pearkit'`), with `InsideModal` and `whenModalsSettled` (await it before a share sheet or picker right after closing a pop-up). Android and the web are unchanged.
