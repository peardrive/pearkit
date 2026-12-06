# Frame

Frame is the window and how you move around it. It is the app shell: the panes (`AppWindow`, `Pane`), the sidebar (`Sidebar`), the toolbar (`Toolbar`), the pane header (`PaneHeader`), the tabs and the small surfaces that hold everything else — a card (`Card`), a divider (`Divider`), a spacer (`Spacer`), a section label (`SectionLabel`), a details block (`KeyValueList`) of label-and-answer rows. The resize handle (`ResizeHandle`) and the window controls (`WindowControls`) are pieces too. The content inside those surfaces belongs to the other categories; the job of Frame is to make the window behave like a PearDrive window.

The guiding idea is composition. A screen should be built from these pieces rather than from a private copy of a toolbar or a pane. When a screen needs a new piece of chrome, the piece belongs here, where every app gets it and the behaviour can be fixed once. That is also how the desktop and mobile layouts stay related instead of turning into two separate products.

The bars are pieces too. `AppWindow` and `Pane` are the row of panes and the column inside it; `Toolbar` and `PaneHeader` sit at the top of a pane; `Dock` and `GlassBar` are the bottom and floating bars, each with its own button; `FolderTabs` and `OrgTabs` are the two kinds of tab (a folder and a Space or project); `QuickSettings` is the small panel of switches. `SettingsBlock` and `HomeBlock` are the two arrangements PearDrive repeats: a list of labelled rows, and a grid of blocks with their own headers.

Drag regions are explicit. A frameless window only moves where the interface says it can move, so the title bar and the sidebar header mark their drag areas while the buttons inside them stay clickable. Anything interactive inside a drag region is excluded automatically, which is why a window control can sit next to the title and still work.

Resizing is a keyboard action as well as a pointer one. The handle between two panes can be dragged, double-clicked to reset and stepped with the arrow keys. The sidebar can be resized or collapsed to an icon rail, and its state belongs to the sidebar rather than to a copy in the app. That keeps the desktop rail and the mobile drawer from disagreeing.

Scrolling belongs to the pane body. A second scroll view around the whole window is usually a sign that the shell is being rebuilt instead of used.

Tools have names. A toolbar button needs a tooltip, and a window control needs a real window action rather than a decorative dot. If the window has traffic lights, they should close, minimise and zoom the actual window through the Electron bridge.

Frame is a good place to start when a layout feels wrong. The problem is often a missing piece of chrome, not a missing feature inside the pane.
