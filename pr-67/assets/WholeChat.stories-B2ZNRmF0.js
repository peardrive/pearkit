import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-B172ExIJ.js";import{E as a,P as o,T as s,ct as c,k as l,w as u}from"./iframe-qDWEzegH.js";import{i as ee,r as te}from"./emoji-WeVVYoAQ.js";import{i as ne,n as re}from"./ContextMenu-CA3fPzBe.js";import{a as ie,l as ae}from"./AddShared-KRnD9_dM.js";import{i as oe,n as se,r as ce,t as d}from"./AddMenu-DOhZ-lh7.js";import{i as le,r as ue}from"./recorder-ChB_0PXi.js";import{c as de,i as fe,u as f}from"./reactionsLogic-CZGuhBlb.js";import{s as pe,t as p}from"./heldLogic-CldcCzWq.js";import{n as me,t as he}from"./MessageList-CcTIS-Tj.js";import{n as ge,t as _e}from"./Composer-C7DCwwyb.js";import{i as m,n as ve,o as ye,r as be}from"./refsLogic-DLiyXTDs.js";import{r as xe}from"./madeLogic-B01Xwj_G.js";import{n as Se,t as h}from"./WorkLine-BLK5RQ7h.js";function Ce(e,t,n=we){let r=!1;return{async start(n){return r=!await t().catch(()=>!1),!r&&e.start(n)},stop:()=>e.stop(),...e.mics?{mics:()=>e.mics()}:null,...e.probe?{probe:async()=>(r=!await t().catch(()=>!1),r?n:e.probe())}:null,get type(){return e.type},get active(){return e.active},get stream(){return e.stream},get error(){return r?n:e.error}}}var we;function Te(){return(Te=e((()=>{we=`The microphone is off for this app: turn it on in System Settings → Privacy & Security → Microphone.`})))()}function Ee(e={},t=g){return{...t,...e}}function De(e){let t=e.filter(Boolean);return t.length?t.length===1?`${t[0]} is writing…`:`${t.slice(0,-1).join(`, `)} and ${t[t.length-1]} are writing…`:``}var g,_;function Oe(){return(Oe=e((()=>{g={look:`bubbles`,compact:!0,avatars:`column`,textScale:1,times:!1,days:!1,reactions:!0,replies:!0,copy:!0,delete:!0,tools:`held`,attach:!0,addLook:`stack`,typing:!0,options:!0,starters:!0},_={look:`bubbles`,compact:!1,avatars:`column`,textScale:1,times:!0,days:!0,reactions:!0,replies:!0,copy:!0,delete:!0,tools:`held`,attach:!0,addLook:`stack`,typing:!0,options:!0,starters:!1}})))()}function ke({look:e,onAttach:t}){let n=ae({files:()=>t(`files`),media:()=>t(`media`)});return e===`menu`?(0,b.jsx)(d,{size:`sm`,accessibilityLabel:`Add to the message`,items:n}):(0,b.jsx)(ce,{size:`sm`,accessibilityLabel:`Add to the message`,items:n,layout:e===`list`?`list`:`auto`})}function v({messages:e,me:t,features:n,onSend:r,onReact:a,onChoose:l,onAttach:u,onOpenAttachment:te,typing:re=[],placeholder:ie=`Message`,emptyText:ae,starters:oe=[],busy:se,onStop:ce,refs:d=[],onAddRef:le,onRemoveRef:fe,onOpenRef:f,transcribe:pe,askMicrophone:p,onListening:me,listeningHint:ge,onReactMade:m,onUseMade:ve,useLabel:ye,madeMenu:Se,onApprove:h,canApprove:we,onDelete:Te,canDelete:g,renderText:_,below:Oe,foldLines:v,composerSize:Ae,fieldClassName:x,sendable:S,onDeleteForMe:C,onDeleteForEveryone:w,roomOwnerId:T,onAuthorPress:je,header:E,workLine:D,className:O,style:k}){let A=(0,y.useMemo)(()=>Ee(n),[n]),[j,M]=(0,y.useState)(``),[N,P]=(0,y.useState)(null),[F,I]=(0,y.useState)([]),Me=(0,y.useMemo)(()=>new Map(e.map(e=>[e.id,e])),[e]),L=N?Me.get(N):void 0,Ne=(0,y.useMemo)(()=>p?Ce(ue(),p):void 0,[p]),R=(0,y.useCallback)(e=>{let t=e.trim();(t||S)&&(r(t,{replyTo:N??void 0,refs:[...d]}),M(``),P(null))},[r,N,d,S]),z=(e,t)=>{I(e=>ee(e,de(t),8)),a?.(e,t)},B=(e,t,n)=>{I(e=>ee(e,de(n),8)),m?.(e.id,t,n)},V=le&&A.replies?(e,t)=>le(xe(t)):void 0,H=(e,t)=>Se?Se(e,t):ne({where:`chat`,onRefer:V?()=>V(t,e):void 0,onUse:ve?()=>ve(e,t.id):void 0,useLabel:ye,onCopy:A.copy?()=>void globalThis.navigator?.clipboard?.writeText(e.label).catch(()=>{}):void 0}),U=e.length?void 0:(0,b.jsxs)(c,{className:`gap-3 px-3 pb-2`,children:[ae?(0,b.jsx)(i,{variant:`caption`,tone:`muted`,className:`text-center`,children:ae}):null,A.starters&&oe.length?(0,b.jsx)(c,{className:s(`gap-1.5`,A.look===`bubbles`?`items-end`:`items-start`),children:oe.map(e=>(0,b.jsx)(o,{onPress:()=>R(e),accessibilityRole:`button`,className:`border border-dashed border-primary/45 px-3 py-1.5 hover:bg-primary/[0.08] active:bg-primary/[0.14]`,style:{borderRadius:16,borderBottomRightRadius:A.look===`bubbles`?5:16},children:(0,b.jsx)(i,{variant:`label`,tone:`primary-text`,style:{fontSize:A.compact?13:14.5},children:e})},e))}):null]});return(0,b.jsxs)(c,{className:s(`flex-1 bg-background`,O),style:k,children:[(0,b.jsx)(he,{className:`flex-1`,messages:e,currentUserId:t.id,look:A.look,avatars:A.avatars,textScale:A.textScale,compact:A.compact,showDays:A.days,showTimes:A.times,actions:A.tools===`held`?`hold`:`under`,recentReactions:F,onReact:A.reactions&&a?z:void 0,onReply:A.replies?P:void 0,onOpenAttachment:te,onOpenRef:f,onChoose:A.options?l:void 0,madeMenu:H,onReactMade:A.reactions&&m?B:void 0,onReplyMade:V,heldMade:e=>be(d,xe(e).subject),onApprove:h,canApprove:we,onDelete:A.delete?Te:void 0,canDelete:g?e=>g(e):void 0,renderText:_,below:Oe,foldLines:v,onDeleteForMe:A.delete?C:void 0,onDeleteForEveryone:A.delete?w:void 0,roomOwnerId:T,onAuthorPress:je,emptyState:U,header:E,footer:A.typing&&re.length?(0,b.jsx)(i,{variant:`micro`,tone:`muted`,className:`px-3 pt-1.5`,accessibilityLiveRegion:`polite`,children:De(re)}):null}),(0,b.jsx)(_e,{value:j,onChangeText:M,onSend:()=>R(j),placeholder:ie,above:D,compact:A.compact,size:Ae,fieldClassName:x,sendable:S,replyTo:L?{name:L.author.name,text:L.text}:null,onCancelReply:()=>P(null),refs:d,onRemoveRef:fe,onOpenRef:f,busy:se,onStop:ce,listeningHint:ge,add:A.attach&&u?(0,b.jsx)(ke,{look:A.addLook,onAttach:u}):void 0,voice:pe?{transcribe:pe,recorder:Ne,onStart:()=>me?.(!0),onStop:e=>me?.(!1,e)}:void 0})]})}var y,b;function Ae(){return(Ae=e((()=>{y=t(n()),l(),a(),r(),re(),oe(),se(),ie(),te(),Te(),le(),fe(),me(),ge(),Oe(),m(),b=u(),v.__docgenInfo={description:"The whole chat, for any app, built from Pearkit's pieces: the messages (`MessageList`), each at rest with nothing\nbut its words and what it was given, and opened by a hold or a click (`HeldMessage`: the emoji, Reply, Copy,\nDetails, Delete; `features.tools: 'under'` keeps them under every message as before); an agent's options as\nbuttons and what it made as pictures (`MadeTile`); and the `Composer`, with the references waiting above the\nfield, the add button inside it, the microphone and Send. It keeps only what is being written and what is being\nanswered; the messages, the references and the network are the app's.",methods:[],displayName:`Chat`,props:{messages:{required:!0,tsType:{name:`Array`,elements:[{name:`ChatMessage`}],raw:`ChatMessage[]`},description:``},me:{required:!0,tsType:{name:`ChatAuthor`},description:`Who is writing here.`},features:{required:!1,tsType:{name:`Partial`,elements:[{name:`ChatFeatures`}],raw:`Partial<ChatFeatures>`},description:"What it shows and allows: a preset (`CHAT_SIDEBAR`, `CHAT_ROOM`) or some switched (`chatFeatures({...})`)."},onSend:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(text: string, sent: ChatSent) => void`,signature:{arguments:[{type:{name:`string`},name:`text`},{type:{name:`ChatSent`},name:`sent`}],return:{name:`void`}}},description:"A message to send. Pearkit sends nothing: the app does, and passes it back in `messages`."},onReact:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, c: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`string`},name:`c`}],return:{name:`void`}}},description:`Give an emoji to a message, or take mine back (the heart is '+').`},onChoose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, optionId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`string`},name:`optionId`}],return:{name:`void`}}},description:`An agent's option was chosen.`},onAttach:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(kind: 'files' | 'media') => void`,signature:{arguments:[{type:{name:`union`,raw:`'files' | 'media'`,elements:[{name:`literal`,value:`'files'`},{name:`literal`,value:`'media'`}]},name:`kind`}],return:{name:`void`}}},description:`The add button inside the field: files, or photos and video.`},onOpenAttachment:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(attachment: ChatAttachment, message: ChatMessage) => void`,signature:{arguments:[{type:{name:`ChatAttachment`},name:`attachment`},{type:{name:`ChatMessage`},name:`message`}],return:{name:`void`}}},description:``},typing:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Names of the others writing now.`,defaultValue:{value:`[]`,computed:!1}},placeholder:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Message'`,computed:!1}},emptyText:{required:!1,tsType:{name:`string`},description:`Said while there are no messages.`},starters:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Things to say first, while there are no messages: a press sends one.`,defaultValue:{value:`[]`,computed:!1}},busy:{required:!1,tsType:{name:`boolean`},description:`An answer is coming: with the field empty, Send turns into Stop.`},onStop:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},refs:{required:!1,tsType:{name:`Array`,elements:[{name:`ChatRef`}],raw:`ChatRef[]`},description:`The things the next message is about: chips above the field. The app keeps them.`,defaultValue:{value:`[]`,computed:!1}},onAddRef:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(ref: ChatRef) => void`,signature:{arguments:[{type:{name:`ChatRef`},name:`ref`}],return:{name:`void`}}},description:`A thing to add to them: Reply on a made thing (and the app's own Send to chat, drags, clicks while listening).`},onRemoveRef:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(ref: ChatRef) => void`,signature:{arguments:[{type:{name:`ChatRef`},name:`ref`}],return:{name:`void`}}},description:``},onOpenRef:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(ref: ChatRef) => void`,signature:{arguments:[{type:{name:`ChatRef`},name:`ref`}],return:{name:`void`}}},description:`A double click on a reference: the app goes to the thing and lights it up.`},transcribe:{required:!1,tsType:{name:`Transcribe`},description:`Talking instead of typing: the microphone writes into the field. The app turns the audio into words.`},askMicrophone:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => Promise<boolean>`,signature:{arguments:[],return:{name:`Promise`,elements:[{name:`boolean`}],raw:`Promise<boolean>`}}},description:"Ask the system for the microphone first (Electron on a Mac: `askForMediaAccess`)."},onListening:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(on: boolean, why?: VoiceStopReason) => void`,signature:{arguments:[{type:{name:`boolean`},name:`on`},{type:{name:`VoiceStopReason`},name:`why`}],return:{name:`void`}}},description:`The microphone is listening (true) or not: the app can gather what is pressed meanwhile as references.`},listeningHint:{required:!1,tsType:{name:`string`},description:`Said above the field while listening.`},onReactMade:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, made: ChatMade, c: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`ChatMade`},name:`made`},{type:{name:`string`},name:`c`}],return:{name:`void`}}},description:`An emoji given to a made thing, or taken back.`},onUseMade:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(made: ChatMade, messageId: string) => void`,signature:{arguments:[{type:{name:`ChatMade`},name:`made`},{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:`Use this on a made thing: only an app with a place for it (Studio's proposal, Pearcast's timeline).`},useLabel:{required:!1,tsType:{name:`string`},description:`The app's word for Use ("Save as new version").`},onApprove:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, choice: ApprovalChoice | null) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`union`,raw:`ApprovalChoice | null`,elements:[{name:`union`,raw:`'use' | 'not_yet'`,elements:[{name:`literal`,value:`'use'`},{name:`literal`,value:`'not_yet'`}]},{name:`null`}]},name:`choice`}],return:{name:`void`}}},description:"The agent's approval was answered (`use`, `not_yet`), or opened again (null)."},canApprove:{required:!1,tsType:{name:`boolean`},description:`Whether this person may Use (write access to the thing). Default true.`},onDelete:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:"Delete a message (Delete under it, asked once). The app removes it or marks it `redacted`."},canDelete:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(message: ChatMessage) => boolean`,signature:{arguments:[{type:{name:`ChatMessage`},name:`message`}],return:{name:`boolean`}}},description:"Who may delete a message. Default: its author (`me`) only. A room's owner passes a rule that includes them."},renderText:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(text: string, message: ChatMessage) => React.ReactNode | null`,signature:{arguments:[{type:{name:`string`},name:`text`},{type:{name:`ChatMessage`},name:`message`}],return:{name:`union`,raw:`React.ReactNode | null`,elements:[{name:`ReactReactNode`,raw:`React.ReactNode`},{name:`null`}]}}},description:"Draw a run of plain words yourself: names in a message (`MarkdownText` `renderText`)."},below:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(message: ChatMessage) => React.ReactNode`,signature:{arguments:[{type:{name:`ChatMessage`},name:`message`}],return:{name:`ReactReactNode`,raw:`React.ReactNode`}}},description:`Blocks under a message's words, inside its bubble (a link's card, an alarm): the app's own.`},foldLines:{required:!1,tsType:{name:`number`},description:`Fold a long message after this many lines, with "Show more".`},composerSize:{required:!1,tsType:{name:`union`,raw:`keyof typeof COMPOSER_HEIGHTS`,elements:[{name:`literal`,value:`sm`},{name:`literal`,value:`md`},{name:`literal`,value:`lg`}]},description:"The message field's one height (`COMPOSER_HEIGHTS`): the field, the microphone and Send all this tall."},fieldClassName:{required:!1,tsType:{name:`string`},description:`Classes for the message field itself (a darker field).`},sendable:{required:!1,tsType:{name:`boolean`},description:`Picked files wait to be sent (the app keeps them): Send is ready with no words, and sends ''.`},onDeleteForMe:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:"Delete for me: the message goes from this device only (anyone, any message). With `onDeleteForEveryone`, the\ntrash can offers both. When every person has deleted a message, the app marks it `lost`."},onDeleteForEveryone:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:"Delete for everyone: offered to its author, the person an agent works for, and `roomOwnerId`."},roomOwnerId:{required:!1,tsType:{name:`string`},description:`The room's owner: may delete any message for everyone.`},onAuthorPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(author: ChatAuthor) => void`,signature:{arguments:[{type:{name:`ChatAuthor`},name:`author`}],return:{name:`void`}}},description:`An author's mark or name was pressed: open their profile.`},madeMenu:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(made: ChatMade, message: ChatMessage) => MenuItem[]`,signature:{arguments:[{type:{name:`ChatMade`},name:`made`},{type:{name:`ChatMessage`},name:`message`}],return:{name:`Array`,elements:[{name:`MenuItem`}],raw:`MenuItem[]`}}},description:`A made thing's right-click, when the app wants other items than Reply, Use this and Copy.`},header:{required:!1,tsType:{name:`ReactNode`},description:`Shown above the messages (a load-older line, a notice).`},workLine:{required:!1,tsType:{name:`ReactNode`},description:"What an agent is doing right now, resting on the field's top edge: a `WorkLine`. Nothing of the work is written\ninto the conversation; its steps are kept on the answer (`ChatMessage.steps`) and read in its Details."},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function x(e){let{start:t=I,...n}=e,[r,i]=(0,C.useState)(t),[a,o]=(0,C.useState)([]),[s,l]=(0,C.useState)(``),u=(e,t)=>i(n=>n.map(n=>n.id===e?t(n):n));return(0,w.jsxs)(c,{style:{gap:6},children:[(0,w.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:640},children:(0,w.jsx)(v,{me:k,messages:r,refs:a,onAddRef:e=>o(t=>ve(t,e)),onRemoveRef:e=>o(t=>ye(t,e.subject)),onOpenRef:e=>l(`Shown in place: ${e.label}`),onSend:(e,t)=>{i(n=>[...n,{id:String(n.length+1),author:k,ts:Date.now(),text:e,refs:t.refs,re:t.replyTo?[t.replyTo]:void 0}]),o([])},onReact:(e,t)=>u(e,e=>({...e,reactions:Me(f(L(e.reactions),t))})),onReactMade:(e,t,n)=>u(e,e=>({...e,made:e.made?.map(e=>e.id===t.id?{...e,reactions:f(e.reactions,n)}:e)})),onChoose:(e,t)=>u(e,e=>({...e,chosen:t})),onUseMade:(e,t)=>{u(t,t=>({...t,made:t.made?.map(t=>({...t,used:t.id===e.id}))})),l(`Submitted: ${e.label}`)},onApprove:(e,t)=>u(e,e=>({...e,approval:e.approval&&{...e.approval,answer:t}})),onAttach:e=>l(`Add: ${e}`),onDelete:e=>i(t=>t.filter(t=>t.id!==e)),...n})}),(0,w.jsx)(c,{style:{minHeight:18},children:s?(0,w.jsx)(`span`,{style:{font:`12px system-ui`,color:`gray`},children:s}):null})]})}function S(e){let t=e.split(/(@\w+)/g);return t.length===1?null:t.map((e,t)=>e.startsWith(`@`)?(0,w.jsx)(i,{weight:`bold`,tone:e===`@you`?`gold`:`primary-text`,children:e},t):e)}var C,w,T,je,E,D,O,k,A,j,M,N,P,F,I,Me,L,Ne,R,z,B,V,H,U,W,G,K,q,J,Y,Pe,Fe,X,Z,Ie,Q,Le,$,Re;function ze(){return(ze=e((()=>{C=t(n()),l(),fe(),r(),Ae(),pe(),Se(),m(),w=u(),{expect:T,fireEvent:je,userEvent:E,waitFor:D,within:O}=__STORYBOOK_MODULE_TEST__,k={id:`me`,name:`You`},A={id:`opus`,name:`Opus 5.5`,agent:!0},j=e=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="#ECEAF3">${e.map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="${n}"/>`).join(``)}</svg>`)}`,M=j([[7,14,4.2],[15,9,3.6],[16.5,16.5,3],[10,6.5,2.4]]),N=j([[12,8,3.4],[6.5,16,3.4],[17.5,16,3.4]]),P={subject:`pearkit:icon/group`,kind:`icon`,label:`group`,detail:`Icon`,preview:M},F=Date.now()-6e5,I=[{id:`1`,author:k,ts:F,text:`Draw me a "group" icon, a few ways.`,refs:[P]},{id:`2`,author:A,ts:F+3e4,text:`Which feel should it have?`,options:[{id:`soft`,label:`Soft`,detail:`Round, settled, friendly`},{id:`crisp`,label:`Crisp`,detail:`Even circles in a row`}]},{id:`3`,author:A,ts:F+9e4,text:`Two tries:`,made:[{id:`marbles`,kind:`icon`,label:`group · marbles`,preview:M,reactions:[{c:`+`,n:1}]},{id:`three`,kind:`icon`,label:`group · three`,preview:N}]},{id:`4`,author:A,ts:F+12e4,text:``,approval:{question:`Submit to the group icon proposal?`,preview:M,words:{done:`Submitted to the group icon proposal`}}}],Me=e=>e.map(e=>({emoji:e.c,count:e.n,mine:e.me})),L=(e=[])=>e.map(e=>({c:e.emoji,n:e.count,me:e.mine})),Ne={title:`Chat/Chat`,tags:[`use/conversation/chat`,`project/studio`,`project/rkeychat`],component:v,parameters:{docs:{description:{component:"**The whole chat**, for an app that wants it without placing the pieces. A message at rest is its words and, on its bottom right edge, the reactions it was given: nothing else. A hold (a touch screen) or a plain click (a pointer) opens it (`HeldMessage`): its author over it, one line of emoji, then a small list: when it was posted, Reply, Copy, Details (a whole page, `MessageDetails`), Delete (asked in the same list). Around the messages: an agent's options as buttons; what it made as pictures (`MadeTile`, Use only on the right-click and only with `onUseMade`); its approval ask as a one-line card; and the `Composer` with the references waiting above the field, what an agent is doing on its top edge (`workLine`, a `WorkLine`), the add button inside it, the microphone (with `transcribe`; `askMicrophone` asks the system first) and Send, which turns into Stop while `busy`. `features` switches what it shows (`CHAT_SIDEBAR`, `CHAT_ROOM`, or `chatFeatures({...})`); `tools: 'under'` is the older way, the tools under every message. It keeps only what is being written and answered: the messages, the references and the network are the app's."}}}},R={render:e=>(0,w.jsx)(x,{...e})},z={render:()=>(0,w.jsx)(x,{start:[],emptyText:`Ask about the component on screen.`,starters:[`What could be simpler here?`,`Draw me an icon for this`]})},B={render:()=>(0,w.jsx)(x,{features:_})},V={render:()=>(0,w.jsx)(x,{features:g,busy:!0,onStop:()=>{},typing:[`Opus 5.5`]})},H={render:()=>(0,w.jsx)(x,{}),play:async({canvasElement:e})=>{let t=O(e),n=O(e.ownerDocument.body);await E.click(t.getByRole(`radio`,{name:/^Soft/})),await D(()=>T(t.getByRole(`radio`,{name:/^Soft/})).toBeChecked()),await E.click(t.getByRole(`button`,{name:`Use`})),await T(t.getByText(`Submitted to the group icon proposal`)).toBeInTheDocument(),je.contextMenu(t.getByLabelText(`group · three`),{clientX:200,clientY:300}),await E.click(await n.findByRole(`menuitem`,{name:`Reply`})),await D(()=>T(t.getByRole(`button`,{name:`Take out group · three`})).toBeInTheDocument()),await E.type(t.getByPlaceholderText(`Message`),`Rounder, like this one.`),await E.click(t.getByRole(`button`,{name:`Send`})),await D(()=>T(t.getByText(`Rounder, like this one.`)).toBeInTheDocument()),await T(t.queryByRole(`button`,{name:`Take out group · three`})).toBeNull()}},U=async(e,t)=>{let n=O(e.ownerDocument.body),r=O(e).getByText(t);return globalThis.matchMedia?.(`(pointer: coarse)`).matches?(await E.pointer({keys:`[MouseLeft>]`,target:r}),await new Promise(e=>setTimeout(e,500)),await E.pointer({keys:`[/MouseLeft]`,target:r})):await E.click(r),await n.findByTestId(`held-message`),n},W=e=>D(()=>T(O(e.ownerDocument.body).queryByTestId(`held-message`)).toBeNull()),G={render:()=>(0,w.jsx)(x,{features:_,start:I.slice(0,2)}),play:async({canvasElement:e})=>{let t=O(e);for(let e of[`Reply`,`Copy`,`Delete`])await T(t.queryAllByRole(`button`,{name:e})).toHaveLength(0);let n=await U(e,`Draw me a "group" icon, a few ways.`);await T(O(n.getByTestId(`held-who`)).getByText(`You`)).toBeInTheDocument(),await E.click(n.getByRole(`button`,{name:`Heart`})),await W(e);let r=await t.findByRole(`button`,{name:`Heart, 1, yours`});await E.click(r),await D(()=>T(t.queryByRole(`button`,{name:`Heart, 1, yours`})).toBeNull()),n=await U(e,`Draw me a "group" icon, a few ways.`),await E.click(n.getByRole(`menuitem`,{name:`Reply`})),await W(e),await T(t.getByText(`Replying to You`)).toBeInTheDocument()}},K={render:()=>(0,w.jsx)(x,{}),play:async({canvasElement:e})=>{let t=O(e),n=await U(e,`Which feel should it have?`);await T(n.queryByRole(`menuitem`,{name:`Delete`})).toBeNull(),await E.click(n.getByRole(`button`,{name:`Back`})),await W(e),n=await U(e,`Draw me a "group" icon, a few ways.`),await E.click(n.getByRole(`menuitem`,{name:`Delete`})),await T(n.getByText(`Delete this message?`)).toBeInTheDocument(),await T(t.getByText(`Draw me a "group" icon, a few ways.`)).toBeInTheDocument(),await E.click(n.getByRole(`menuitem`,{name:`Delete`})),await D(()=>T(t.queryByText(`Draw me a "group" icon, a few ways.`)).toBeNull())}},q={render:()=>(0,w.jsx)(x,{features:{tools:`under`}}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getAllByRole(`button`,{name:`Delete`})).toHaveLength(1),await E.click(t.getByRole(`button`,{name:`Delete`})),await T(t.getByText(`Draw me a "group" icon, a few ways.`)).toBeInTheDocument(),await E.click(t.getByRole(`button`,{name:`Press again to delete`})),await D(()=>T(t.queryByText(`Draw me a "group" icon, a few ways.`)).toBeNull()),await T(O(e.ownerDocument.body).queryByTestId(`held-message`)).toBeNull()}},J={render:()=>(0,w.jsx)(()=>{let[e,t]=(0,C.useState)(!0);return(0,w.jsx)(x,{features:_,busy:!0,onStop:()=>{},workLine:e?(0,w.jsx)(h,{words:p(`Bash`),onRefuse:()=>t(!1),onAllow:()=>t(!1)}):(0,w.jsx)(h,{words:`Running tests`})})},{}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getByText(`Run a command?`)).toBeInTheDocument(),await E.click(t.getByRole(`button`,{name:`Allow`})),await T(t.getByText(`Running tests`)).toBeInTheDocument()}},Y={render:()=>(0,w.jsx)(c,{style:{flexDirection:`row`,gap:16,flexWrap:`wrap`},children:[`stack`,`list`,`menu`].map(e=>(0,w.jsxs)(c,{style:{gap:4},children:[(0,w.jsxs)(`span`,{style:{font:`600 12px system-ui`,color:`gray`},children:[`addLook: `,e]}),(0,w.jsx)(x,{start:I.slice(0,1),features:{addLook:e}})]},e))})},Pe=Array.from({length:14},(e,t)=>`Line ${t+1} of a long post that folds.`).join(`

