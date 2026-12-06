# Media

Media is where playing and editing sound and pictures live. It is the category with the most numbers that have to agree: one duration, one playhead, one in and out point, and one scale that everybody draws from.

The geometry is kept in plain modules next to the pieces, away from the screen. A waveform (`Waveform`), a filmstrip (`Filmstrip`), a timeline drawn on a canvas and a trim strip (`TrimStrip`) in a panel all use the same shapes and the same rules. That is why the pieces can look different and still agree about where a frame is or how far a drag has moved the playhead. If you are drawing media somewhere unusual, look for the exported geometry before writing a second version of it.

Time is in seconds, and formatting is for display only. A formatted clock is never the source of truth. The playhead and the in/out range are the source of truth, and everything else reads from them. Holding a second copy of the time in a parent is the quickest way to make a player drift away from its own bar.

The keyboard is part of the scrubber (`Scrubber`), not an optional extra. Arrow keys seek, the range keys set the in and out points, and Home and End jump to the ends. Those shortcuts should keep working when the scrubber is composed into a larger player.

Capture lives here too because it shares the same idea of a live signal. A record button (`RecordButton`) is red because it is recording, not because something is wrong. It should never borrow the danger colour from a destructive action. A level meter (`LevelMeter`) shows a signal in real time, and a device toggle (`DeviceToggle`) is a small piece of capture chrome, not a general-purpose switch.

Three pieces sit around the player. `Transport` is the row of play, skip and speed controls; `MediaViewer` is one attachment full screen — a picture as it is, a video or sound through the player's engine — with close, share and next/previous; `MediaNotice` is the honest line for a file that cannot be played here, with the action that can still be taken.

`MediaPlayer` is assembled from these pieces rather than rebuilt for every app. If the existing player is close, add the missing option there. If a trim is only part of a clip, show that clearly; a bare time bar is for plain playback, not for editing.
