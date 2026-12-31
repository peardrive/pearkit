import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-Dh1t23PZ.js";import{r as a,t as o}from"./Icon-KzyvgvWh.js";import{I as s,M as c,N as l,dt as u,ht as d,rt as f,w as p}from"./iframe-BfF8h5m1.js";import{n as m,r as h}from"./FolderTabs-NBPLCuan.js";import{i as g,n as _,t as v}from"./ContextMenu-CBAW1rEq.js";import{a as y,p as b}from"./reactionsLogic-3on8P2jo.js";import{n as x,t as S}from"./AgentMark-BqpWMXAQ.js";import{n as C,t as w}from"./MadeTile-Cu1OtXKH.js";import{n as T,t as E}from"./Composer-C6ESUL1H.js";import{i as D,n as ee,o as te,r as O}from"./refsLogic-DLiyXTDs.js";import{i as ne,n as k,r as A}from"./madeLogic-B01Xwj_G.js";function j({made:e,menuFor:t,held:n,onDoublePress:r,emptyText:a=`Nothing made yet.`,minCell:s=96,className:l,style:p}){let[m,h]=(0,M.useState)(0),[g,_]=(0,M.useState)(()=>Date.now());(0,M.useEffect)(()=>{let e=setInterval(()=>_(Date.now()),3e4);return()=>clearInterval(e)},[]);let y=Math.max(1,Math.floor((m+10)/(s+10))),b=m?(m-10*(y-1))/y:s,x=ne(e);return(0,N.jsx)(u,{className:c(`flex-1`,l),style:p,contentContainerStyle:{padding:12},onLayout:e=>h(e.nativeEvent.layout.width-24),children:x.length?(0,N.jsx)(d,{className:`flex-row flex-wrap`,style:{gap:10},accessibilityRole:`list`,children:x.map(e=>(0,N.jsxs)(v,{items:t?()=>t(e):[],held:n?.(e),onDoublePress:r?()=>r(e):void 0,accessibilityLabel:`${e.label}${e.at?`, ${k(e.at,g)}`:``}`,className:`gap-[5px] p-1.5`,style:{width:b},children:[(0,N.jsx)(d,{className:c(`items-center justify-center overflow-hidden rounded-[10px] bg-inset`,e.used&&`border border-success/60`),style:{height:74},children:e.preview?(0,N.jsx)(f,{source:{uri:e.preview},style:{width:`100%`,height:`100%`},resizeMode:`contain`}):(0,N.jsx)(o,{name:`files-solid`,size:26,tone:`muted`})}),(0,N.jsx)(i,{variant:`micro`,tone:`muted`,numberOfLines:1,children:e.label}),e.at?(0,N.jsx)(i,{variant:`micro`,tone:`subtle`,style:{fontSize:10},children:k(e.at,g)}):null]},e.id))}):(0,N.jsx)(i,{variant:`caption`,tone:`muted`,children:a})})}var M,N;function P(){return(P=e((()=>{M=t(n()),s(),l(),a(),_(),r(),N=p(),j.__docgenInfo={description:"The Files tab beside Chat: a grid of everything made in the conversation, newest first, each its picture, its\nname and how long ago. No buttons: everything is on the right-click. Put it in `FolderTabs` (Chat | Files).",methods:[],displayName:`FilesGrid`,props:{made:{required:!0,tsType:{name:`unknown`},description:`Everything made in the conversation. Shown newest first.`},menuFor:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(made: ChatMade) => MenuItem[]`,signature:{arguments:[{type:{name:`ChatMade`},name:`made`}],return:{name:`Array`,elements:[{name:`MenuItem`}],raw:`MenuItem[]`}}},description:"Each one's right-click menu (`referenceItems`: Send to chat, Show in place, Use this where there is a place)."},held:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(made: ChatMade) => boolean`,signature:{arguments:[{type:{name:`ChatMade`},name:`made`}],return:{name:`boolean`}}},description:`Those waiting above the field as references: their outline stays on.`},onDoublePress:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(made: ChatMade) => void`,signature:{arguments:[{type:{name:`ChatMade`},name:`made`}],return:{name:`void`}}},description:`A double click: go to where it lives.`},emptyText:{required:!1,tsType:{name:`string`},description:`Said while nothing has been made.`,defaultValue:{value:`'Nothing made yet.'`,computed:!1}},minCell:{required:!1,tsType:{name:`number`},description:`Narrowest cell. Default 96.`,defaultValue:{value:`96`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}function F({withPlace:e=!0,startTab:t=`chat`}){let[n,r]=(0,L.useState)(()=>K.map((e,t)=>({...e,at:Date.now()-t*12e4}))),[a,o]=(0,L.useState)([]),[s,c]=(0,L.useState)(``),[l,u]=(0,L.useState)(t),[f,p]=(0,L.useState)(``),h=(e,t)=>r(n=>n.map(n=>n.id===e?t(n):n)),_=e=>{r(t=>t.map(t=>({...t,used:t.id===e.id}))),p(`Submitted to the group icon proposal: ${e.label}`)},v=e=>o(t=>ee(t,A(e)));return(0,R.jsxs)(d,{style:{maxWidth:600,minHeight:440},children:[(0,R.jsx)(m,{tabs:[{value:`chat`,label:`Chat`},{value:`files`,label:`Files`,count:n.length}],value:l,onChange:u,children:l===`chat`?(0,R.jsxs)(d,{style:{gap:10,padding:12,minHeight:300},children:[(0,R.jsxs)(d,{style:{flexDirection:`row`,alignItems:`center`,gap:6},children:[(0,R.jsx)(S,{size:16}),(0,R.jsx)(i,{variant:`micro`,weight:`semibold`,tone:`subtle`,children:`Opus 5.5`})]}),(0,R.jsx)(d,{style:{flexDirection:`row`,flexWrap:`wrap`,gap:12},children:n.map(t=>(0,R.jsx)(w,{made:t,held:O(a,`made:${t.id}`),menu:()=>g({where:`chat`,onRefer:()=>v(t),onUse:e?()=>_(t):void 0,onCopy:()=>p(`Copied ${t.label}`)}),onReact:e=>h(t.id,t=>({...t,reactions:b(t.reactions,e)})),onReply:()=>v(t),copy:()=>p(`Copied ${t.label}`)},t.id))}),(0,R.jsx)(i,{variant:`caption`,tone:`muted`,children:f})]}):(0,R.jsxs)(d,{style:{minHeight:300},children:[(0,R.jsx)(j,{made:n,held:e=>O(a,`made:${e.id}`),onDoublePress:e=>p(`Shown in place: ${e.label}`),menuFor:t=>g({onRefer:()=>v(t),onShow:()=>p(`Shown in place: ${t.label}`),onUse:e?()=>_(t):void 0})}),(0,R.jsx)(i,{variant:`caption`,tone:`muted`,className:`px-3 pb-2`,children:f})]})}),(0,R.jsx)(E,{value:s,onChangeText:c,refs:a,onRemoveRef:e=>o(t=>te(t,e.subject)),onSend:()=>{o([]),c(``)}})]})}function I(){let[e,t]=(0,L.useState)(K),[n,r]=(0,L.useState)(``);return(0,R.jsxs)(d,{style:{gap:10,padding:12,minHeight:320,maxWidth:600},children:[(0,R.jsx)(d,{style:{flexDirection:`row`,flexWrap:`wrap`,gap:12},children:e.map(e=>(0,R.jsx)(w,{made:e,onReact:n=>t(t=>t.map(t=>t.id===e.id?{...t,reactions:b(t.reactions,n)}:t)),onReply:()=>r(`Reply to ${e.label}`),copy:()=>r(`Copied ${e.label}`),onDelete:()=>t(t=>t.filter(t=>t.id!==e.id))},e.id))}),(0,R.jsx)(i,{variant:`caption`,tone:`muted`,children:n})]})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{L=t(n()),s(),_(),y(),h(),r(),x(),T(),P(),C(),D(),R=p(),{expect:z,fireEvent:B,userEvent:V,waitFor:H,within:U}=__STORYBOOK_MODULE_TEST__,W={title:`Chat/MadeTile`,tags:[`use/conversation/chat`,`project/studio`],component:w,parameters:{docs:{description:{component:"**What an agent makes is a message with a picture**: its picture and its name, no paragraph. Under it: the reactions it was given and the add button (`EmojiReactions`), nothing else. **Reply, Copy and Delete are lines of its right-click menu** (a long press on a phone); Delete asks first. Without a `menu` the tile builds that menu from `onReply`, `copy` and `onDelete`; with one it is used as given. **No Use button on the tile**: Use is on the same menu (**Use this**), and only where the app has a place for the thing (Studio's proposal, Pearcast's timeline); used, it shows a check. Reply makes it the next reference (`madeRef`), which is how iterating works. Beside Chat, the **Files** tab (`FilesGrid` in `FolderTabs`) is a grid of everything made, newest first, with no buttons: right-click for Send to chat, Show in place, Use this."}}}},G=e=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="#ECEAF3">${e.map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="${n}"/>`).join(``)}</svg>`)}`,K=[{id:`marbles`,kind:`icon`,label:`group · marbles`,preview:G([[7,14,4.2],[15,9,3.6],[16.5,16.5,3],[10,6.5,2.4]]),reactions:[{c:`+`,n:2}]},{id:`three`,kind:`icon`,label:`group · three`,preview:G([[12,8,3.4],[6.5,16,3.4],[17.5,16,3.4]])},{id:`row`,kind:`icon`,label:`group · row`,preview:G([[6,15,3],[12,11,4],[18,15,3]]),reactions:[{c:`🤔`,n:1}]}],q={render:()=>(0,R.jsx)(F,{})},J={render:()=>(0,R.jsx)(F,{startTab:`files`})},Y={render:()=>(0,R.jsx)(F,{withPlace:!1})},X={render:()=>(0,R.jsx)(F,{}),play:async({canvasElement:e})=>{let t=U(e),n=U(e.ownerDocument.body);await V.click(t.getAllByRole(`button`,{name:`React`})[1]),await V.click(U(await n.findByRole(`toolbar`,{name:`React`})).getByRole(`button`,{name:`Heart`})),await H(()=>z(t.getAllByRole(`button`,{name:`Heart, 1, yours`})).toHaveLength(1));for(let e of[`Reply`,`Copy`,`Delete`])await z(t.queryByRole(`button`,{name:e})).toBeNull();B.contextMenu(t.getByLabelText(`group · three`),{clientX:200,clientY:120});let r=await n.findByRole(`menu`);await z(U(r).queryByRole(`menuitem`,{name:`Send to chat`})).toBeNull(),await V.click(U(r).getByRole(`menuitem`,{name:`Use this`})),await H(()=>z(t.getByLabelText(`group · three, used`)).toBeInTheDocument()),B.contextMenu(t.getByLabelText(`group · marbles`),{clientX:120,clientY:120}),await V.click(U(await n.findByRole(`menu`)).getByRole(`menuitem`,{name:`Reply`})),await H(()=>z(t.getByRole(`button`,{name:`Take out group · marbles`})).toBeInTheDocument())}},Z={render:()=>(0,R.jsx)(I,{}),play:async({canvasElement:e})=>{let t=U(e),n=U(e.ownerDocument.body),r=async()=>(B.contextMenu(t.getByLabelText(`group · three`),{clientX:200,clientY:120}),U(await n.findByRole(`menu`)));await z((await r()).getAllByRole(`menuitem`).map(e=>e.textContent)).toEqual([`Reply`,`Copy`,`Delete`]),await V.click(n.getByRole(`menuitem`,{name:`Copy`})),await z(await t.findByText(`Copied group · three`)).toBeInTheDocument(),await H(()=>z(n.queryByRole(`menu`)).toBeNull()),await V.click((await r()).getByRole(`menuitem`,{name:`Reply`})),await z(await t.findByText(`Reply to group · three`)).toBeInTheDocument(),await H(()=>z(n.queryByRole(`menu`)).toBeNull()),await V.click((await r()).getByRole(`menuitem`,{name:`Delete`})),await z(await n.findByText(`Delete group · three?`)).toBeInTheDocument(),await z(t.getByLabelText(`group · three`)).toBeInTheDocument(),await V.click(n.getByRole(`button`,{name:`Keep`})),await H(()=>z(n.queryByText(`Delete group · three?`)).toBeNull()),await z(t.getByLabelText(`group · three`)).toBeInTheDocument(),await H(()=>z(n.queryByRole(`menu`)).toBeNull()),await V.click((await r()).getByRole(`menuitem`,{name:`Delete`})),await V.click(await n.findByRole(`button`,{name:`Delete`})),await H(()=>z(t.queryByLabelText(`group · three`)).toBeNull()),await z(t.getByLabelText(`group · marbles`)).toBeInTheDocument()}},Q=[`Playground`,`FilesTab`,`NoPlace`,`ReactUseReply`,`ReplyCopyDeleteOnTheMenu`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <Scene />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <Scene startTab="files" />
}`,...J.parameters?.docs?.source},description:{story:`The Files tab: everything made, newest first, right-click only.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <Scene withPlace={false} />
}`,...Y.parameters?.docs?.source},description:{story:`An app with no place for the thing: no Use this anywhere; a made thing is just a message.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <Scene />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getAllByRole('button', {
      name: 'React'
    })[1]!);
    await userEvent.click(within(await page.findByRole('toolbar', {
      name: 'React'
    })).getByRole('button', {
      name: 'Heart'
    }));
    await waitFor(() => expect(canvas.getAllByRole('button', {
      name: 'Heart, 1, yours'
    })).toHaveLength(1));
    // under a tile: its reactions and the add button, no row of tools
    for (const tool of ['Reply', 'Copy', 'Delete']) await expect(canvas.queryByRole('button', {
      name: tool
    })).toBeNull();
    fireEvent.contextMenu(canvas.getByLabelText('group · three'), {
      clientX: 200,
      clientY: 120
    });
    const menu = await page.findByRole('menu');
    await expect(within(menu).queryByRole('menuitem', {
      name: 'Send to chat'
    })).toBeNull();
    await userEvent.click(within(menu).getByRole('menuitem', {
      name: 'Use this'
    }));
    await waitFor(() => expect(canvas.getByLabelText('group · three, used')).toBeInTheDocument());
    fireEvent.contextMenu(canvas.getByLabelText('group · marbles'), {
      clientX: 120,
      clientY: 120
    });
    await userEvent.click(within(await page.findByRole('menu')).getByRole('menuitem', {
      name: 'Reply'
    }));
    await waitFor(() => expect(canvas.getByRole('button', {
      name: 'Take out group · marbles'
    })).toBeInTheDocument());
  }
}`,...X.parameters?.docs?.source},description:{story:`React with a heart; right-click, Use this: it shows a check; Reply, on the same menu, makes it the next reference.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <OwnMenu />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const menu = async () => {
      fireEvent.contextMenu(canvas.getByLabelText('group · three'), {
        clientX: 200,
        clientY: 120
      });
      return within(await page.findByRole('menu'));
    };
    await expect((await menu()).getAllByRole('menuitem').map(el => el.textContent)).toEqual(['Reply', 'Copy', 'Delete']);
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Copy'
    }));
    await expect(await canvas.findByText('Copied group · three')).toBeInTheDocument();
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull());
    await userEvent.click((await menu()).getByRole('menuitem', {
      name: 'Reply'
    }));
    await expect(await canvas.findByText('Reply to group · three')).toBeInTheDocument();
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull());
    // Delete asks first
    await userEvent.click((await menu()).getByRole('menuitem', {
      name: 'Delete'
    }));
    await expect(await page.findByText('Delete group · three?')).toBeInTheDocument();
    await expect(canvas.getByLabelText('group · three')).toBeInTheDocument();
    await userEvent.click(page.getByRole('button', {
      name: 'Keep'
    }));
    await waitFor(() => expect(page.queryByText('Delete group · three?')).toBeNull());
    await expect(canvas.getByLabelText('group · three')).toBeInTheDocument();
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull());
    await userEvent.click((await menu()).getByRole('menuitem', {
      name: 'Delete'
    }));
    await userEvent.click(await page.findByRole('button', {
      name: 'Delete'
    }));
    await waitFor(() => expect(canvas.queryByLabelText('group · three')).toBeNull());
    await expect(canvas.getByLabelText('group · marbles')).toBeInTheDocument();
  }
}`,...Z.parameters?.docs?.source},description:{story:"No `menu` passed: the right-click has Reply, Copy and Delete, made from `onReply`, `copy` and `onDelete`. Delete\nasks in a window first: Keep leaves the thing, Delete takes it away.",...Z.parameters?.docs?.description}}}})))()}$();export{J as FilesTab,Y as NoPlace,q as Playground,X as ReactUseReply,Z as ReplyCopyDeleteOnTheMenu,Q as __namedExportsOrder,W as default};