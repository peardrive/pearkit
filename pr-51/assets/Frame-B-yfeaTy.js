import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-DW_FvzvY.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-pKMsuxl4.js";var s;function c(){return(c=e((()=>{s=`# Frame

Frame is the window and how you move around it. It is the app shell: the panes, the sidebar, the toolbar, the pane header, the tabs and the small surfaces that hold everything else. The content inside those surfaces belongs to the other categories; the job of Frame is to make the window behave like a PearDrive window.

The guiding idea is composition. A screen should be built from these pieces rather than from a private copy of a toolbar or a pane. When a screen needs a new piece of chrome, the piece belongs here, where every app gets it and the behaviour can be fixed once. That is also how the desktop and mobile layouts stay related instead of turning into two separate products.

Drag regions are explicit. A frameless window only moves where the interface says it can move, so the title bar and the sidebar header mark their drag areas while the buttons inside them stay clickable. Anything interactive inside a drag region is excluded automatically, which is why a window control can sit next to the title and still work.

Resizing is a keyboard action as well as a pointer one. The handle between two panes can be dragged, double-clicked to reset and stepped with the arrow keys. The sidebar can be resized or collapsed to an icon rail, and its state belongs to the sidebar rather than to a copy in the app. That keeps the desktop rail and the mobile drawer from disagreeing.

Scrolling belongs to the pane body. A second scroll view around the whole window is usually a sign that the shell is being rebuilt instead of used.

Tools have names. A toolbar button needs a tooltip, and a window control needs a real window action rather than a decorative dot. If the window has traffic lights, they should close, minimise and zoom the actual window through the Electron bridge.

Frame is a good place to start when a layout feels wrong. The problem is often a missing piece of chrome, not a missing feature inside the pane.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Frame/Overview`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};