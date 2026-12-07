import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-B1qNgIcq.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-CY9S92-y.js";var s;function c(){return(c=e((()=>{s=`# Input

Input is where a person types something or drops something in. That might be a name, a search, a link or a longer piece of text, and the field should make the job obvious before the person starts typing.

The first rule is that a field always has a label. A placeholder disappears as soon as someone types, so it cannot be the only explanation of what the field wants. A short hint underneath is a good place for the extra sentence that makes the label make sense. When something is wrong, the error belongs next to the field it belongs to, not in a summary at the bottom of a long form.

Choose the field by the job, not by the shape. A search (\`SearchField\`) has a clear action and often a shortcut; a link (\`LinkField\`) is something you copy and share; everything else is ordinary text (\`TextField\`). If the person is choosing between options rather than entering a value, it is not an input and should live with the control that fits.

Two pieces are not fields in the typing sense. \`DropZone\` is the place a file is dropped or chosen from, with its own hover and busy states. \`EmojiPicker\` is the small grid a chat or a comment reaches for; it returns the emoji, and the app decides what to do with it.

State is a decision you make once. A form is either controlled or uncontrolled for its whole life; switching halfway through makes the value jump between two owners. Pick the model that fits the surrounding screen and keep it consistent.

Search is a small conversation. The shortcut is a hint, not the only way in, and the clear button should be easy to reach without deleting character by character. A link field is similar: copying is the whole action, so the copied state is the feedback and a second toast saying the same thing is noise.

Input should feel calm. One job per field, a label that stays visible, help where it is needed and an error that appears close to the problem. If the field needs a whole new interaction model, that is probably a new piece and a conversation for this category.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Input/Overview`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};