`),Fe=[{id:`n1`,author:k,ts:F,text:`Asking @agent and @you to look at this.`},{id:`n2`,author:A,ts:F+3e4,text:`Here is the link I meant.`},{id:`n3`,author:A,ts:F+6e4,text:Pe}],X={render:()=>(0,w.jsx)(()=>{let[e,t]=(0,C.useState)(0);return(0,w.jsxs)(c,{style:{gap:6},children:[(0,w.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:600},children:(0,w.jsx)(v,{me:k,features:_,messages:Fe,onSend:()=>t(e=>e+1),onReact:()=>{},renderText:e=>S(e),below:e=>e.id===`n2`?(0,w.jsxs)(c,{className:`mt-1.5 rounded-md border border-overlay/[0.10] bg-inset p-2`,children:[(0,w.jsx)(i,{variant:`caption`,weight:`semibold`,children:`A link's card`}),(0,w.jsx)(i,{variant:`micro`,tone:`muted`,children:`The app's own block, under the words`})]}):null,foldLines:5,composerSize:`lg`,fieldClassName:`bg-background`,sendable:!0,onAttach:()=>{}})}),(0,w.jsxs)(`span`,{style:{font:`12px system-ui`,color:`gray`},children:[`Sent: `,e]})]})},{}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getByText(`@you`)).toBeInTheDocument(),await T(t.getByText(`A link's card`)).toBeInTheDocument(),await E.click(await t.findByRole(`button`,{name:`Show more`})),await T(t.getByRole(`button`,{name:`Show less`})).toBeInTheDocument();let n=t.getByRole(`button`,{name:`Send`});await T(n).toBeEnabled(),await E.click(n),await T(t.getByText(`Sent: 1`)).toBeInTheDocument();let r=n.getBoundingClientRect();await T(Math.round(r.height)).toBe(44),await T(Math.round(r.width)).toBe(44)}},Z={id:`friend`,name:`A friend`},Ie=[{id:`r1`,author:Z,ts:F,text:`This one nobody has any more.`,lost:!0},{id:`r2`,author:Z,ts:F+2e4,text:`Still answering it, though.`,re:[`r1`]},{id:`r3`,author:k,ts:F+4e4,text:`Mine: for me, or for everyone.`},{id:`r4`,author:{id:`my-agent`,name:`My agent`,agent:!0,onBehalfOf:`me`},ts:F+6e4,text:`My agent's: it counts as mine.`}],Q={render:()=>(0,w.jsx)(()=>{let[e,t]=(0,C.useState)(Ie);return(0,w.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:560},children:(0,w.jsx)(v,{me:k,features:_,messages:e,onSend:()=>{},onReact:()=>{},onDeleteForMe:e=>t(t=>t.filter(t=>t.id!==e)),onDeleteForEveryone:e=>t(t=>t.map(t=>t.id===e?{...t,text:``,redacted:!0}:t))})})},{}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getAllByText(`Message lost`).length).toBeGreaterThanOrEqual(2);let n=e=>e.getAllByRole(`menuitem`).map(e=>e.getAttribute(`aria-label`)),r=await U(e,`Still answering it, though.`);await E.click(r.getByRole(`menuitem`,{name:`Delete`})),await T(n(r)).toEqual([`For me`,`Keep`]),await E.click(r.getByRole(`menuitem`,{name:`Keep`})),await E.click(r.getByRole(`button`,{name:`Back`})),await W(e),r=await U(e,`My agent's: it counts as mine.`),await E.click(r.getByRole(`menuitem`,{name:`Delete`})),await T(n(r)).toEqual([`For me`,`For everyone`,`Keep`]),await E.keyboard(`{Escape}`),await E.keyboard(`{Escape}`),await W(e),r=await U(e,`Mine: for me, or for everyone.`),await E.click(r.getByRole(`menuitem`,{name:`Delete`})),await E.click(r.getByRole(`menuitem`,{name:`For everyone`})),await D(()=>T(t.queryByText(`Mine: for me, or for everyone.`)).toBeNull()),await T(t.getByText(`Message removed`)).toBeInTheDocument(),r=await U(e,`Message removed`),await T(n(r)).toEqual([`Reply`])}},Le=[{id:`w1`,author:Z,ts:F,text:`A person: their mark and name over the run, in their own colour.`},{id:`w2`,author:Z,ts:F+1e4,text:`The second of the run has no name line, and runs the full width.`},{id:`w3`,author:A,ts:F+3e4,text:`An agent: its mark, and its name in the primary.`},{id:`w4`,author:k,ts:F+5e4,text:`Mine: on the right, no name line.`}],$={render:()=>(0,w.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:560},children:(0,w.jsx)(v,{me:k,features:{..._,avatars:`line`,textScale:1.1},messages:Le,onSend:()=>{},onReact:()=>{},onAuthorPress:()=>{}})}),play:async({canvasElement:e})=>{let t=O(e);await T(t.getByRole(`button`,{name:`Open A friend's profile`})).toBeInTheDocument(),await T(t.getByRole(`button`,{name:`Open Opus 5.5's profile`})).toBeInTheDocument(),await T(t.queryByRole(`button`,{name:`Open You's profile`})).toBeNull(),await T(t.getAllByText(`A friend`)).toHaveLength(1);let n=t.getByText(`A person: their mark and name over the run, in their own colour.`);await T(getComputedStyle(n).fontSize).toBe(`15.4px`)}},Re=[`Playground`,`Starters`,`Room`,`Busy`,`AConversation`,`HeldTools`,`DeleteMine`,`ToolsUnder`,`AgentAtWork`,`AddLooks`,`RoomLook`,`DeleteKinds`,`NameLine`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: args => <Live {...args} />
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <Live start={[]} emptyText="Ask about the component on screen." starters={['What could be simpler here?', 'Draw me an icon for this']} />
}`,...z.parameters?.docs?.source},description:{story:`Before anything is said: things to say first, on my side.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <Live features={CHAT_ROOM} />
}`,...B.parameters?.docs?.source},description:{story:`A room: times, days, roomier.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <Live features={CHAT_SIDEBAR} busy onStop={() => {}} typing={['Opus 5.5']} />
}`,...V.parameters?.docs?.source},description:{story:`An answer is coming: Send is Stop until something is typed; someone is writing.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <Live />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('radio', {
      name: /^Soft/
    }));
    await waitFor(() => expect(canvas.getByRole('radio', {
      name: /^Soft/
    })).toBeChecked());
    await userEvent.click(canvas.getByRole('button', {
      name: 'Use'
    }));
    await expect(canvas.getByText('Submitted to the group icon proposal')).toBeInTheDocument();
    fireEvent.contextMenu(canvas.getByLabelText('group · three'), {
      clientX: 200,
      clientY: 300
    });
    await userEvent.click(await page.findByRole('menuitem', {
      name: 'Reply'
    }));
    await waitFor(() => expect(canvas.getByRole('button', {
      name: 'Take out group · three'
    })).toBeInTheDocument());
    await userEvent.type(canvas.getByPlaceholderText('Message'), 'Rounder, like this one.');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Send'
    }));
    await waitFor(() => expect(canvas.getByText('Rounder, like this one.')).toBeInTheDocument());
    await expect(canvas.queryByRole('button', {
      name: 'Take out group · three'
    })).toBeNull();
  }
}`,...H.parameters?.docs?.source},description:{story:`Choose an option, react, Use, Reply on a made thing, send: the reference rides on the message.`,...H.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <Live features={CHAT_ROOM} start={START.slice(0, 2)} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // nothing under a message
    for (const name of ['Reply', 'Copy', 'Delete']) await expect(canvas.queryAllByRole('button', {
      name
    })).toHaveLength(0);
    let page = await hold(canvasElement, 'Draw me a "group" icon, a few ways.');
    await expect(within(page.getByTestId('held-who')).getByText('You')).toBeInTheDocument();
    await userEvent.click(page.getByRole('button', {
      name: 'Heart'
    }));
    await letGo(canvasElement);
    const chip = await canvas.findByRole('button', {
      name: 'Heart, 1, yours'
    });
    await userEvent.click(chip);
    await waitFor(() => expect(canvas.queryByRole('button', {
      name: 'Heart, 1, yours'
    })).toBeNull());
    page = await hold(canvasElement, 'Draw me a "group" icon, a few ways.');
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Reply'
    }));
    await letGo(canvasElement);
    await expect(canvas.getByText('Replying to You')).toBeInTheDocument();
  }
}`,...G.parameters?.docs?.source},description:{story:`A message at rest has nothing under it. A click (a hold on a touch screen) opens it: an emoji given rests on its
bottom right edge, and a press there takes it back; Reply puts it over the field.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <Live />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    let page = await hold(canvasElement, 'Which feel should it have?');
    await expect(page.queryByRole('menuitem', {
      name: 'Delete'
    })).toBeNull(); // not mine
    await userEvent.click(page.getByRole('button', {
      name: 'Back'
    }));
    await letGo(canvasElement);
    page = await hold(canvasElement, 'Draw me a "group" icon, a few ways.');
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await expect(page.getByText('Delete this message?')).toBeInTheDocument();
    await expect(canvas.getByText('Draw me a "group" icon, a few ways.')).toBeInTheDocument();
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await waitFor(() => expect(canvas.queryByText('Draw me a "group" icon, a few ways.')).toBeNull());
  }
}`,...K.parameters?.docs?.source},description:{story:"Delete, one kind (`onDelete`), on my own message only: the list asks once, then it is gone.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <Live features={{
    tools: 'under'
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('button', {
      name: 'Delete'
    })).toHaveLength(1);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Delete'
    }));
    await expect(canvas.getByText('Draw me a "group" icon, a few ways.')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Press again to delete'
    }));
    await waitFor(() => expect(canvas.queryByText('Draw me a "group" icon, a few ways.')).toBeNull());
    await expect(within(canvasElement.ownerDocument.body).queryByTestId('held-message')).toBeNull();
  }
}`,...q.parameters?.docs?.source},description:{story:"The older way (`features.tools: 'under'`): the reactions given, one emoji button, Reply, Copy and Delete under\nevery message. Delete under my own message only: the first press asks, the second deletes.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => {
    const Room = () => {
      const [asks, setAsks] = useState(true);
      return <Live features={CHAT_ROOM} busy onStop={() => {}} workLine={asks ? <WorkLine words={askWords('Bash')} onRefuse={() => setAsks(false)} onAllow={() => setAsks(false)} /> : <WorkLine words="Running tests" />} />;
    };
    return <Room />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Run a command?')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Allow'
    }));
    await expect(canvas.getByText('Running tests')).toBeInTheDocument();
  }
}`,...J.parameters?.docs?.source},description:{story:"What an agent is doing rests on the field's top edge (`workLine`): a few words while it works, and when it asks\nbefore it goes on, the question with Refuse and Allow.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap'
  }}>
      {(['stack', 'list', 'menu'] as const).map(addLook => <View key={addLook} style={{
      gap: 4
    }}>
          <span style={{
        font: '600 12px system-ui',
        color: 'gray'
      }}>addLook: {addLook}</span>
          <Live start={START.slice(0, 1)} features={{
        addLook
      }} />
        </View>)}
    </View>
}`,...Y.parameters?.docs?.source},description:{story:"The three add buttons (`features.addLook`): the Dock stack, the small list, the familiar menu. Ask which.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => {
    const Room = () => {
      const [sent, setSent] = useState(0);
      return <View style={{
        gap: 6
      }}>
          <View className="overflow-hidden rounded-card border border-overlay/[0.08] bg-background" style={{
          width: 420,
          height: 600
        }}>
            <Chat me={ME} features={CHAT_ROOM} messages={ROOM_LOOK} onSend={() => setSent(n => n + 1)} onReact={() => {}} renderText={t => names(t)} below={m => m.id === 'n2' ? <View className="mt-1.5 rounded-md border border-overlay/[0.10] bg-inset p-2">
                    <Text variant="caption" weight="semibold">
                      A link's card
                    </Text>
                    <Text variant="micro" tone="muted">
                      The app's own block, under the words
                    </Text>
                  </View> : null} foldLines={5} composerSize="lg" fieldClassName="bg-background" sendable onAttach={() => {}} />
          </View>
          <span style={{
          font: '12px system-ui',
          color: 'gray'
        }}>Sent: {sent}</span>
        </View>;
    };
    return <Room />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('@you')).toBeInTheDocument();
    await expect(canvas.getByText("A link's card")).toBeInTheDocument();
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Show more'
    }));
    await expect(canvas.getByRole('button', {
      name: 'Show less'
    })).toBeInTheDocument();
    const send = canvas.getByRole('button', {
      name: 'Send'
    });
    await expect(send).toBeEnabled();
    await userEvent.click(send);
    await expect(canvas.getByText('Sent: 1')).toBeInTheDocument();
    const box = send.getBoundingClientRect();
    await expect(Math.round(box.height)).toBe(44);
    await expect(Math.round(box.width)).toBe(44);
  }
}`,...X.parameters?.docs?.source},description:{story:"A room's look, all from Pearkit: names drawn by the app (`renderText`), a block under the words (`below`), a long\npost folded (`foldLines`), and the field, microphone and Send one height (`composerSize=\"lg\"`, 44, under the dock's\n48) with a darker field (`fieldClassName`). With files waiting (`sendable`), Send is ready with no words.",...X.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => {
    const Room = () => {
      const [messages, setMessages] = useState<ChatMessage[]>(ROOM);
      return <View className="overflow-hidden rounded-card border border-overlay/[0.08] bg-background" style={{
        width: 420,
        height: 560
      }}>
          <Chat me={ME} features={CHAT_ROOM} messages={messages} onSend={() => {}} onReact={() => {}} onDeleteForMe={id => setMessages(all => all.filter(m => m.id !== id))} onDeleteForEveryone={id => setMessages(all => all.map(m => m.id === id ? {
          ...m,
          text: '',
          redacted: true
        } : m))} />
        </View>;
    };
    return <Room />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText('Message lost').length).toBeGreaterThanOrEqual(2); // in place, and in the quote
    const kinds = (page: ReturnType<typeof within>) => page.getAllByRole('menuitem').map((el: HTMLElement) => el.getAttribute('aria-label'));
    // the friend's reply: for me only
    let page = await hold(canvasElement, 'Still answering it, though.');
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await expect(kinds(page)).toEqual(['For me', 'Keep']);
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Keep'
    }));
    await userEvent.click(page.getByRole('button', {
      name: 'Back'
    }));
    await letGo(canvasElement);
    // my agent's counts as mine: both kinds
    page = await hold(canvasElement, "My agent's: it counts as mine.");
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await expect(kinds(page)).toEqual(['For me', 'For everyone', 'Keep']);
    await userEvent.keyboard('{Escape}');
    await userEvent.keyboard('{Escape}');
    await letGo(canvasElement);
    // mine, for everyone
    page = await hold(canvasElement, 'Mine: for me, or for everyone.');
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await userEvent.click(page.getByRole('menuitem', {
      name: 'For everyone'
    }));
    await waitFor(() => expect(canvas.queryByText('Mine: for me, or for everyone.')).toBeNull());
    await expect(canvas.getByText('Message removed')).toBeInTheDocument();
    // a lost message keeps its place and nothing to delete
    page = await hold(canvasElement, 'Message removed');
    await expect(kinds(page)).toEqual(['Reply']);
  }
}`,...Q.parameters?.docs?.source},description:{story:`Two kinds of delete (the owner, 2026-12-16): for me (anyone, any message, this device only) and for everyone (its
author, the person an agent works for, the room's owner). A message every person deleted is lost: its place and
its replies stay, its words do not.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => <View className="overflow-hidden rounded-card border border-overlay/[0.08] bg-background" style={{
    width: 420,
    height: 560
  }}>
      <Chat me={ME} features={{
      ...CHAT_ROOM,
      avatars: 'line',
      textScale: 1.1
    }} messages={NAME_LINE} onSend={() => {}} onReact={() => {}} onAuthorPress={() => {}} />
    </View>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: "Open A friend's profile"
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: "Open Opus 5.5's profile"
    })).toBeInTheDocument();
    await expect(canvas.queryByRole('button', {
      name: "Open You's profile"
    })).toBeNull();
    await expect(canvas.getAllByText('A friend')).toHaveLength(1); // once for the run of two
    const words = canvas.getByText('A person: their mark and name over the run, in their own colour.');
    await expect(getComputedStyle(words).fontSize).toBe('15.4px');
  }
}`,...$.parameters?.docs?.source},description:{story:`Name line (the owner, 2026-12-16, "More words on the screen"): no avatar column; the first message of a run has a
small line with the author's mark (18) and name in their colour; the bubbles reach the whole width; the words are
10% bigger (\`textScale: 1.1\`). A message's tools are the same set as in every other look.`,...$.parameters?.docs?.description}}}})))()}ze();export{H as AConversation,Y as AddLooks,J as AgentAtWork,V as Busy,Q as DeleteKinds,K as DeleteMine,G as HeldTools,$ as NameLine,R as Playground,B as Room,X as RoomLook,z as Starters,q as ToolsUnder,Re as __namedExportsOrder,Ne as default};