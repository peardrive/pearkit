---
'pearkit': minor
---

**`ContextMenu`**: a right-click menu that fits the thing clicked ("reply to anything"). Wrap any thing and give it its items; `referenceItems` makes the standard ones: **Send to chat** (an arrow pointing right) outside a chat, **Reply** inside one, **Show in place**, and **Use this** only when the app has a place for the thing (in the app's own words if it has them), then Copy and the app's own items after a line. A long press opens it on a phone, the Menu key or Shift+F10 from the keyboard. The thing keeps a clear outline while the menu is open and, with `held`, after it (while it waits above the chat's field). A double click (a double tap) calls `onDoublePress`: go to the thing. `Menu` items gain `lead` (bold, the icon in the primary colour) and `iconTone`. New icons `send-to-chat-solid` and `locate-solid`.
