import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{O as t}from"./iframe-CKve8NZN.js";import{i as n,r}from"./react-BfaX7MxJ.js";import{a as i,o as a,s as o}from"./blocks-DVUNNRyq.js";var s;function c(){return(c=e((()=>{s=`# People

PearDrive is peer-to-peer, so the thing that identifies someone is a key rather than a username on a server. The People category is about making that key feel human without pretending it is a social profile.

The pieces here are small on purpose. An avatar turns a seed into a stable, recognisable mark, so the same person looks the same everywhere without an app having to store a picture. A peer key is long and unfriendly, so it is shown in a compact form with both ends visible and the full value available when it matters.

The important rule is that identity is not status. A person can be online, offline, transferring or waiting, but those are states of a connection and belong with the feedback pieces. An avatar or a peer chip should not quietly grow a status dot and start telling a second story.

Seeds should be deterministic. If two screens show the same peer, they should not pick two different gradient colours because the list was sorted differently. Initials are a fallback for an empty name, not a requirement; an unnamed peer should still produce something stable.

Keys should be truncated in a way that keeps them recognisable. Cutting only the end makes two long keys look identical, so the middle is the part to lose. The full key can live in a tooltip or a detail row, where it is available without making every list row enormous.

Sizes are deliberate too. Pick one of the sizes the piece offers rather than scaling an avatar with a transform, because a blurry face is worse than a smaller clear one. If the person needs a profile, a presence indicator or a list of peers, those are separate pieces and probably a separate conversation.
`})))()}function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{title:`People/Overview`}),`
`,(0,d.jsx)(i,{children:s})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),o(),c()})))()}f();export{u as default};