---
'pearkit': minor
---

**Made things as messages** ("reply to anything"). `MadeTile`: what an agent made (`ChatMade`: `id`, `kind`, `label`, `preview`, `detail`, `at`, `reactions`, `used`, `payload`, `from`), its picture and its name, and under it what any message has. No Use button on the tile: Use is on its right-click, only where the app has a place for the thing; once used it shows a check. `MessageActions` is what goes under every message, and nothing else: the reactions given, one emoji button (`EmojiReactions`), Reply and Copy, all icons. `FilesGrid` is the Files tab beside Chat (put it in `FolderTabs`): everything made, newest first, its picture, name and how long ago, with no buttons (right-click only). `madeRef` makes a made thing the next reference (Reply on it: how iterating works); `newestFirst` and `madeAgo` are the grid's rules. `ChatMessage` gains `made`.
