# Feedback

Feedback is how the interface answers a question the person already has. Is this connected? How far along is the transfer? What happens if I press this? What is missing from this empty screen?

The test for adding feedback is simple: if it answers a real question, it earns its space. If it only makes the screen look busier, it does not. A status, a count (`CountBadge`), a progress bar (`ProgressBar`) and a small hint are all quiet things that help someone understand the state of the app without taking over.

A status (`StatusPill`, `StatusDot`) is not a button. If a state can be pressed, it is a button that happens to show a state, and it should behave like one. In the same way, a dialog (`Dialog`) is for a decision that should interrupt the flow. Information that only needs to be acknowledged can live in the page, where it does not block everything else.

When something destructive is about to happen, the confirmation (`DangerZone`) should slow the person down and say exactly what will be lost. The confirm button repeats the verb. Escape and the backdrop should cancel without doing anything. This is the one place where a slightly heavier interaction is the point.

A `Toast` is the opposite of a dialog: it says what just happened and leaves on its own, so it never blocks the next thing. `SyncBubble` is a small, specific status — where one item stands with the other device — with its words and its tone already decided.

Empty states (`EmptyState`) are easy to treat as decoration, but they are really an invitation. “Nothing here yet” should be followed by the action that creates the first item, so the screen never becomes a dead end. Tooltips are the opposite: they are a small extra, useful for a name or a shortcut, but they should not hold the only copy of important information because they are unavailable on touch.

Colour should always have a word or a shape beside it. A red dot alone is not a status, and a progress bar should be honest about whether it knows how far along it is. Good feedback is calm, specific and close to the thing it describes.
