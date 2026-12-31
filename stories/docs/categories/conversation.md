# Conversation

Conversation is what people say to each other: the reactions underneath a picture, the box that writes a comment, the thread that keeps answers with the comment they answer, and the chat shell itself.

The comment pieces are the `Social` family: a comment is a row (`CommentRow`, in `CommentThread`), a thread is a tree of rows (`CommentThread`), a social bar is Comment, the emoji reactions and Share under a post or a file (`SocialBar`), and `CommentBox` writes one. The app supplies the data and the request, while the pieces supply the shape, the wording and the behaviour that makes the interaction feel consistent.

The chat shell is the other half. `Chat` is the message list and the composer together: it holds no messages and talks to no network, the app passes `messages`, owns the text and gets `onSend`, `onReact` and `onReply` back. `MessageRow` draws one message, with `AgentMark` for a bot and `Attachments` for what it carries; `MessageList` keeps the newest message in view; `Composer` is the field with its send action. An agent that needs a permission asks with `AskCard`, and `AskFold` when the question is long: the tool, the exact input a tap away, and the answers the person may give. `SelectionReply` quotes the lines a reply is answering. The rules behind them (`chatLogic`, `askLogic`, `attachmentsLogic`) are plain functions with tests.

`ActivityFeed` is the other kind of conversation: what happened rather than what was said — one line per event, grouped by day, with `ActivityRow` as its row. It is the feed a home screen or a Space shows, not a chat.

Threading is the first rule. Answers belong under their parent comment, not in a flat list that happens to be sorted by time. The helper that turns a flat list into a tree exists so every app tells the same story about who replied to whom. When a thread gets long, the nesting should still be readable, and the reply action should stay attached to the comment it answers.

Counts are a separate decision from actions. A surface that does not offer likes or comments should hide those actions rather than show a zero. Use the empty state of the data to communicate what the surface actually supports.

Optimism belongs to the app. If a comment should appear before the request finishes, add it to the list and show the pending state; the piece should not guess. In the same way, the heart is a toggle, not a request. It returns the next row, and the app sends the change.

Times and names need one voice. Relative times are for a feed; an exact date is for a detail view. Liked-by sentences and formatted counts should come from the shared helpers so two screens do not describe the same activity in two different ways.

If a new piece is about what people say to each other, it belongs here. If it is about the file they are talking about, it belongs in Files or Media.
