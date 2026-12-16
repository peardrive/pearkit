import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-BIG2JUSw.js";import{n as a,r as o}from"./Icon-Blw2Dnhr.js";import{C as s,D as c,E as l,I as u,P as d,S as f,St as p,T as m,ct as h,j as g,k as _,ot as v,ut as y,w as b,xt as x}from"./iframe-Dw8jhNkq.js";import{n as S,t as C}from"./Button-CYl576pg.js";import{n as w,t as T}from"./IconButton-DNDSRnVE.js";function E(e,t,n,r,i){let a=t===`right`?e.x-n:e.x,o=Math.round(Math.min(Math.max(8,i.width-n-8),Math.max(8,a))),s=e.y+r<=i.height-8;return{left:o,top:Math.round(s?e.y:Math.max(8,e.y-r-4))}}function D(e,t,n){return{left:Math.round(Math.max(8,(n.width-e)/2)),top:Math.round(Math.max(48,(n.height-t)/2))}}function O(){return(O=e((()=>{})))()}function k({open:e,onClose:t,items:n,anchor:r,align:a=`left`,width:c=220,className:l,style:f}){let _=s(),v=(0,j.useMemo)(()=>(0,M.vars)(p(_)),[_]),b=g();(0,j.useEffect)(()=>{if(!e||y.OS!==`web`||typeof window>`u`)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]);let x=n.reduce((e,t)=>e+(`separator`in t?9:32),12),S=r?E(r,a,c,x,b):D(c,x,b);return(0,N.jsx)(u,{visible:e,transparent:!0,animationType:`none`,statusBarTranslucent:!0,onRequestClose:t,children:(0,N.jsxs)(h,{className:`flex-1`,style:v,children:[(0,N.jsx)(d,{accessibilityRole:`button`,accessibilityLabel:`Close menu`,className:`absolute inset-0`,onPress:t,focusable:!1}),(0,N.jsx)(h,{accessibilityRole:`menu`,className:m(`absolute rounded-lg border border-overlay/10 bg-pane`,l),style:[{width:c,left:S.left,top:S.top,paddingVertical:5,boxShadow:`0px 10px 30px 0px rgba(0,0,0,0.45)`},f],children:n.map(e=>`separator`in e?(0,N.jsx)(h,{className:`my-1 h-px bg-overlay/[0.08]`},e.key):(0,N.jsxs)(d,{accessibilityRole:`menuitem`,accessibilityLabel:e.label,accessibilityState:{disabled:!!e.disabled},disabled:e.disabled,onPress:()=>{t(),e.onSelect()},className:m(`mx-1 flex-row items-center gap-2.5 rounded-sm px-2.5`,e.danger?`hover:bg-danger/[0.12] active:bg-danger/20`:`hover:bg-overlay/[0.08] active:bg-overlay/[0.12]`,y.OS===`web`&&!e.disabled&&`cursor-pointer`,e.disabled&&`opacity-40`),style:{height:32},children:[o(e.icon,{size:15,tone:e.danger?`danger`:e.iconTone??(e.lead?`primary`:`icon-strong`)}),(0,N.jsx)(i,{variant:`body-sm`,weight:e.lead?`bold`:void 0,tone:e.danger?`danger`:`foreground`,numberOfLines:1,className:`min-w-0 flex-1`,children:e.label}),e.shortcut?(0,N.jsx)(i,{variant:`micro`,tone:`subtle`,numberOfLines:1,children:e.shortcut}):null]},e.key))})]})})}function A({icon:e=`more`,label:t,items:n,size:r,variant:i,tooltip:a,align:o=`right`,width:s,disabled:c,accessibilityLabel:l,className:u,style:d}){let f=(0,j.useRef)(null),[p,m]=(0,j.useState)(null),h=p!==null,g=()=>{if(h)return m(null);let e=f.current;if(!e)return m({x:v.get(`window`).width/2,y:v.get(`window`).height/3});e.measureInWindow((e,t,n,r)=>m({x:o===`right`?e+n:e,y:t+r+4}))};return(0,N.jsxs)(N.Fragment,{children:[t?(0,N.jsx)(C,{ref:f,label:t,icon:e===`more`&&t?void 0:e,iconRight:`chevron-down`,size:P(r),variant:F(i),disabled:c,onPress:g,accessibilityLabel:l,accessibilityState:{expanded:h,disabled:!!c},className:u,style:d}):(0,N.jsx)(T,{ref:f,icon:e,size:I(r),variant:L(i),active:h,disabled:c,tooltip:a,accessibilityLabel:l??a??`More`,accessibilityState:{expanded:h,disabled:!!c},onPress:g,className:u,style:d}),(0,N.jsx)(k,{open:h,onClose:()=>m(null),items:n,anchor:p??void 0,align:o,width:s})]})}var j,M,N,P,F,I,L;function R(){return(R=e((()=>{j=t(n()),_(),M=c(),l(),f(),x(),a(),S(),w(),r(),O(),N=b(),P=e=>e===`xs`||e===`sm`?`sm`:e===`lg`?`lg`:`md`,F=e=>e===`solid`?`primary`:e===`ghost`||e===`subtle`||e===`primary`||e===`danger`?e:`secondary`,I=e=>e??`md`,L=e=>e===`primary`?`solid`:e===`secondary`||e===`danger`?`subtle`:e??`ghost`,k.__docgenInfo={description:`A list of actions that drops from a button or opens where you pressed. It sits over everything else in a
pop-up window that covers the screen (React Native's \`Modal\`, portalled on web with the theme re-applied),
so a press anywhere outside closes it. Escape closes it on web.`,methods:[],displayName:`Menu`,props:{open:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Called after an item is chosen, on a press outside, and on Escape (web).`},items:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`| {
    key: string;
    label: string;
    icon?: IconSource;
    /** A destructive action: drawn in the danger colour. */
    danger?: boolean;
    disabled?: boolean;
    /** The keyboard shortcut, shown quietly at the right (\`⌘C\`). */
    shortcut?: string;
    /** The menu's main action (a context menu's Send to chat or Reply): bold, its icon in the primary colour. */
    lead?: boolean;
    /** The icon's colour, when it says something (Use this: \`success\`). */
    iconTone?: ColorToken;
    onSelect: () => void;
  }
| { key: string; separator: true }`,elements:[{name:`signature`,type:`object`,raw:`{
  key: string;
  label: string;
  icon?: IconSource;
  /** A destructive action: drawn in the danger colour. */
  danger?: boolean;
  disabled?: boolean;
  /** The keyboard shortcut, shown quietly at the right (\`⌘C\`). */
  shortcut?: string;
  /** The menu's main action (a context menu's Send to chat or Reply): bold, its icon in the primary colour. */
  lead?: boolean;
  /** The icon's colour, when it says something (Use this: \`success\`). */
  iconTone?: ColorToken;
  onSelect: () => void;
}`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}},{key:`icon`,value:{name:`IconSource`,required:!1}},{key:`danger`,value:{name:`boolean`,required:!1},description:`A destructive action: drawn in the danger colour.`},{key:`disabled`,value:{name:`boolean`,required:!1}},{key:`shortcut`,value:{name:`string`,required:!1},description:"The keyboard shortcut, shown quietly at the right (`⌘C`)."},{key:`lead`,value:{name:`boolean`,required:!1},description:`The menu's main action (a context menu's Send to chat or Reply): bold, its icon in the primary colour.`},{key:`iconTone`,value:{name:`ColorToken`,required:!1},description:"The icon's colour, when it says something (Use this: `success`)."},{key:`onSelect`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},{name:`signature`,type:`object`,raw:`{ key: string; separator: true }`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`separator`,value:{name:`literal`,value:`true`,required:!0}}]}}]}],raw:`MenuItem[]`},description:``},anchor:{required:!1,tsType:{name:`MenuAnchor`},description:`The point the list hangs from, in window coordinates. Without one it opens in the middle of the screen (at
the top left it sat under a phone's status bar, its first row out of reach: rKeyChat, 2026-11-28).`},align:{required:!1,tsType:{name:`union`,raw:`'left' | 'right'`,elements:[{name:`literal`,value:`'left'`},{name:`literal`,value:`'right'`}]},description:"Which edge of the list sits on `anchor.x`. Default `left`.",defaultValue:{value:`'left'`,computed:!1}},width:{required:!1,tsType:{name:`number`},description:`Width in px. Default 220.`,defaultValue:{value:`220`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}},A.__docgenInfo={description:"A button that owns a `Menu`: press it and the list drops from under it.",methods:[],displayName:`MenuButton`,props:{icon:{required:!1,tsType:{name:`IconSource`},description:"Icon only (an `IconButton`) when there is no label; with a label, a `Button` with this icon leading.",defaultValue:{value:`'more'`,computed:!1}},label:{required:!1,tsType:{name:`string`},description:``},items:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`| {
    key: string;
    label: string;
    icon?: IconSource;
    /** A destructive action: drawn in the danger colour. */
    danger?: boolean;
    disabled?: boolean;
    /** The keyboard shortcut, shown quietly at the right (\`⌘C\`). */
    shortcut?: string;
    /** The menu's main action (a context menu's Send to chat or Reply): bold, its icon in the primary colour. */
    lead?: boolean;
    /** The icon's colour, when it says something (Use this: \`success\`). */
    iconTone?: ColorToken;
    onSelect: () => void;
  }
| { key: string; separator: true }`,elements:[{name:`signature`,type:`object`,raw:`{
  key: string;
  label: string;
  icon?: IconSource;
  /** A destructive action: drawn in the danger colour. */
  danger?: boolean;
  disabled?: boolean;
  /** The keyboard shortcut, shown quietly at the right (\`⌘C\`). */
  shortcut?: string;
  /** The menu's main action (a context menu's Send to chat or Reply): bold, its icon in the primary colour. */
  lead?: boolean;
  /** The icon's colour, when it says something (Use this: \`success\`). */
  iconTone?: ColorToken;
  onSelect: () => void;
}`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}},{key:`icon`,value:{name:`IconSource`,required:!1}},{key:`danger`,value:{name:`boolean`,required:!1},description:`A destructive action: drawn in the danger colour.`},{key:`disabled`,value:{name:`boolean`,required:!1}},{key:`shortcut`,value:{name:`string`,required:!1},description:"The keyboard shortcut, shown quietly at the right (`⌘C`)."},{key:`lead`,value:{name:`boolean`,required:!1},description:`The menu's main action (a context menu's Send to chat or Reply): bold, its icon in the primary colour.`},{key:`iconTone`,value:{name:`ColorToken`,required:!1},description:"The icon's colour, when it says something (Use this: `success`)."},{key:`onSelect`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},{name:`signature`,type:`object`,raw:`{ key: string; separator: true }`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`separator`,value:{name:`literal`,value:`true`,required:!0}}]}}]}],raw:`MenuItem[]`},description:``},size:{required:!1,tsType:{name:`union`,raw:`IconButtonSize | ButtonSize`,elements:[{name:`IconButtonSize`},{name:`ButtonSize`}]},description:``},variant:{required:!1,tsType:{name:`union`,raw:`IconButtonVariant | ButtonVariant`,elements:[{name:`IconButtonVariant`},{name:`ButtonVariant`}]},description:``},tooltip:{required:!1,tsType:{name:`string`},description:`Hover tooltip of an icon-only button; also its accessibility label.`},align:{required:!1,tsType:{name:`union`,raw:`'left' | 'right'`,elements:[{name:`literal`,value:`'left'`},{name:`literal`,value:`'right'`}]},description:"The list's edge that lines up with the button. Default `right` (lists open under the button's right edge).",defaultValue:{value:`'right'`,computed:!1}},width:{required:!1,tsType:{name:`number`},description:`Width of the list in px.`},disabled:{required:!1,tsType:{name:`boolean`},description:``},accessibilityLabel:{required:!1,tsType:{name:`string`},description:``},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}export{E as a,O as i,A as n,R as r,k as t};