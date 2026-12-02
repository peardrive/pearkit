import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-DV6-TpcE.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-B3tez4mc.js";var s;function c(){return(c=e((()=>{s=`# Tools

Tools are the ready-made features every app carries: a debug-notes recorder, an update notice and a network status card. They are different from the pieces in the other categories because they already know how to do a job, not just how to look.

A button is a shape. An update notice is a job: it knows how to download an update, install it and restart the app. A network card is a job: it knows how to show a connection, its peers, its rates and how to pause. That opinion is the point. Use the tool as it is, and change it here when an app needs a variation, rather than forking it into the app.

The hooks are part of the tool. A debug-notes hook owns the recorder and the trace; a window-controls hook owns the state of the window. An app should not keep a second \`recording\` boolean or a second copy of the connection state, because the two copies will eventually disagree.

Graceful absence matters as much as the happy path. There may be no microphone, no Electron bridge or no network. A tool should say what it can and cannot do instead of crashing or silently pretending. Check the compact and unavailable stories before shipping a tool into a window.

Some tools need a host. The update notice needs a place to sit, and the network card needs real peer data. Pass that in rather than reading a global, so the same tool can appear in a sidebar, a settings page or a debug window.

One tool should do one job. If a screen needs a status line and a pause button but not the whole card, compose the smaller pieces instead of adding unrelated actions to the card. And debug notes are for people, not telemetry: they record what someone did and said, on their own machine, when they ask for it.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Tools/Overview`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};