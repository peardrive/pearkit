import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-BSGUfKTk.js";import{E as a,P as o,T as s,ct as c,k as l,w as u}from"./iframe-CuJbYd_b.js";import{a as ee,o as te}from"./EmojiPicker-MbWCbQ31.js";import{i as ne,n as re}from"./ContextMenu-H16LPmyB.js";import{a as ie,l as ae}from"./AddShared-B89Ada9x.js";import{i as oe,n as se,r as ce,t as d}from"./AddMenu-BnCiBPIq.js";import{i as le,r as ue}from"./recorder-ChB_0PXi.js";import{c as de,i as f,u as p}from"./reactionsLogic-CZGuhBlb.js";import{n as fe,t as pe}from"./MessageList-DDjjnzJ3.js";import{n as m,t as me}from"./Composer-C-CMbqZd.js";import{i as h,n as he,o as g,r as ge}from"./refsLogic-DLiyXTDs.js";import{r as _e}from"./madeLogic-B01Xwj_G.js";function ve(e,t,n=_){let r=!1;return{async start(n){return r=!await t().catch(()=>!1),!r&&e.start(n)},stop:()=>e.stop(),...e.mics?{mics:()=>e.mics()}:null,...e.probe?{probe:async()=>(r=!await t().catch(()=>!1),r?n:e.probe())}:null,get type(){return e.type},get active(){return e.active},get stream(){return e.stream},get error(){return r?n:e.error}}}var _;function ye(){return(ye=e((()=>{_=`The microphone is off for this app: turn it on in System Settings → Privacy & Security → Microphone.`})))()}function be(e={},t=v){return{...t,...e}}function xe(e){let t=e.filter(Boolean);return t.length?t.length===1?`${t[0]} is writing…`:`${t.slice(0,-1).join(`, `)} and ${t[t.length-1]} are writing…`:``}var v,y;function Se(){return(Se=e((()=>{v={look:`bubbles`,compact:!0,avatars:`column`,textScale:1,times:!1,days:!1,reactions:!0,replies:!0,copy:!0,delete:!0,attach:!0,addLook:`stack`,typing:!0,options:!0,starters:!0},y={look:`bubbles`,compact:!1,avatars:`column`,textScale:1,times:!0,days:!0,reactions:!0,replies:!0,copy:!0,delete:!0,attach:!0,addLook:`stack`,typing:!0,options:!0,starters:!1}})))()}function Ce({look:e,onAttach:t}){let n=ae({files:()=>t(`files`),media:()=>t(`media`)});return e===`menu`?(0,S.jsx)(d,{size:`sm`,accessibilityLabel:`Add to the message`,items:n}):(0,S.jsx)(ce,{size:`sm`,accessibilityLabel:`Add to the message`,items:n,layout:e===`list`?`list`:`auto`})}function b({messages:e,me:t,features:n,onSend:r,onReact:a,onChoose:l,onAttach:u,onOpenAttachment:ee,typing:re=[],placeholder:ie=`Message`,emptyText:ae,starters:oe=[],busy:se,onStop:ce,refs:d=[],onAddRef:le,onRemoveRef:f,onOpenRef:p,transcribe:fe,askMicrophone:m,onListening:h,listeningHint:he,onReactMade:g,onUseMade:_,useLabel:ye,madeMenu:v,onApprove:y,canApprove:Se,onDelete:b,canDelete:C,renderText:w,below:we,foldLines:T,composerSize:E,fieldClassName:D,sendable:O,onDeleteForMe:k,onDeleteForEveryone:A,roomOwnerId:j,onAuthorPress:M,header:N,className:P,style:F}){let I=(0,x.useMemo)(()=>be(n),[n]),[L,R]=(0,x.useState)(``),[z,B]=(0,x.useState)(null),[Te,V]=(0,x.useState)([]),H=(0,x.useMemo)(()=>new Map(e.map(e=>[e.id,e])),[e]),U=z?H.get(z):void 0,W=(0,x.useMemo)(()=>m?ve(ue(),m):void 0,[m]),G=(0,x.useCallback)(e=>{let t=e.trim();(t||O)&&(r(t,{replyTo:z??void 0,refs:[...d]}),R(``),B(null))},[r,z,d,O]),K=(e,t)=>{V(e=>te(e,de(t),8)),a?.(e,t)},q=(e,t,n)=>{V(e=>te(e,de(n),8)),g?.(e.id,t,n)},J=le&&I.replies?(e,t)=>le(_e(t)):void 0,Y=(e,t)=>v?v(e,t):ne({where:`chat`,onRefer:J?()=>J(t,e):void 0,onUse:_?()=>_(e,t.id):void 0,useLabel:ye,onCopy:I.copy?()=>void globalThis.navigator?.clipboard?.writeText(e.label).catch(()=>{}):void 0}),Ee=e.length?void 0:(0,S.jsxs)(c,{className:`gap-3 px-3 pb-2`,children:[ae?(0,S.jsx)(i,{variant:`caption`,tone:`muted`,className:`text-center`,children:ae}):null,I.starters&&oe.length?(0,S.jsx)(c,{className:s(`gap-1.5`,I.look===`bubbles`?`items-end`:`items-start`),children:oe.map(e=>(0,S.jsx)(o,{onPress:()=>G(e),accessibilityRole:`button`,className:`border border-dashed border-primary/45 px-3 py-1.5 hover:bg-primary/[0.08] active:bg-primary/[0.14]`,style:{borderRadius:16,borderBottomRightRadius:I.look===`bubbles`?5:16},children:(0,S.jsx)(i,{variant:`label`,tone:`primary-text`,style:{fontSize:I.compact?13:14.5},children:e})},e))}):null]});return(0,S.jsxs)(c,{className:s(`flex-1 bg-background`,P),style:F,children:[(0,S.jsx)(pe,{className:`flex-1`,messages:e,currentUserId:t.id,look:I.look,avatars:I.avatars,textScale:I.textScale,compact:I.compact,showDays:I.days,showTimes:I.times,actions:`under`,recentReactions:Te,onReact:I.reactions&&a?K:void 0,onReply:I.replies?B:void 0,onOpenAttachment:ee,onOpenRef:p,onChoose:I.options?l:void 0,madeMenu:Y,onReactMade:I.reactions&&g?q:void 0,onReplyMade:J,heldMade:e=>ge(d,_e(e).subject),onApprove:y,canApprove:Se,onDelete:I.delete?b:void 0,canDelete:C?e=>C(e):void 0,renderText:w,below:we,foldLines:T,onDeleteForMe:I.delete?k:void 0,onDeleteForEveryone:I.delete?A:void 0,roomOwnerId:j,onAuthorPress:M,emptyState:Ee,header:N,footer:I.typing&&re.length?(0,S.jsx)(i,{variant:`micro`,tone:`muted`,className:`px-3 pt-1.5`,accessibilityLiveRegion:`polite`,children:xe(re)}):null}),(0,S.jsx)(me,{value:L,onChangeText:R,onSend:()=>G(L),placeholder:ie,compact:I.compact,size:E,fieldClassName:D,sendable:O,replyTo:U?{name:U.author.name,text:U.text}:null,onCancelReply:()=>B(null),refs:d,onRemoveRef:f,onOpenRef:p,busy:se,onStop:ce,listeningHint:he,add:I.attach&&u?(0,S.jsx)(Ce,{look:I.addLook,onAttach:u}):void 0,voice:fe?{transcribe:fe,recorder:W,onStart:()=>h?.(!0),onStop:e=>h?.(!1,e)}:void 0})]})}var x,S;function C(){return(C=e((()=>{x=t(n()),l(),a(),r(),re(),oe(),se(),ie(),ee(),ye(),le(),f(),fe(),m(),Se(),h(),S=u(),b.__docgenInfo={description:"The whole chat, for any app, built from Pearkit's pieces: the messages (`MessageList`), each with the reactions\ngiven, one emoji button, Reply and Copy under it; an agent's options as buttons and what it made as pictures\n(`MadeTile`); and the `Composer`, with the references waiting above the field, the add button inside it, the\nmicrophone and Send. It keeps only what is being written and what is being answered; the messages, the references\nand the network are the app's.",methods:[],displayName:`Chat`,props:{messages:{required:!0,tsType:{name:`Array`,elements:[{name:`ChatMessage`}],raw:`ChatMessage[]`},description:``},me:{required:!0,tsType:{name:`ChatAuthor`},description:`Who is writing here.`},features:{required:!1,tsType:{name:`Partial`,elements:[{name:`ChatFeatures`}],raw:`Partial<ChatFeatures>`},description:"What it shows and allows: a preset (`CHAT_SIDEBAR`, `CHAT_ROOM`) or some switched (`chatFeatures({...})`)."},onSend:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(text: string, sent: ChatSent) => void`,signature:{arguments:[{type:{name:`string`},name:`text`},{type:{name:`ChatSent`},name:`sent`}],return:{name:`void`}}},description:"A message to send. Pearkit sends nothing: the app does, and passes it back in `messages`."},onReact:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, c: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`string`},name:`c`}],return:{name:`void`}}},description:`Give an emoji to a message, or take mine back (the heart is '+').`},onChoose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, optionId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`string`},name:`optionId`}],return:{name:`void`}}},description:`An agent's option was chosen.`},onAttach:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(kind: 'files' | 'media') => void`,signature:{arguments:[{type:{name:`union`,raw:`'files' | 'media'`,elements:[{name:`literal`,value:`'files'`},{name:`literal`,value:`'media'`}]},name:`kind`}],return:{name:`void`}}},description:`The add button inside the field: files, or photos and video.`},onOpenAttachment:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(attachment: ChatAttachment, message: ChatMessage) => void`,signature:{arguments:[{type:{name:`ChatAttachment`},name:`attachment`},{type:{name:`ChatMessage`},name:`message`}],return:{name:`void`}}},description:``},typing:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Names of the others writing now.`,defaultValue:{value:`[]`,computed:!1}},placeholder:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Message'`,computed:!1}},emptyText:{required:!1,tsType:{name:`string`},description:`Said while there are no messages.`},starters:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Things to say first, while there are no messages: a press sends one.`,defaultValue:{value:`[]`,computed:!1}},busy:{required:!1,tsType:{name:`boolean`},description:`An answer is coming: with the field empty, Send turns into Stop.`},onStop:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},refs:{required:!1,tsType:{name:`Array`,elements:[{name:`ChatRef`}],raw:`ChatRef[]`},description:`The things the next message is about: chips above the field. The app keeps them.`,defaultValue:{value:`[]`,computed:!1}},onAddRef:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(ref: ChatRef) => void`,signature:{arguments:[{type:{name:`ChatRef`},name:`ref`}],return:{name:`void`}}},description:`A thing to add to them: Reply on a made thing (and the app's own Send to chat, drags, clicks while listening).`},onRemoveRef:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(ref: ChatRef) => void`,signature:{arguments:[{type:{name:`ChatRef`},name:`ref`}],return:{name:`void`}}},description:``},onOpenRef:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(ref: ChatRef) => void`,signature:{arguments:[{type:{name:`ChatRef`},name:`ref`}],return:{name:`void`}}},description:`A double click on a reference: the app goes to the thing and lights it up.`},transcribe:{required:!1,tsType:{name:`Transcribe`},description:`Talking instead of typing: the microphone writes into the field. The app turns the audio into words.`},askMicrophone:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => Promise<boolean>`,signature:{arguments:[],return:{name:`Promise`,elements:[{name:`boolean`}],raw:`Promise<boolean>`}}},description:"Ask the system for the microphone first (Electron on a Mac: `askForMediaAccess`)."},onListening:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(on: boolean, why?: VoiceStopReason) => void`,signature:{arguments:[{type:{name:`boolean`},name:`on`},{type:{name:`VoiceStopReason`},name:`why`}],return:{name:`void`}}},description:`The microphone is listening (true) or not: the app can gather what is pressed meanwhile as references.`},listeningHint:{required:!1,tsType:{name:`string`},description:`Said above the field while listening.`},onReactMade:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, made: ChatMade, c: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`ChatMade`},name:`made`},{type:{name:`string`},name:`c`}],return:{name:`void`}}},description:`An emoji given to a made thing, or taken back.`},onUseMade:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(made: ChatMade, messageId: string) => void`,signature:{arguments:[{type:{name:`ChatMade`},name:`made`},{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:`Use this on a made thing: only an app with a place for it (Studio's proposal, Pearcast's timeline).`},useLabel:{required:!1,tsType:{name:`string`},description:`The app's word for Use ("Save as new version").`},onApprove:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, choice: ApprovalChoice | null) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`union`,raw:`ApprovalChoice | null`,elements:[{name:`union`,raw:`'use' | 'not_yet'`,elements:[{name:`literal`,value:`'use'`},{name:`literal`,value:`'not_yet'`}]},{name:`null`}]},name:`choice`}],return:{name:`void`}}},description:"The agent's approval was answered (`use`, `not_yet`), or opened again (null)."},canApprove:{required:!1,tsType:{name:`boolean`},description:`Whether this person may Use (write access to the thing). Default true.`},onDelete:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:"Delete a message (Delete under it, asked once). The app removes it or marks it `redacted`."},canDelete:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(message: ChatMessage) => boolean`,signature:{arguments:[{type:{name:`ChatMessage`},name:`message`}],return:{name:`boolean`}}},description:"Who may delete a message. Default: its author (`me`) only. A room's owner passes a rule that includes them."},renderText:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(text: string, message: ChatMessage) => React.ReactNode | null`,signature:{arguments:[{type:{name:`string`},name:`text`},{type:{name:`ChatMessage`},name:`message`}],return:{name:`union`,raw:`React.ReactNode | null`,elements:[{name:`ReactReactNode`,raw:`React.ReactNode`},{name:`null`}]}}},description:"Draw a run of plain words yourself: names in a message (`MarkdownText` `renderText`)."},below:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(message: ChatMessage) => React.ReactNode`,signature:{arguments:[{type:{name:`ChatMessage`},name:`message`}],return:{name:`ReactReactNode`,raw:`React.ReactNode`}}},description:`Blocks under a message's words, inside its bubble (a link's card, an alarm): the app's own.`},foldLines:{required:!1,tsType:{name:`number`},description:`Fold a long message after this many lines, with "Show more".`},composerSize:{required:!1,tsType:{name:`union`,raw:`keyof typeof COMPOSER_HEIGHTS`,elements:[{name:`literal`,value:`sm`},{name:`literal`,value:`md`},{name:`literal`,value:`lg`}]},description:"The message field's one height (`COMPOSER_HEIGHTS`): the field, the microphone and Send all this tall."},fieldClassName:{required:!1,tsType:{name:`string`},description:`Classes for the message field itself (a darker field).`},sendable:{required:!1,tsType:{name:`boolean`},description:`Picked files wait to be sent (the app keeps them): Send is ready with no words, and sends ''.`},onDeleteForMe:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:"Delete for me: the message goes from this device only (anyone, any message). With `onDeleteForEveryone`, the\ntrash can offers both. When every person has deleted a message, the app marks it `lost`."},onDeleteForEveryone:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:"Delete for everyone: offered to its author, the person an agent works for, and `roomOwnerId`."},roomOwnerId:{required:!1,tsType:{name:`string`},description:`The room's owner: may delete any message for everyone.`},onAuthorPress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(author: ChatAuthor) => void`,signature:{arguments:[{type:{name:`ChatAuthor`},name:`author`}],return:{name:`void`}}},description:`An author's mark or name was pressed: open their profile.`},madeMenu:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(made: ChatMade, message: ChatMessage) => MenuItem[]`,signature:{arguments:[{type:{name:`ChatMade`},name:`made`},{type:{name:`ChatMessage`},name:`message`}],return:{name:`Array`,elements:[{name:`MenuItem`}],raw:`MenuItem[]`}}},description:`A made thing's right-click, when the app wants other items than Reply, Use this and Copy.`},header:{required:!1,tsType:{name:`ReactNode`},description:`Shown above the messages (a load-older line, a notice).`},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function w(e){let{start:t=z,...n}=e,[r,i]=(0,T.useState)(t),[a,o]=(0,T.useState)([]),[s,l]=(0,T.useState)(``),u=(e,t)=>i(n=>n.map(n=>n.id===e?t(n):n));return(0,E.jsxs)(c,{style:{gap:6},children:[(0,E.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:640},children:(0,E.jsx)(b,{me:M,messages:r,refs:a,onAddRef:e=>o(t=>he(t,e)),onRemoveRef:e=>o(t=>g(t,e.subject)),onOpenRef:e=>l(`Shown in place: ${e.label}`),onSend:(e,t)=>{i(n=>[...n,{id:String(n.length+1),author:M,ts:Date.now(),text:e,refs:t.refs,re:t.replyTo?[t.replyTo]:void 0}]),o([])},onReact:(e,t)=>u(e,e=>({...e,reactions:B(p(Te(e.reactions),t))})),onReactMade:(e,t,n)=>u(e,e=>({...e,made:e.made?.map(e=>e.id===t.id?{...e,reactions:p(e.reactions,n)}:e)})),onChoose:(e,t)=>u(e,e=>({...e,chosen:t})),onUseMade:(e,t)=>{u(t,t=>({...t,made:t.made?.map(t=>({...t,used:t.id===e.id}))})),l(`Submitted: ${e.label}`)},onApprove:(e,t)=>u(e,e=>({...e,approval:e.approval&&{...e.approval,answer:t}})),onAttach:e=>l(`Add: ${e}`),onDelete:e=>i(t=>t.filter(t=>t.id!==e)),...n})}),(0,E.jsx)(c,{style:{minHeight:18},children:s?(0,E.jsx)(`span`,{style:{font:`12px system-ui`,color:`gray`},children:s}):null})]})}function we(e){let t=e.split(/(@\w+)/g);return t.length===1?null:t.map((e,t)=>e.startsWith(`@`)?(0,E.jsx)(i,{weight:`bold`,tone:e===`@you`?`gold`:`primary-text`,children:e},t):e)}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,Te,V,H,U,W,G,K,q,J,Y,Ee,X,Z,De,Q,Oe,$,ke;function Ae(){return(Ae=e((()=>{T=t(n()),l(),f(),r(),C(),h(),E=u(),{expect:D,fireEvent:O,userEvent:k,waitFor:A,within:j}=__STORYBOOK_MODULE_TEST__,M={id:`me`,name:`You`},N={id:`opus`,name:`Opus 5.5`,agent:!0},P=e=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="#ECEAF3">${e.map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="${n}"/>`).join(``)}</svg>`)}`,F=P([[7,14,4.2],[15,9,3.6],[16.5,16.5,3],[10,6.5,2.4]]),I=P([[12,8,3.4],[6.5,16,3.4],[17.5,16,3.4]]),L={subject:`pearkit:icon/group`,kind:`icon`,label:`group`,detail:`Icon`,preview:F},R=Date.now()-6e5,z=[{id:`1`,author:M,ts:R,text:`Draw me a "group" icon, a few ways.`,refs:[L]},{id:`2`,author:N,ts:R+3e4,text:`Which feel should it have?`,options:[{id:`soft`,label:`Soft`,detail:`Round, settled, friendly`},{id:`crisp`,label:`Crisp`,detail:`Even circles in a row`}]},{id:`3`,author:N,ts:R+9e4,text:`Two tries:`,made:[{id:`marbles`,kind:`icon`,label:`group · marbles`,preview:F,reactions:[{c:`+`,n:1}]},{id:`three`,kind:`icon`,label:`group · three`,preview:I}]},{id:`4`,author:N,ts:R+12e4,text:``,approval:{question:`Submit to the group icon proposal?`,preview:F,words:{done:`Submitted to the group icon proposal`}}}],B=e=>e.map(e=>({emoji:e.c,count:e.n,mine:e.me})),Te=(e=[])=>e.map(e=>({c:e.emoji,n:e.count,me:e.mine})),V={title:`Chat/Chat`,tags:[`use/conversation/chat`,`project/studio`,`project/rkeychat`],component:b,parameters:{docs:{description:{component:"**The whole chat**, for an app that wants it without placing the pieces: the messages, each with the reactions given, one emoji button, Reply, Copy and Delete (mine only, asked once) under it (nothing else); an agent's options as buttons; what it made as pictures (`MadeTile`, Use only on the right-click and only with `onUseMade`); its approval ask as a one-line card; and the `Composer` with the references waiting above the field, the add button inside it, the microphone (with `transcribe`; `askMicrophone` asks the system first) and Send, which turns into Stop while `busy`. `features` switches what it shows (`CHAT_SIDEBAR`, `CHAT_ROOM`, or `chatFeatures({...})`). It keeps only what is being written and answered: the messages, the references and the network are the app's."}}}},H={render:e=>(0,E.jsx)(w,{...e})},U={render:()=>(0,E.jsx)(w,{start:[],emptyText:`Ask about the component on screen.`,starters:[`What could be simpler here?`,`Draw me an icon for this`]})},W={render:()=>(0,E.jsx)(w,{features:y})},G={render:()=>(0,E.jsx)(w,{features:v,busy:!0,onStop:()=>{},typing:[`Opus 5.5`]})},K={render:()=>(0,E.jsx)(w,{}),play:async({canvasElement:e})=>{let t=j(e),n=j(e.ownerDocument.body);await k.click(t.getByRole(`radio`,{name:/^Soft/})),await A(()=>D(t.getByRole(`radio`,{name:/^Soft/})).toBeChecked()),await k.click(t.getByRole(`button`,{name:`Use`})),await D(t.getByText(`Submitted to the group icon proposal`)).toBeInTheDocument(),O.contextMenu(t.getByLabelText(`group · three`),{clientX:200,clientY:300}),await k.click(await n.findByRole(`menuitem`,{name:`Reply`})),await A(()=>D(t.getByRole(`button`,{name:`Take out group · three`})).toBeInTheDocument()),await k.type(t.getByPlaceholderText(`Message`),`Rounder, like this one.`),await k.click(t.getByRole(`button`,{name:`Send`})),await A(()=>D(t.getByText(`Rounder, like this one.`)).toBeInTheDocument()),await D(t.queryByRole(`button`,{name:`Take out group · three`})).toBeNull()}},q={render:()=>(0,E.jsx)(w,{}),play:async({canvasElement:e})=>{let t=j(e);await D(t.getAllByRole(`button`,{name:`Delete`})).toHaveLength(1),await k.click(t.getByRole(`button`,{name:`Delete`})),await D(t.getByText(`Draw me a "group" icon, a few ways.`)).toBeInTheDocument(),await k.click(t.getByRole(`button`,{name:`Press again to delete`})),await A(()=>D(t.queryByText(`Draw me a "group" icon, a few ways.`)).toBeNull())}},J={render:()=>(0,E.jsx)(c,{style:{flexDirection:`row`,gap:16,flexWrap:`wrap`},children:[`stack`,`list`,`menu`].map(e=>(0,E.jsxs)(c,{style:{gap:4},children:[(0,E.jsxs)(`span`,{style:{font:`600 12px system-ui`,color:`gray`},children:[`addLook: `,e]}),(0,E.jsx)(w,{start:z.slice(0,1),features:{addLook:e}})]},e))})},Y=Array.from({length:14},(e,t)=>`Line ${t+1} of a long post that folds.`).join(`

