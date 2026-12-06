# Files

Files is the biggest category because a file looks different at every size and in every state. The same video might be a small thumbnail (`Thumbnail`) in a list, a large tile on a wall, a row in a share list, a transfer in progress (`TransferCard`, `TransferRate`) and a link card (`ShareLinkCard`) that hands it to someone else. The job of this category is to make sure all of those still feel like the same file.

The piece that ties them together is the file's identity: its name, its kind, its size, its status and its progress. Those facts should be worked out once and shown consistently. The kind comes from the name through the same helper everywhere, the numbers are formatted by the same helpers, and the status words come from the same vocabulary. An app should not grow a second extension map or a second set of words for “waiting” and “paused”.

Progress is another place where honesty matters. A download with a percentage can show a determinate bar; a scan with no estimate should show a state, not a fake bar. A pie over a picture is for a download that is arriving, while an upload usually explains itself in its status line. When several things are being chosen, the order matters, so the numbered selection (`OrderTile`, `OrderBadge`) is part of this category too.

The words and the bar are shared as well. `ShareState` decides what a share says and which tone it has, `ShareProgressBar` draws its bar, and `SpreadMark` is the small pie-or-tick that says where a file has got to, with the number of devices that hold it.

The views are deliberately separate from where the files come from. A view draws what it is given; an app supplies a reader for a folder, a drive or a space. That means a new kind of place is a new reader, not a change to every row and tile. It also means the same file can appear in a list and a grid without either view owning the data.

The views come in four shapes. `FileViews` is the shared shell for a list, a grid and an expanded row; `TreeList` is a folder as a tree, with an open row and a busy row that breathes; `Masonry` and `MediaTile` are the wall of pictures and video. `FileHeader` is one file's title, kind and actions above its content, and `ShareRow` is the line that hands a file to someone. `QRCode` turns a share link into a code another device can read.

If a new piece is about showing, listing, sending or receiving a file, it belongs here. If it is about playing the file, it belongs in Media. If it is about the window around it, it belongs in Frame. And if it only happens to read a code that stands for a share — a scanner that joins a Space, a project or a login — it is not a file piece: that is Tools.
