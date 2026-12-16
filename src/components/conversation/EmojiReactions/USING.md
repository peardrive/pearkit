# Emoji reactions

Emoji reactions are one part of a set: under a message, a post or a comment they always come with Reply, Copy and
Delete, in one row. **The guide for the whole set is `../Chat/USING.md`**: read it before placing any of these.

Use `MessageActions` (or `Chat`, which places it) wherever a person reacts to something. Reach for `EmojiReactions`,
`ReactionRow`, `ReactionAddButton` or `ReactionBox` on their own only where there is nothing to reply to, copy or
delete (a reaction to a whole call, say), and say so in the pull request. Nothing about them is a choice: the
emoji button, the pill of 6 to 8 with "more", the heart sent as `'+'`, mine in gold, are the same in every app.
