---
'pearkit': minor
---

Every piece that lived only on a branch is now in the library: from feat/chat-shell, Chat (with AskCard, AskFold and attachments), MarkdownText, Menu, Toast, Toggle, SegmentedControl, DropZone, EmojiPicker, GlassBar, Dock, OrgTabs, HomeBlock, ActivityFeed, SettingsBlock, ProfileCard, SyncBubble, Setup, AccessList, MediaViewer, UpdatesPanel and the `pearkit/updates` module; from integration/pearcast, QRScanner and the clip-frame trim look (new `selection` colour); TreeList; and the one tag and filter model, `pearkit/tags` and `pearkit/filter`. Every story carries `use/` tags (what it is for) from `stories/catalog.ts`, and Storybook's tag filter lists them. The media player's and the file views' icons move into the one icon set (`player-…`, `file-…`); `PlayerIcon` and `FileViewIcon` keep their names and draw from it. Clipboard: `onCopy` is now a notification after the copy, never the copy itself; register a native writer once with `setClipboardWriter`.
