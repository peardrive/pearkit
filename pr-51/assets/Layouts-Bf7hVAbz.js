import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-DW_FvzvY.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-pKMsuxl4.js";var s;function c(){return(c=e((()=>{s=`# Layouts

A layout is a whole screen, built only from the pieces in the categories above. The PearDrop desktop window and the mobile screens live here, and they are as much a test as they are a demonstration.

The rule is that a layout uses exported pieces and nothing else. If a screen needs markup of its own, that is a sign a piece is missing, and the fix belongs in that piece's category. This is what keeps the layouts honest: they cannot quietly grow a private toolbar or a one-off row that no app can reuse.

The layouts are interactive. Filtering, searching, selecting, resizing and collapsing all work in the stories, because a static picture cannot catch the spacing, overflow or focus problems that appear when a real person uses the screen. When a piece changes, opening its layout is often the fastest way to see whether the change broke a real arrangement.

Both themes are first-class. A layout is checked in Pear Dark and Pear Light, and the custom theme story exists to prove that the pieces are not secretly hard-coding one palette. If a layout only works in the default theme, the layout is not finished.

A layout is not a product route. It shows how the pieces fit together with fixture data; requests, routing, persistence and business rules belong to the app. The point is to demonstrate composition without pretending to be the app itself.

If you are tempted to add a new surface or control to a layout, stop and ask where that piece belongs. Adding it to the right category and using it from the layout is what keeps the library growing in one direction.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`Layouts/Overview`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};