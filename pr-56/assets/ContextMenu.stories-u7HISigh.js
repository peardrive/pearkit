import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-OnYYw80f.js";import{r as a,t as o}from"./Icon-DlhOpaR2.js";import{I as s,ht as c,w as l}from"./iframe-C0v0zRPX.js";import{i as u,n as d,t as f}from"./ContextMenu-DmXOoOSz.js";function p({withUse:e=!1}){let[t,n]=(0,m.useState)([]),[r,a]=(0,m.useState)(`Right-click a thing.`);return(0,h.jsxs)(c,{style:{gap:16,padding:8},children:[(0,h.jsx)(c,{style:{flexDirection:`row`,gap:12},children:S.map(r=>(0,h.jsxs)(f,{accessibilityLabel:r.label,held:t.includes(r.id),onDoublePress:()=>a(`Shown in place: ${r.label}`),items:()=>u({onRefer:()=>{n(e=>e.includes(r.id)?e:[...e,r.id]),a(`Sent to chat: ${r.label}`)},onShow:()=>a(`Shown in place: ${r.label}`),onUse:e?()=>a(`Used: ${r.label}`):void 0,onCopy:()=>a(`Copied: ${r.label}`),copyLabel:`Copy name`}),style:{width:96,alignItems:`center`,gap:6,padding:10},children:[(0,h.jsx)(o,{name:r.icon,size:28}),(0,h.jsx)(i,{variant:`caption`,tone:`muted`,numberOfLines:1,children:r.label})]},r.id))}),(0,h.jsxs)(c,{style:{gap:4},children:[(0,h.jsx)(i,{variant:`caption`,children:r}),t.length?(0,h.jsxs)(i,{variant:`caption`,tone:`muted`,children:[`Waiting above the field: `,t.join(`, `),`. Its outline stays until it is sent or taken out.`]}):null,t.length?(0,h.jsx)(i,{variant:`caption`,tone:`primary-text`,onPress:()=>n([]),children:`Send the message`}):null]}),(0,h.jsxs)(c,{style:{maxWidth:360},children:[(0,h.jsx)(i,{variant:`overline`,children:`Inside the chat`}),(0,h.jsxs)(c,{className:`rounded-2xl bg-pane px-3 py-2`,style:{flexDirection:`row`,flexWrap:`wrap`},children:[(0,h.jsx)(i,{children:`Four solid circles, `}),(0,h.jsx)(f,{radius:3,accessibilityLabel:`settled like marbles`,items:u({where:`chat`,onRefer:()=>a(`Replying to: settled like marbles`),onCopy:()=>a(`Copied the words`)}),children:(0,h.jsx)(i,{children:`settled like marbles`})}),(0,h.jsx)(i,{children:`, so the group reads as people.`})]})]})]})}var m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{m=t(n()),s(),r(),a(),d(),h=l(),{expect:g,fireEvent:_,userEvent:v,waitFor:y,within:b}=__STORYBOOK_MODULE_TEST__,x={title:`ContextMenu`,tags:[`use/conversation/chat`,`use/forms/choice`,`project/studio`],component:f,parameters:{docs:{description:{component:"A right-click menu that fits the thing clicked (\"reply to anything\"). Wrap the thing and give it its items: `referenceItems` makes the standard ones, **Send to chat** (an arrow pointing right) outside a chat, **Reply** inside one, **Show in place**, and **Use this** only when the app has a place for the thing, then Copy and the app's own items after a line. A long press opens it on a phone, the Menu key or Shift+F10 from the keyboard. The thing keeps a clear outline while the menu is open, and after, while `held` (it waits above the chat's field). A double click goes to the thing."}}}},S=[{id:`group`,label:`group`,icon:`users-three-solid`},{id:`heart`,label:`heart-bold`,icon:`heart-solid`},{id:`budget`,label:`budget-2027.csv`,icon:`document-solid`}],C={render:()=>(0,h.jsx)(p,{})},w={render:()=>(0,h.jsx)(p,{withUse:!0})},T={render:()=>(0,h.jsx)(p,{}),play:async({canvasElement:e})=>{let t=b(e),n=b(e.ownerDocument.body),r=t.getByLabelText(`group`);_.contextMenu(r,{clientX:40,clientY:40});let i=await n.findByRole(`menu`);await g(b(i).queryByRole(`menuitem`,{name:`Use this`})).toBeNull(),await v.click(b(i).getByRole(`menuitem`,{name:`Send to chat`})),await y(()=>g(n.queryByRole(`menu`)).toBeNull()),await g(t.getByText(`Sent to chat: group`)).toBeInTheDocument(),_.dblClick(r),await g(t.getByText(`Shown in place: group`)).toBeInTheDocument()}},E=[`Playground`,`WithUse`,`SendToChat`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <Scene />
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <Scene withUse />
}`,...w.parameters?.docs?.source},description:{story:`An app with a place for the thing (Studio's proposals, Pearcast's timeline) adds Use this.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <Scene />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const group = canvas.getByLabelText('group');
    fireEvent.contextMenu(group, {
      clientX: 40,
      clientY: 40
    });
    const menu = await page.findByRole('menu');
    await expect(within(menu).queryByRole('menuitem', {
      name: 'Use this'
    })).toBeNull();
    await userEvent.click(within(menu).getByRole('menuitem', {
      name: 'Send to chat'
    }));
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull());
    await expect(canvas.getByText('Sent to chat: group')).toBeInTheDocument();
    fireEvent.dblClick(group);
    await expect(canvas.getByText('Shown in place: group')).toBeInTheDocument();
  }
}`,...T.parameters?.docs?.source},description:{story:`Right-click, Send to chat: the thing stays outlined; a double click shows it in place.`,...T.parameters?.docs?.description}}}})))()}D();export{C as Playground,T as SendToChat,w as WithUse,E as __namedExportsOrder,x as default};