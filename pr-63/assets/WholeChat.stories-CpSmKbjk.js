import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-DqymdOfO.js";import{E as a,P as o,T as s,ct as c,k as l,w as u}from"./iframe-qwn4H_D7.js";import{a as ee,o as te}from"./EmojiPicker-Bcx-yNL1.js";import{i as ne,n as re}from"./ContextMenu-CP5ETKHe.js";import{a as ie,l as ae}from"./AddShared-CZHTgKwp.js";import{i as d,n as oe,r as se,t as f}from"./AddMenu-Blqu1H6M.js";import{i as p,r as ce}from"./recorder-ChB_0PXi.js";import{c as le,i as m,u as h}from"./reactionsLogic-CZGuhBlb.js";import{n as g,t as ue}from"./MessageList-TsrE11dN.js";import{n as _,t as de}from"./Composer-YU9t_MH0.js";import{i as v,n as fe,o as y,r as pe}from"./refsLogic-DLiyXTDs.js";import{r as me}from"./madeLogic-B01Xwj_G.js";function he(e,t,n=b){let r=!1;return{async start(n){return r=!await t().catch(()=>!1),!r&&e.start(n)},stop:()=>e.stop(),...e.mics?{mics:()=>e.mics()}:null,...e.probe?{probe:async()=>(r=!await t().catch(()=>!1),r?n:e.probe())}:null,get type(){return e.type},get active(){return e.active},get stream(){return e.stream},get error(){return r?n:e.error}}}var b;function x(){return(x=e((()=>{b=`The microphone is off for this app: turn it on in System Settings → Privacy & Security → Microphone.`})))()}function ge(e={},t=S){return{...t,...e}}function _e(e){let t=e.filter(Boolean);return t.length?t.length===1?`${t[0]} is writing…`:`${t.slice(0,-1).join(`, `)} and ${t[t.length-1]} are writing…`:``}var S,C;function ve(){return(ve=e((()=>{S={look:`bubbles`,compact:!0,times:!1,days:!1,reactions:!0,replies:!0,copy:!0,delete:!0,attach:!0,addLook:`stack`,typing:!0,options:!0,starters:!0},C={look:`bubbles`,compact:!1,times:!0,days:!0,reactions:!0,replies:!0,copy:!0,delete:!0,attach:!0,addLook:`stack`,typing:!0,options:!0,starters:!1}})))()}function ye({look:e,onAttach:t}){let n=ae({files:()=>t(`files`),media:()=>t(`media`)});return e===`menu`?(0,E.jsx)(f,{size:`sm`,accessibilityLabel:`Add to the message`,items:n}):(0,E.jsx)(se,{size:`sm`,accessibilityLabel:`Add to the message`,items:n,layout:e===`list`?`list`:`auto`})}function w({messages:e,me:t,features:n,onSend:r,onReact:a,onChoose:l,onAttach:u,onOpenAttachment:ee,typing:re=[],placeholder:ie=`Message`,emptyText:ae,starters:d=[],busy:oe,onStop:se,refs:f=[],onAddRef:p,onRemoveRef:m,onOpenRef:h,transcribe:g,askMicrophone:_,onListening:v,listeningHint:fe,onReactMade:y,onUseMade:b,useLabel:x,madeMenu:S,onApprove:C,canApprove:ve,onDelete:w,canDelete:D,renderText:O,below:be,foldLines:k,composerSize:A,fieldClassName:j,sendable:M,onDeleteForMe:N,onDeleteForEveryone:P,roomOwnerId:F,header:I,className:L,style:R}){let z=(0,T.useMemo)(()=>ge(n),[n]),[B,V]=(0,T.useState)(``),[H,U]=(0,T.useState)(null),[xe,W]=(0,T.useState)([]),Se=(0,T.useMemo)(()=>new Map(e.map(e=>[e.id,e])),[e]),G=H?Se.get(H):void 0,K=(0,T.useMemo)(()=>_?he(ce(),_):void 0,[_]),q=(0,T.useCallback)(e=>{let t=e.trim();(t||M)&&(r(t,{replyTo:H??void 0,refs:[...f]}),V(``),U(null))},[r,H,f,M]),J=(e,t)=>{W(e=>te(e,le(t),8)),a?.(e,t)},Y=(e,t,n)=>{W(e=>te(e,le(n),8)),y?.(e.id,t,n)},X=p&&z.replies?(e,t)=>p(me(t)):void 0,Z=(e,t)=>S?S(e,t):ne({where:`chat`,onRefer:X?()=>X(t,e):void 0,onUse:b?()=>b(e,t.id):void 0,useLabel:x,onCopy:z.copy?()=>void globalThis.navigator?.clipboard?.writeText(e.label).catch(()=>{}):void 0}),Ce=e.length?void 0:(0,E.jsxs)(c,{className:`gap-3 px-3 pb-2`,children:[ae?(0,E.jsx)(i,{variant:`caption`,tone:`muted`,className:`text-center`,children:ae}):null,z.starters&&d.length?(0,E.jsx)(c,{className:s(`gap-1.5`,z.look===`bubbles`?`items-end`:`items-start`),children:d.map(e=>(0,E.jsx)(o,{onPress:()=>q(e),accessibilityRole:`button`,className:`border border-dashed border-primary/45 px-3 py-1.5 hover:bg-primary/[0.08] active:bg-primary/[0.14]`,style:{borderRadius:16,borderBottomRightRadius:z.look===`bubbles`?5:16},children:(0,E.jsx)(i,{variant:`label`,tone:`primary-text`,style:{fontSize:z.compact?13:14.5},children:e})},e))}):null]});return(0,E.jsxs)(c,{className:s(`flex-1 bg-background`,L),style:R,children:[(0,E.jsx)(ue,{className:`flex-1`,messages:e,currentUserId:t.id,look:z.look,compact:z.compact,showDays:z.days,showTimes:z.times,actions:`under`,recentReactions:xe,onReact:z.reactions&&a?J:void 0,onReply:z.replies?U:void 0,onOpenAttachment:ee,onOpenRef:h,onChoose:z.options?l:void 0,madeMenu:Z,onReactMade:z.reactions&&y?Y:void 0,onReplyMade:X,heldMade:e=>pe(f,me(e).subject),onApprove:C,canApprove:ve,onDelete:z.delete?w:void 0,canDelete:D?e=>D(e):void 0,renderText:O,below:be,foldLines:k,onDeleteForMe:z.delete?N:void 0,onDeleteForEveryone:z.delete?P:void 0,roomOwnerId:F,emptyState:Ce,header:I,footer:z.typing&&re.length?(0,E.jsx)(i,{variant:`micro`,tone:`muted`,className:`px-3 pt-1.5`,accessibilityLiveRegion:`polite`,children:_e(re)}):null}),(0,E.jsx)(de,{value:B,onChangeText:V,onSend:()=>q(B),placeholder:ie,compact:z.compact,size:A,fieldClassName:j,sendable:M,replyTo:G?{name:G.author.name,text:G.text}:null,onCancelReply:()=>U(null),refs:f,onRemoveRef:m,onOpenRef:h,busy:oe,onStop:se,listeningHint:fe,add:z.attach&&u?(0,E.jsx)(ye,{look:z.addLook,onAttach:u}):void 0,voice:g?{transcribe:g,recorder:K,onStart:()=>v?.(!0),onStop:e=>v?.(!1,e)}:void 0})]})}var T,E;function D(){return(D=e((()=>{T=t(n()),l(),a(),r(),re(),d(),oe(),ie(),ee(),x(),p(),m(),g(),_(),ve(),v(),E=u(),w.__docgenInfo={description:"The whole chat, for any app, built from Pearkit's pieces: the messages (`MessageList`), each with the reactions\ngiven, one emoji button, Reply and Copy under it; an agent's options as buttons and what it made as pictures\n(`MadeTile`); and the `Composer`, with the references waiting above the field, the add button inside it, the\nmicrophone and Send. It keeps only what is being written and what is being answered; the messages, the references\nand the network are the app's.",methods:[],displayName:`Chat`,props:{messages:{required:!0,tsType:{name:`Array`,elements:[{name:`ChatMessage`}],raw:`ChatMessage[]`},description:``},me:{required:!0,tsType:{name:`ChatAuthor`},description:`Who is writing here.`},features:{required:!1,tsType:{name:`Partial`,elements:[{name:`ChatFeatures`}],raw:`Partial<ChatFeatures>`},description:"What it shows and allows: a preset (`CHAT_SIDEBAR`, `CHAT_ROOM`) or some switched (`chatFeatures({...})`)."},onSend:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(text: string, sent: ChatSent) => void`,signature:{arguments:[{type:{name:`string`},name:`text`},{type:{name:`ChatSent`},name:`sent`}],return:{name:`void`}}},description:"A message to send. Pearkit sends nothing: the app does, and passes it back in `messages`."},onReact:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, c: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`string`},name:`c`}],return:{name:`void`}}},description:`Give an emoji to a message, or take mine back (the heart is '+').`},onChoose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, optionId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`string`},name:`optionId`}],return:{name:`void`}}},description:`An agent's option was chosen.`},onAttach:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(kind: 'files' | 'media') => void`,signature:{arguments:[{type:{name:`union`,raw:`'files' | 'media'`,elements:[{name:`literal`,value:`'files'`},{name:`literal`,value:`'media'`}]},name:`kind`}],return:{name:`void`}}},description:`The add button inside the field: files, or photos and video.`},onOpenAttachment:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(attachment: ChatAttachment, message: ChatMessage) => void`,signature:{arguments:[{type:{name:`ChatAttachment`},name:`attachment`},{type:{name:`ChatMessage`},name:`message`}],return:{name:`void`}}},description:``},typing:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Names of the others writing now.`,defaultValue:{value:`[]`,computed:!1}},placeholder:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Message'`,computed:!1}},emptyText:{required:!1,tsType:{name:`string`},description:`Said while there are no messages.`},starters:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Things to say first, while there are no messages: a press sends one.`,defaultValue:{value:`[]`,computed:!1}},busy:{required:!1,tsType:{name:`boolean`},description:`An answer is coming: with the field empty, Send turns into Stop.`},onStop:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},refs:{required:!1,tsType:{name:`Array`,elements:[{name:`ChatRef`}],raw:`ChatRef[]`},description:`The things the next message is about: chips above the field. The app keeps them.`,defaultValue:{value:`[]`,computed:!1}},onAddRef:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(ref: ChatRef) => void`,signature:{arguments:[{type:{name:`ChatRef`},name:`ref`}],return:{name:`void`}}},description:`A thing to add to them: Reply on a made thing (and the app's own Send to chat, drags, clicks while listening).`},onRemoveRef:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(ref: ChatRef) => void`,signature:{arguments:[{type:{name:`ChatRef`},name:`ref`}],return:{name:`void`}}},description:``},onOpenRef:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(ref: ChatRef) => void`,signature:{arguments:[{type:{name:`ChatRef`},name:`ref`}],return:{name:`void`}}},description:`A double click on a reference: the app goes to the thing and lights it up.`},transcribe:{required:!1,tsType:{name:`Transcribe`},description:`Talking instead of typing: the microphone writes into the field. The app turns the audio into words.`},askMicrophone:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => Promise<boolean>`,signature:{arguments:[],return:{name:`Promise`,elements:[{name:`boolean`}],raw:`Promise<boolean>`}}},description:"Ask the system for the microphone first (Electron on a Mac: `askForMediaAccess`)."},onListening:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(on: boolean, why?: VoiceStopReason) => void`,signature:{arguments:[{type:{name:`boolean`},name:`on`},{type:{name:`VoiceStopReason`},name:`why`}],return:{name:`void`}}},description:`The microphone is listening (true) or not: the app can gather what is pressed meanwhile as references.`},listeningHint:{required:!1,tsType:{name:`string`},description:`Said above the field while listening.`},onReactMade:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, made: ChatMade, c: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`ChatMade`},name:`made`},{type:{name:`string`},name:`c`}],return:{name:`void`}}},description:`An emoji given to a made thing, or taken back.`},onUseMade:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(made: ChatMade, messageId: string) => void`,signature:{arguments:[{type:{name:`ChatMade`},name:`made`},{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:`Use this on a made thing: only an app with a place for it (Studio's proposal, Pearcast's timeline).`},useLabel:{required:!1,tsType:{name:`string`},description:`The app's word for Use ("Save as new version").`},onApprove:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string, choice: ApprovalChoice | null) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`},{type:{name:`union`,raw:`ApprovalChoice | null`,elements:[{name:`union`,raw:`'use' | 'not_yet'`,elements:[{name:`literal`,value:`'use'`},{name:`literal`,value:`'not_yet'`}]},{name:`null`}]},name:`choice`}],return:{name:`void`}}},description:"The agent's approval was answered (`use`, `not_yet`), or opened again (null)."},canApprove:{required:!1,tsType:{name:`boolean`},description:`Whether this person may Use (write access to the thing). Default true.`},onDelete:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:"Delete a message (Delete under it, asked once). The app removes it or marks it `redacted`."},canDelete:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(message: ChatMessage) => boolean`,signature:{arguments:[{type:{name:`ChatMessage`},name:`message`}],return:{name:`boolean`}}},description:"Who may delete a message. Default: its author (`me`) only. A room's owner passes a rule that includes them."},renderText:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(text: string, message: ChatMessage) => React.ReactNode | null`,signature:{arguments:[{type:{name:`string`},name:`text`},{type:{name:`ChatMessage`},name:`message`}],return:{name:`union`,raw:`React.ReactNode | null`,elements:[{name:`ReactReactNode`,raw:`React.ReactNode`},{name:`null`}]}}},description:"Draw a run of plain words yourself: names in a message (`MarkdownText` `renderText`)."},below:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(message: ChatMessage) => React.ReactNode`,signature:{arguments:[{type:{name:`ChatMessage`},name:`message`}],return:{name:`ReactReactNode`,raw:`React.ReactNode`}}},description:`Blocks under a message's words, inside its bubble (a link's card, an alarm): the app's own.`},foldLines:{required:!1,tsType:{name:`number`},description:`Fold a long message after this many lines, with "Show more".`},composerSize:{required:!1,tsType:{name:`union`,raw:`keyof typeof COMPOSER_HEIGHTS`,elements:[{name:`literal`,value:`sm`},{name:`literal`,value:`md`},{name:`literal`,value:`lg`}]},description:"The message field's one height (`COMPOSER_HEIGHTS`): the field, the microphone and Send all this tall."},fieldClassName:{required:!1,tsType:{name:`string`},description:`Classes for the message field itself (a darker field).`},sendable:{required:!1,tsType:{name:`boolean`},description:`Picked files wait to be sent (the app keeps them): Send is ready with no words, and sends ''.`},onDeleteForMe:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:"Delete for me: the message goes from this device only (anyone, any message). With `onDeleteForEveryone`, the\ntrash can offers both. When every person has deleted a message, the app marks it `lost`."},onDeleteForEveryone:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(messageId: string) => void`,signature:{arguments:[{type:{name:`string`},name:`messageId`}],return:{name:`void`}}},description:"Delete for everyone: offered to its author, the person an agent works for, and `roomOwnerId`."},roomOwnerId:{required:!1,tsType:{name:`string`},description:`The room's owner: may delete any message for everyone.`},madeMenu:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(made: ChatMade, message: ChatMessage) => MenuItem[]`,signature:{arguments:[{type:{name:`ChatMade`},name:`made`},{type:{name:`ChatMessage`},name:`message`}],return:{name:`Array`,elements:[{name:`MenuItem`}],raw:`MenuItem[]`}}},description:`A made thing's right-click, when the app wants other items than Reply, Use this and Copy.`},header:{required:!1,tsType:{name:`ReactNode`},description:`Shown above the messages (a load-older line, a notice).`},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function O(e){let{start:t=U,...n}=e,[r,i]=(0,k.useState)(t),[a,o]=(0,k.useState)([]),[s,l]=(0,k.useState)(``),u=(e,t)=>i(n=>n.map(n=>n.id===e?t(n):n));return(0,A.jsxs)(c,{style:{gap:6},children:[(0,A.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:640},children:(0,A.jsx)(w,{me:I,messages:r,refs:a,onAddRef:e=>o(t=>fe(t,e)),onRemoveRef:e=>o(t=>y(t,e.subject)),onOpenRef:e=>l(`Shown in place: ${e.label}`),onSend:(e,t)=>{i(n=>[...n,{id:String(n.length+1),author:I,ts:Date.now(),text:e,refs:t.refs,re:t.replyTo?[t.replyTo]:void 0}]),o([])},onReact:(e,t)=>u(e,e=>({...e,reactions:xe(h(W(e.reactions),t))})),onReactMade:(e,t,n)=>u(e,e=>({...e,made:e.made?.map(e=>e.id===t.id?{...e,reactions:h(e.reactions,n)}:e)})),onChoose:(e,t)=>u(e,e=>({...e,chosen:t})),onUseMade:(e,t)=>{u(t,t=>({...t,made:t.made?.map(t=>({...t,used:t.id===e.id}))})),l(`Submitted: ${e.label}`)},onApprove:(e,t)=>u(e,e=>({...e,approval:e.approval&&{...e.approval,answer:t}})),onAttach:e=>l(`Add: ${e}`),onDelete:e=>i(t=>t.filter(t=>t.id!==e)),...n})}),(0,A.jsx)(c,{style:{minHeight:18},children:s?(0,A.jsx)(`span`,{style:{font:`12px system-ui`,color:`gray`},children:s}):null})]})}function be(e){let t=e.split(/(@\w+)/g);return t.length===1?null:t.map((e,t)=>e.startsWith(`@`)?(0,A.jsx)(i,{weight:`bold`,tone:e===`@you`?`gold`:`primary-text`,children:e},t):e)}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,xe,W,Se,G,K,q,J,Y,X,Z,Ce,we,Q,Te,Ee,$,De;function Oe(){return(Oe=e((()=>{k=t(n()),l(),m(),r(),D(),v(),A=u(),{expect:j,fireEvent:M,userEvent:N,waitFor:P,within:F}=__STORYBOOK_MODULE_TEST__,I={id:`me`,name:`You`},L={id:`opus`,name:`Opus 5.5`,agent:!0},R=e=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="#ECEAF3">${e.map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="${n}"/>`).join(``)}</svg>`)}`,z=R([[7,14,4.2],[15,9,3.6],[16.5,16.5,3],[10,6.5,2.4]]),B=R([[12,8,3.4],[6.5,16,3.4],[17.5,16,3.4]]),V={subject:`pearkit:icon/group`,kind:`icon`,label:`group`,detail:`Icon`,preview:z},H=Date.now()-6e5,U=[{id:`1`,author:I,ts:H,text:`Draw me a "group" icon, a few ways.`,refs:[V]},{id:`2`,author:L,ts:H+3e4,text:`Which feel should it have?`,options:[{id:`soft`,label:`Soft`,detail:`Round, settled, friendly`},{id:`crisp`,label:`Crisp`,detail:`Even circles in a row`}]},{id:`3`,author:L,ts:H+9e4,text:`Two tries:`,made:[{id:`marbles`,kind:`icon`,label:`group · marbles`,preview:z,reactions:[{c:`+`,n:1}]},{id:`three`,kind:`icon`,label:`group · three`,preview:B}]},{id:`4`,author:L,ts:H+12e4,text:``,approval:{question:`Submit to the group icon proposal?`,preview:z,words:{done:`Submitted to the group icon proposal`}}}],xe=e=>e.map(e=>({emoji:e.c,count:e.n,mine:e.me})),W=(e=[])=>e.map(e=>({c:e.emoji,n:e.count,me:e.mine})),Se={title:`Chat/Chat`,tags:[`use/conversation/chat`,`project/studio`,`project/rkeychat`],component:w,parameters:{docs:{description:{component:"**The whole chat**, for an app that wants it without placing the pieces: the messages, each with the reactions given, one emoji button, Reply, Copy and Delete (mine only, asked once) under it (nothing else); an agent's options as buttons; what it made as pictures (`MadeTile`, Use only on the right-click and only with `onUseMade`); its approval ask as a one-line card; and the `Composer` with the references waiting above the field, the add button inside it, the microphone (with `transcribe`; `askMicrophone` asks the system first) and Send, which turns into Stop while `busy`. `features` switches what it shows (`CHAT_SIDEBAR`, `CHAT_ROOM`, or `chatFeatures({...})`). It keeps only what is being written and answered: the messages, the references and the network are the app's."}}}},G={render:e=>(0,A.jsx)(O,{...e})},K={render:()=>(0,A.jsx)(O,{start:[],emptyText:`Ask about the component on screen.`,starters:[`What could be simpler here?`,`Draw me an icon for this`]})},q={render:()=>(0,A.jsx)(O,{features:C})},J={render:()=>(0,A.jsx)(O,{features:S,busy:!0,onStop:()=>{},typing:[`Opus 5.5`]})},Y={render:()=>(0,A.jsx)(O,{}),play:async({canvasElement:e})=>{let t=F(e),n=F(e.ownerDocument.body);await N.click(t.getByRole(`radio`,{name:/^Soft/})),await P(()=>j(t.getByRole(`radio`,{name:/^Soft/})).toBeChecked()),await N.click(t.getByRole(`button`,{name:`Use`})),await j(t.getByText(`Submitted to the group icon proposal`)).toBeInTheDocument(),M.contextMenu(t.getByLabelText(`group · three`),{clientX:200,clientY:300}),await N.click(await n.findByRole(`menuitem`,{name:`Reply`})),await P(()=>j(t.getByRole(`button`,{name:`Take out group · three`})).toBeInTheDocument()),await N.type(t.getByPlaceholderText(`Message`),`Rounder, like this one.`),await N.click(t.getByRole(`button`,{name:`Send`})),await P(()=>j(t.getByText(`Rounder, like this one.`)).toBeInTheDocument()),await j(t.queryByRole(`button`,{name:`Take out group · three`})).toBeNull()}},X={render:()=>(0,A.jsx)(O,{}),play:async({canvasElement:e})=>{let t=F(e);await j(t.getAllByRole(`button`,{name:`Delete`})).toHaveLength(1),await N.click(t.getByRole(`button`,{name:`Delete`})),await j(t.getByText(`Draw me a "group" icon, a few ways.`)).toBeInTheDocument(),await N.click(t.getByRole(`button`,{name:`Press again to delete`})),await P(()=>j(t.queryByText(`Draw me a "group" icon, a few ways.`)).toBeNull())}},Z={render:()=>(0,A.jsx)(c,{style:{flexDirection:`row`,gap:16,flexWrap:`wrap`},children:[`stack`,`list`,`menu`].map(e=>(0,A.jsxs)(c,{style:{gap:4},children:[(0,A.jsxs)(`span`,{style:{font:`600 12px system-ui`,color:`gray`},children:[`addLook: `,e]}),(0,A.jsx)(O,{start:U.slice(0,1),features:{addLook:e}})]},e))})},Ce=Array.from({length:14},(e,t)=>`Line ${t+1} of a long post that folds.`).join(`

`),we=[{id:`n1`,author:I,ts:H,text:`Asking @agent and @you to look at this.`},{id:`n2`,author:L,ts:H+3e4,text:`Here is the link I meant.`},{id:`n3`,author:L,ts:H+6e4,text:Ce}],Q={render:()=>(0,A.jsx)(()=>{let[e,t]=(0,k.useState)(0);return(0,A.jsxs)(c,{style:{gap:6},children:[(0,A.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:600},children:(0,A.jsx)(w,{me:I,features:C,messages:we,onSend:()=>t(e=>e+1),onReact:()=>{},renderText:e=>be(e),below:e=>e.id===`n2`?(0,A.jsxs)(c,{className:`mt-1.5 rounded-md border border-overlay/[0.10] bg-inset p-2`,children:[(0,A.jsx)(i,{variant:`caption`,weight:`semibold`,children:`A link's card`}),(0,A.jsx)(i,{variant:`micro`,tone:`muted`,children:`The app's own block, under the words`})]}):null,foldLines:5,composerSize:`lg`,fieldClassName:`bg-background`,sendable:!0,onAttach:()=>{}})}),(0,A.jsxs)(`span`,{style:{font:`12px system-ui`,color:`gray`},children:[`Sent: `,e]})]})},{}),play:async({canvasElement:e})=>{let t=F(e);await j(t.getByText(`@you`)).toBeInTheDocument(),await j(t.getByText(`A link's card`)).toBeInTheDocument(),await N.click(await t.findByRole(`button`,{name:`Show more`})),await j(t.getByRole(`button`,{name:`Show less`})).toBeInTheDocument();let n=t.getByRole(`button`,{name:`Send`});await j(n).toBeEnabled(),await N.click(n),await j(t.getByText(`Sent: 1`)).toBeInTheDocument();let r=n.getBoundingClientRect();await j(Math.round(r.height)).toBe(44),await j(Math.round(r.width)).toBe(44)}},Te={id:`friend`,name:`A friend`},Ee=[{id:`r1`,author:Te,ts:H,text:`This one nobody has any more.`,lost:!0},{id:`r2`,author:Te,ts:H+2e4,text:`Still answering it, though.`,re:[`r1`]},{id:`r3`,author:I,ts:H+4e4,text:`Mine: for me, or for everyone.`},{id:`r4`,author:{id:`my-agent`,name:`My agent`,agent:!0,onBehalfOf:`me`},ts:H+6e4,text:`My agent's: it counts as mine.`}],$={render:()=>(0,A.jsx)(()=>{let[e,t]=(0,k.useState)(Ee);return(0,A.jsx)(c,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,height:560},children:(0,A.jsx)(w,{me:I,features:C,messages:e,onSend:()=>{},onReact:()=>{},onDeleteForMe:e=>t(t=>t.filter(t=>t.id!==e)),onDeleteForEveryone:e=>t(t=>t.map(t=>t.id===e?{...t,text:``,redacted:!0}:t))})})},{}),play:async({canvasElement:e})=>{let t=F(e),n=F(e.ownerDocument.body);await j(t.getAllByText(`Message lost`).length).toBeGreaterThanOrEqual(2),await j(t.getAllByRole(`button`,{name:`Delete…`})).toHaveLength(2),await j(t.getAllByRole(`button`,{name:`Delete for me`})).toHaveLength(1),await N.click(t.getAllByRole(`button`,{name:`Delete…`})[0]),await N.click(await n.findByRole(`menuitem`,{name:`Delete for everyone`})),await P(()=>j(t.queryByText(`Mine: for me, or for everyone.`)).toBeNull()),await j(t.getByText(`Message removed`)).toBeInTheDocument()}},De=[`Playground`,`Starters`,`Room`,`Busy`,`AConversation`,`DeleteMine`,`AddLooks`,`RoomLook`,`DeleteKinds`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => <Live {...args} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <Live start={[]} emptyText="Ask about the component on screen." starters={['What could be simpler here?', 'Draw me an icon for this']} />
}`,...K.parameters?.docs?.source},description:{story:`Before anything is said: things to say first, on my side.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <Live features={CHAT_ROOM} />
}`,...q.parameters?.docs?.source},description:{story:`A room: times, days, roomier.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <Live features={CHAT_SIDEBAR} busy onStop={() => {}} typing={['Opus 5.5']} />
}`,...J.parameters?.docs?.source},description:{story:`An answer is coming: Send is Stop until something is typed; someone is writing.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:`Choose an option, react, Use, Reply on a made thing, send: the reference rides on the message.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`Delete under my own message only: the first press asks, the second deletes.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:"The three add buttons (`features.addLook`): the Dock stack, the small list, the familiar menu. Ask which.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:"A room's look, all from Pearkit: names drawn by the app (`renderText`), a block under the words (`below`), a long\npost folded (`foldLines`), and the field, microphone and Send one height (`composerSize=\"lg\"`, 44, under the dock's\n48) with a darker field (`fieldClassName`). With files waiting (`sendable`), Send is ready with no words.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`Two kinds of delete (the owner, 2026-12-16): for me (anyone, any message, this device only) and for everyone (its
author, the person an agent works for, the room's owner). A message every person deleted is lost: its place and
its replies stay, its words do not.`,...$.parameters?.docs?.description}}}})))()}Oe();export{Y as AConversation,Z as AddLooks,J as Busy,$ as DeleteKinds,X as DeleteMine,G as Playground,q as Room,Q as RoomLook,K as Starters,De as __namedExportsOrder,Se as default};