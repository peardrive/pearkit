import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-CYcMpS1T.js";import{n as a,r as o}from"./Icon-7azzbQuq.js";import{C as s,D as c,E as l,P as u,S as d,St as f,T as p,ct as m,j as h,k as g,ot as _,ut as v,w as y,xt as b}from"./iframe-SmIoU4ga.js";import{n as x,t as S}from"./Button-VdWElCaj.js";import{n as C,t as w}from"./AppModal-CWrK_EFx.js";import{n as T,t as E}from"./IconButton-Vl34sP4n.js";function D(e,t,n,r,i){let a=t===`right`?e.x-n:e.x,o=Math.round(Math.min(Math.max(8,i.width-n-8),Math.max(8,a))),s=e.y+r<=i.height-8;return{left:o,top:Math.round(s?e.y:Math.max(8,e.y-r-4))}}function O(e,t,n){return{left:Math.round(Math.max(8,(n.width-e)/2)),top:Math.round(Math.max(48,(n.height-t)/2))}}function k(){return(k=e((()=>{})))()}function A({open:e,onClose:t,items:n,anchor:r,align:a=`left`,width:c=220,className:l,style:d}){let g=s(),_=(0,M.useMemo)(()=>(0,N.vars)(f(g)),[g]),y=h();(0,M.useEffect)(()=>{if(!e||v.OS!==`web`||typeof window>`u`)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]);let b=n.reduce((e,t)=>e+(`separator`in t?9:32),12),x=r?D(r,a,c,b,y):O(c,b,y);return(0,P.jsx)(w,{visible:e,transparent:!0,animationType:`none`,statusBarTranslucent:!0,onRequestClose:t,children:(0,P.jsxs)(m,{className:`flex-1`,style:_,children:[(0,P.jsx)(u,{accessibilityRole:`button`,accessibilityLabel:`Close menu`,className:`absolute inset-0`,onPress:t,focusable:!1}),(0,P.jsx)(m,{accessibilityRole:`menu`,className:p(`absolute rounded-lg border border-overlay/10 bg-pane`,l),style:[{width:c,left:x.left,top:x.top,paddingVertical:5,boxShadow:`0px 10px 30px 0px rgba(0,0,0,0.45)`},d],children:n.map(e=>`separator`in e?(0,P.jsx)(m,{className:`my-1 h-px bg-overlay/[0.08]`},e.key):(0,P.jsxs)(u,{accessibilityRole:`menuitem`,accessibilityLabel:e.label,accessibilityState:{disabled:!!e.disabled},disabled:e.disabled,onPress:()=>{t(),e.onSelect()},className:p(`mx-1 flex-row items-center gap-2.5 rounded-sm px-2.5`,e.danger?`hover:bg-danger/[0.12] active:bg-danger/20`:`hover:bg-overlay/[0.08] active:bg-overlay/[0.12]`,v.OS===`web`&&!e.disabled&&`cursor-pointer`,e.disabled&&`opacity-40`),style:{height:32},children:[o(e.icon,{size:15,tone:e.danger?`danger`:e.iconTone??(e.lead?`primary`:`icon-strong`)}),(0,P.jsx)(i,{variant:`body-sm`,weight:e.lead?`bold`:void 0,tone:e.danger?`danger`:`foreground`,numberOfLines:1,className:`min-w-0 flex-1`,children:e.label}),e.shortcut?(0,P.jsx)(i,{variant:`micro`,tone:`subtle`,numberOfLines:1,children:e.shortcut}):null]},e.key))})]})})}function j({icon:e=`more`,label:t,items:n,size:r,variant:i,tooltip:a,align:o=`right`,width:s,disabled:c,accessibilityLabel:l,className:u,style:d}){let f=(0,M.useRef)(null),[p,m]=(0,M.useState)(null),h=p!==null,g=()=>{if(h)return m(null);let e=f.current;if(!e)return m({x:_.get(`window`).width/2,y:_.get(`window`).height/3});e.measureInWindow((e,t,n,r)=>m({x:o===`right`?e+n:e,y:t+r+4}))};return(0,P.jsxs)(P.Fragment,{children:[t?(0,P.jsx)(S,{ref:f,label:t,icon:e===`more`&&t?void 0:e,iconRight:`chevron-down`,size:F(r),variant:I(i),disabled:c,onPress:g,accessibilityLabel:l,accessibilityState:{expanded:h,disabled:!!c},className:u,style:d}):(0,P.jsx)(E,{ref:f,icon:e,size:L(r),variant:R(i),active:h,disabled:c,tooltip:a,accessibilityLabel:l??a??`More`,accessibilityState:{expanded:h,disabled:!!c},onPress:g,className:u,style:d}),(0,P.jsx)(A,{open:h,onClose:()=>m(null),items:n,anchor:p??void 0,align:o,width:s})]})}var M,N,P,F,I,L,R;function z(){return(z=e((()=>{M=t(n()),g(),C(),N=c(),l(),d(),b(),a(),x(),T(),r(),k(),P=y(),F=e=>e===`xs`||e===`sm`?`sm`:e===`lg`?`lg`:`md`,I=e=>e===`solid`?`primary`:e===`ghost`||e===`subtle`||e===`primary`||e===`danger`?e:`secondary`,L=e=>e??`md`,R=e=>e===`primary`?`solid`:e===`secondary`||e===`danger`?`subtle`:e??`ghost`,A.__docgenInfo={description:`A list of actions that drops from a button or opens where you pressed. It sits over everything else in a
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
the top left it sat under a phone's status bar, its first row out of reach: rKeyChat, 2026-11-28).`},align:{required:!1,tsType:{name:`union`,raw:`'left' | 'right'`,elements:[{name:`literal`,value:`'left'`},{name:`literal`,value:`'right'`}]},description:"Which edge of the list sits on `anchor.x`. Default `left`.",defaultValue:{value:`'left'`,computed:!1}},width:{required:!1,tsType:{name:`number`},description:`Width in px. Default 220.`,defaultValue:{value:`220`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}},j.__docgenInfo={description:"A button that owns a `Menu`: press it and the list drops from under it.",methods:[],displayName:`MenuButton`,props:{icon:{required:!1,tsType:{name:`IconSource`},description:"Icon only (an `IconButton`) when there is no label; with a label, a `Button` with this icon leading.",defaultValue:{value:`'more'`,computed:!1}},label:{required:!1,tsType:{name:`string`},description:``},items:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`| {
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
}`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}},{key:`icon`,value:{name:`IconSource`,required:!1}},{key:`danger`,value:{name:`boolean`,required:!1},description:`A destructive action: drawn in the danger colour.`},{key:`disabled`,value:{name:`boolean`,required:!1}},{key:`shortcut`,value:{name:`string`,required:!1},description:"The keyboard shortcut, shown quietly at the right (`⌘C`)."},{key:`lead`,value:{name:`boolean`,required:!1},description:`The menu's main action (a context menu's Send to chat or Reply): bold, its icon in the primary colour.`},{key:`iconTone`,value:{name:`ColorToken`,required:!1},description:"The icon's colour, when it says something (Use this: `success`)."},{key:`onSelect`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}},{name:`signature`,type:`object`,raw:`{ key: string; separator: true }`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`separator`,value:{name:`literal`,value:`true`,required:!0}}]}}]}],raw:`MenuItem[]`},description:``},size:{required:!1,tsType:{name:`union`,raw:`IconButtonSize | ButtonSize`,elements:[{name:`IconButtonSize`},{name:`ButtonSize`}]},description:``},variant:{required:!1,tsType:{name:`union`,raw:`IconButtonVariant | ButtonVariant`,elements:[{name:`IconButtonVariant`},{name:`ButtonVariant`}]},description:``},tooltip:{required:!1,tsType:{name:`string`},description:`Hover tooltip of an icon-only button; also its accessibility label.`},align:{required:!1,tsType:{name:`union`,raw:`'left' | 'right'`,elements:[{name:`literal`,value:`'left'`},{name:`literal`,value:`'right'`}]},description:"The list's edge that lines up with the button. Default `right` (lists open under the button's right edge).",defaultValue:{value:`'right'`,computed:!1}},width:{required:!1,tsType:{name:`number`},description:`Width of the list in px.`},disabled:{required:!1,tsType:{name:`boolean`},description:``},accessibilityLabel:{required:!1,tsType:{name:`string`},description:``},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}export{D as a,k as i,j as n,z as r,A as t};