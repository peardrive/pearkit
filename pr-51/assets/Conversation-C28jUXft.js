import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-DV6-TpcE.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-B3tez4mc.js";var s;function c(){return(c=e((()=>{s=`# Conversation

Conversation is the social layer around a file: the reactions underneath a picture, the box that writes a comment, and the thread that keeps answers with the comment they answer.

The pieces are deliberately small. A comment is a row; a thread is a tree of rows; a social bar is a count and a few actions. The app supplies the data and the request, while the pieces supply the shape, the wording and the behaviour that makes the interaction feel consistent.

Threading is the first rule. Answers belong under their parent comment, not in a flat list that happens to be sorted by time. The helper that turns a flat list into a tree exists so every app tells the same story about who replied to whom. When a thread gets long, the nesting should still be readable, and the reply action should stay attached to the comment it answers.

Counts are a separate decision from actions. A surface that does not offer likes or comments should hide those actions rather than show a zero. Use the empty state of the data to communicate what the surface actually supports.

Optimism belongs to the app. If a comment should appear before the request finishes, add it to the list and show the pending state; the piece should not guess. In the same way, the heart is a toggle, not a request. It returns the next row, and the app sends the change.

Times and names need one voice. Relative times are for a feed; an exact date is for a detail view. Liked-by sentences and formatted counts should come from the shared helpers so two screens do not describe the same activity in two different ways.

If a new piece is about what people say to each other, it belongs here. If it is about the file they are talking about, it belongs in Files or Media.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Conversation/Overview`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};