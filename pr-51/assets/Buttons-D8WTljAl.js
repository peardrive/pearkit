import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-I3vVQucf.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-MESZ_yja.js";var s;function c(){return(c=e((()=>{s=`# Buttons

Buttons are the things a person presses. The interesting question in this category is not which control looks best, but what the press means: is the person starting an action, choosing a filter, changing a setting, or learning a shortcut?

A labelled action is the clearest case. It says what will happen and usually looks like a button. An icon-only action is the same idea with less room, so the icon has to be obvious and the tooltip has to carry the name. A filter or tag behaves differently: it marks something as selected rather than doing something immediately. A shortcut hint is not a control at all; it reminds the person of a key they can press. A setting is a state that changes as soon as it is touched, which is why it should not need a Save step.

Most screens only need one primary action. Everything else can be quieter, because a page with several equally loud buttons gives the person no place to start. When an action is already happening, keep the label and show that it is busy rather than replacing the button with a spinner; the layout should not jump under the pointer.

Accessibility is part of the design here. Icon-only controls need a name, press targets need to be large enough for a thumb, and disabled controls need to explain why they are disabled if the reason is not obvious. A tooltip is a good place for a name and a shortcut, but it should never be the only place where important information lives.

Danger is a specific kind of action, not a way to make a button look important. Use it when something is destroyed or cannot be undone. A record button is not dangerous; it is simply recording, and it has its own red so the two ideas do not get mixed up.

The stories in this section are the best place to compare the shapes side by side. If a new piece can be pressed and it is not really a text field or a navigation item, this is probably its home.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Buttons/Overview`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};