`),Ee=[{id:`n1`,author:M,ts:R,text:`Asking @agent and @you to look at this.`},{id:`n2`,author:N,ts:R+3e4,text:`Here is the link I meant.`},{id:`n3`,author:N,ts:R+6e4,text:Y}],X={render:()=>(0,E.jsx)(()=>{let[e,t]=(0,T.useState)(0);return(0,E.jsxs)(c,{style:{gap:6},children:[(0,E.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:600},children:(0,E.jsx)(b,{me:M,features:y,messages:Ee,onSend:()=>t(e=>e+1),onReact:()=>{},renderText:e=>we(e),below:e=>e.id===`n2`?(0,E.jsxs)(c,{className:`mt-1.5 rounded-md border border-overlay/[0.10] bg-inset p-2`,children:[(0,E.jsx)(i,{variant:`caption`,weight:`semibold`,children:`A link's card`}),(0,E.jsx)(i,{variant:`micro`,tone:`muted`,children:`The app's own block, under the words`})]}):null,foldLines:5,composerSize:`lg`,fieldClassName:`bg-background`,sendable:!0,onAttach:()=>{}})}),(0,E.jsxs)(`span`,{style:{font:`12px system-ui`,color:`gray`},children:[`Sent: `,e]})]})},{}),play:async({canvasElement:e})=>{let t=j(e);await D(t.getByText(`@you`)).toBeInTheDocument(),await D(t.getByText(`A link's card`)).toBeInTheDocument(),await k.click(await t.findByRole(`button`,{name:`Show more`})),await D(t.getByRole(`button`,{name:`Show less`})).toBeInTheDocument();let n=t.getByRole(`button`,{name:`Send`});await D(n).toBeEnabled(),await k.click(n),await D(t.getByText(`Sent: 1`)).toBeInTheDocument();let r=n.getBoundingClientRect();await D(Math.round(r.height)).toBe(44),await D(Math.round(r.width)).toBe(44)}},Z={id:`friend`,name:`A friend`},De=[{id:`r1`,author:Z,ts:R,text:`This one nobody has any more.`,lost:!0},{id:`r2`,author:Z,ts:R+2e4,text:`Still answering it, though.`,re:[`r1`]},{id:`r3`,author:M,ts:R+4e4,text:`Mine: for me, or for everyone.`},{id:`r4`,author:{id:`my-agent`,name:`My agent`,agent:!0,onBehalfOf:`me`},ts:R+6e4,text:`My agent's: it counts as mine.`}],Q={render:()=>(0,E.jsx)(()=>{let[e,t]=(0,T.useState)(De);return(0,E.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:560},children:(0,E.jsx)(b,{me:M,features:y,messages:e,onSend:()=>{},onReact:()=>{},onDeleteForMe:e=>t(t=>t.filter(t=>t.id!==e)),onDeleteForEveryone:e=>t(t=>t.map(t=>t.id===e?{...t,text:``,redacted:!0}:t))})})},{}),play:async({canvasElement:e})=>{let t=j(e),n=j(e.ownerDocument.body);await D(t.getAllByText(`Message lost`).length).toBeGreaterThanOrEqual(2),await D(t.getAllByRole(`button`,{name:`Delete…`})).toHaveLength(2),await D(t.getAllByRole(`button`,{name:`Delete for me`})).toHaveLength(1),await k.click(t.getAllByRole(`button`,{name:`Delete…`})[0]),await k.click(await n.findByRole(`menuitem`,{name:`Delete for everyone`})),await A(()=>D(t.queryByText(`Mine: for me, or for everyone.`)).toBeNull()),await D(t.getByText(`Message removed`)).toBeInTheDocument()}},Oe=[{id:`w1`,author:Z,ts:R,text:`A person: their mark and name over the run, in their own colour.`},{id:`w2`,author:Z,ts:R+1e4,text:`The second of the run has no name line, and runs the full width.`},{id:`w3`,author:N,ts:R+3e4,text:`An agent: its mark, and its name in the primary.`},{id:`w4`,author:M,ts:R+5e4,text:`Mine: on the right, no name line.`}],$={render:()=>(0,E.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:560},children:(0,E.jsx)(b,{me:M,features:{...y,avatars:`line`,textScale:1.1},messages:Oe,onSend:()=>{},onReact:()=>{},onAuthorPress:()=>{}})}),play:async({canvasElement:e})=>{let t=j(e);await D(t.getByRole(`button`,{name:`Open A friend's profile`})).toBeInTheDocument(),await D(t.getByRole(`button`,{name:`Open Opus 5.5's profile`})).toBeInTheDocument(),await D(t.queryByRole(`button`,{name:`Open You's profile`})).toBeNull(),await D(t.getAllByText(`A friend`)).toHaveLength(1);let n=t.getByText(`A person: their mark and name over the run, in their own colour.`);await D(getComputedStyle(n).fontSize).toBe(`15.4px`)}},ke=[`Playground`,`Starters`,`Room`,`Busy`,`AConversation`,`DeleteMine`,`AddLooks`,`RoomLook`,`DeleteKinds`,`NameLine`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => <Live {...args} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => <Live start={[]} emptyText="Ask about the component on screen." starters={['What could be simpler here?', 'Draw me an icon for this']} />
}`,...U.parameters?.docs?.source},description:{story:`Before anything is said: things to say first, on my side.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <Live features={CHAT_ROOM} />
}`,...W.parameters?.docs?.source},description:{story:`A room: times, days, roomier.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <Live features={CHAT_SIDEBAR} busy onStop={() => {}} typing={['Opus 5.5']} />
}`,...G.parameters?.docs?.source},description:{story:`An answer is coming: Send is Stop until something is typed; someone is writing.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`Choose an option, react, Use, Reply on a made thing, send: the reference rides on the message.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <Live />,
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
  }
}`,...q.parameters?.docs?.source},description:{story:`Delete under my own message only: the first press asks, the second deletes.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:"The three add buttons (`features.addLook`): the Dock stack, the small list, the familiar menu. Ask which.",...J.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
    const page = within(canvasElement.ownerDocument.body);
    await expect(canvas.getAllByText('Message lost').length).toBeGreaterThanOrEqual(2); // in place, and in the quote
    await expect(canvas.getAllByRole('button', {
      name: 'Delete…'
    })).toHaveLength(2); // mine and my agent's
    await expect(canvas.getAllByRole('button', {
      name: 'Delete for me'
    })).toHaveLength(1); // the friend's reply
    await userEvent.click(canvas.getAllByRole('button', {
      name: 'Delete…'
    })[0]!);
    await userEvent.click(await page.findByRole('menuitem', {
      name: 'Delete for everyone'
    }));
    await waitFor(() => expect(canvas.queryByText('Mine: for me, or for everyone.')).toBeNull());
    await expect(canvas.getByText('Message removed')).toBeInTheDocument();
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
10% bigger (\`textScale: 1.1\`). Everything under a message is the same set as in every other look.`,...$.parameters?.docs?.description}}}})))()}Ae();export{K as AConversation,J as AddLooks,G as Busy,Q as DeleteKinds,q as DeleteMine,$ as NameLine,H as Playground,W as Room,X as RoomLook,U as Starters,ke as __namedExportsOrder,V as default};