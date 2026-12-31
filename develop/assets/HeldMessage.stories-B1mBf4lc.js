import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{I as r,_t as i,w as a}from"./iframe-P1akJgzi.js";import{s as o}from"./heldLogic-ZZ3wc0CK.js";import{i as s,n as c,r as l,t as u}from"./HeldMessage-BMCq4-_c.js";import{a as d,i as f,n as p,o as m,r as h,t as g}from"./held-BXd1evX2.js";function _({message:e,mine:t,can:n=w,quoted:r,favourites:a,height:o=420,own:s}){let[c,d]=(0,v.useState)(null),[f,p]=(0,v.useState)(``),[m,h]=(0,v.useState)(e.reactions),g={...e,reactions:m};return(0,y.jsxs)(i,{style:{gap:6},children:[(0,y.jsx)(i,{className:`justify-end overflow-hidden rounded-card border border-overlay/[0.08] bg-background pb-4`,style:{width:420,maxWidth:`100%`,height:o},children:(0,y.jsx)(l,{message:g,mine:t,quoted:r,first:!0,last:!0,avatars:`line`,actions:`hold`,onHold:(e,t)=>d(t),held:!!c,onReact:(e,t)=>p(`Reacted: ${t}`)})}),(0,y.jsx)(i,{style:{minHeight:18},children:(0,y.jsx)(`span`,{style:{font:`12px system-ui`,color:`gray`},children:f})}),c?(0,y.jsx)(u,{message:g,mine:t,rect:c,quoted:r,favourites:a,can:n,more:s?.map(e=>({...e,onPress:()=>p(`Done: ${e.label}`)})),row:{onLinkPress:e=>p(`Link: ${e}`)},onClose:()=>d(null),onReact:e=>{p(`Reacted: ${e}`),h((t=[])=>[...t.filter(t=>t.emoji!==e),{emoji:e,count:1,mine:!0}])},onReply:()=>p(`Reply`),onCopy:()=>p(`Copied`),onDelete:()=>p(`Deleted`),onDeleteForMe:()=>p(`Deleted for me`),onDeleteForEveryone:()=>p(`Deleted for everyone`)}):null]})}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{v=t(n()),r(),c(),s(),m(),o(),y=a(),{expect:b,userEvent:x,waitFor:S,within:C}=__STORYBOOK_MODULE_TEST__,w={react:!0,reply:!0,forMe:!0,forEveryone:!0},T={title:`Chat/HeldMessage`,tags:[`use/conversation/chat`,`project/rkeychat`],component:u,parameters:{docs:{description:{component:"**A message that was held.** At rest a message is its words and, on its bottom right edge, the reactions it was given. A hold (a touch screen) or a plain click (a pointer) opens it: the page behind dimmed, the message where it was with its author over it, one line of emoji as a pill (seven, then a button for all of them with a search), then a small list: when it was posted, Reply, Copy, Details, Delete. Delete asks first, in the same list. Details is a whole page (`MessageDetails`). The lines an app adds (`more`: a file into another place, everything from this person) stand in that list before Delete, never as buttons on the message. One round button at the bottom left is the way back at every step, and so is Escape. Everything stays on the screen: a long message scrolls inside its own frame. `MessageList` and `Chat` show it by themselves (`actions=\"hold\"`, `features.tools: 'held'`). In these stories, click the message."}}}},E=[{key:`place`,label:`Put the file in a Space`,icon:`folder-solid`},{key:`person`,label:`Everything from this person`,icon:`user-solid`}],D=async(e,t)=>{let n=C(e.ownerDocument.body),r=C(e).getByText(t);return globalThis.matchMedia?.(`(pointer: coarse)`).matches?(await x.pointer({keys:`[MouseLeft>]`,target:r}),await new Promise(e=>setTimeout(e,500)),await x.pointer({keys:`[/MouseLeft]`,target:r})):await x.click(r),await n.findByTestId(`held-message`),n},O=e=>S(()=>b(C(e.ownerDocument.body).queryByTestId(`held-message`)).toBeNull()),k={render:()=>(0,y.jsx)(_,{message:g,can:{react:!0,reply:!0,forMe:!0}}),play:async({canvasElement:e})=>{let t=await D(e,/The drag bar now takes/);await b(C(t.getByTestId(`held-who`)).getByText(`Pear`)).toBeInTheDocument();let n=C(t.getByTestId(`held-emoji`));await b(n.getAllByRole(`button`)).toHaveLength(8),await b(n.getByRole(`button`,{name:`Heart`})).toHaveAttribute(`aria-pressed`,`true`),await b(t.getByTestId(`held-when`)).toHaveTextContent(/^Today .+ · worked 48 s$/);let r=C(t.getByTestId(`held-list`));await b(r.getAllByRole(`menuitem`).map(e=>e.getAttribute(`aria-label`))).toEqual([`Reply`,`Copy`,`Details`,`Delete`]);let i=e.ownerDocument.defaultView,a=t.getByTestId(`held-list`).getBoundingClientRect();await S(()=>b(a.bottom).toBeLessThanOrEqual(i.innerHeight)),await x.click(t.getByTestId(`held-quick-2`)),await O(e),await b(C(e).getByText(/^Reacted: /)).toBeInTheDocument()}},A={render:()=>(0,y.jsx)(_,{message:h,mine:!0,quoted:[d]}),play:async({canvasElement:e})=>{let t=await D(e,/Good catch/);await b(C(t.getByTestId(`held-who`)).getByText(`You`)).toBeInTheDocument(),await x.click(t.getByRole(`menuitem`,{name:`Delete`})),await b(t.getByTestId(`held-when`)).toHaveTextContent(`Delete this message?`),await b(t.queryByTestId(`held-emoji`)).toBeNull(),await x.click(t.getByRole(`menuitem`,{name:`Keep`})),await b(t.getByRole(`menuitem`,{name:`Reply`})).toBeInTheDocument(),await x.click(t.getByRole(`menuitem`,{name:`Delete`})),await x.click(t.getByRole(`menuitem`,{name:`For everyone`})),await O(e),await b(C(e).getByText(`Deleted for everyone`)).toBeInTheDocument()}},j={render:()=>(0,y.jsx)(_,{message:h,mine:!0,can:{react:!0,reply:!0,deleteOne:!0}}),play:async({canvasElement:e})=>{let t=await D(e,/Good catch/);await x.click(t.getByRole(`menuitem`,{name:`Delete`})),await b(t.getAllByRole(`menuitem`).map(e=>e.getAttribute(`aria-label`))).toEqual([`Delete`,`Keep`]),await x.click(t.getByRole(`menuitem`,{name:`Delete`})),await O(e),await b(C(e).getByText(`Deleted`)).toBeInTheDocument()}},M={render:()=>(0,y.jsx)(_,{message:d}),play:async({canvasElement:e})=>{let t=await D(e,/One thing/);await x.click(t.getByRole(`button`,{name:`More emoji`}));let n=C(await t.findByTestId(`held-emoji-all`));await b(t.queryByTestId(`held-list`)).toBeNull(),await b(n.getAllByRole(`menuitem`).length).toBeGreaterThan(100),await x.type(t.getByPlaceholderText(`Search emoji`),`pear`),await S(()=>b(n.getAllByRole(`menuitem`).length).toBeLessThan(10)),await x.click(n.getAllByRole(`menuitem`)[0]),await O(e),await b(C(e).getByText(/^Reacted: /)).toBeInTheDocument(),await b(C(e).getByRole(`toolbar`,{name:`Reactions`})).toBeInTheDocument()}},N={render:()=>(0,y.jsx)(_,{message:g}),play:async({canvasElement:e})=>{let t=await D(e,/The drag bar now takes/);await x.click(t.getByRole(`menuitem`,{name:`Details`})),await b(await t.findByTestId(`message-details`)).toBeInTheDocument(),await b(t.queryByTestId(`held-list`)).toBeNull(),await b(t.getByTestId(`message-details-steps`)).toHaveTextContent(`Thought for 48 s · 11 steps`),await x.click(t.getByRole(`button`,{name:`Back`})),await b(await t.findByTestId(`held-list`)).toBeInTheDocument(),await x.click(t.getByRole(`button`,{name:`More emoji`})),await x.keyboard(`{Escape}`),await b(await t.findByTestId(`held-list`)).toBeInTheDocument(),await x.keyboard(`{Escape}`),await O(e)}},P={render:()=>(0,y.jsx)(_,{message:h,mine:!0,quoted:[d],own:E}),play:async({canvasElement:e})=>{let t=await D(e,/Good catch/);await b(t.getAllByRole(`menuitem`).map(e=>e.getAttribute(`aria-label`))).toEqual([`Reply`,`Copy`,`Details`,`Put the file in a Space`,`Everything from this person`,`Delete`]);let n=t.getByTestId(`held-more-place`).getBoundingClientRect(),r=t.getByRole(`menuitem`,{name:`Copy`}).getBoundingClientRect();await b(Math.round(n.height)).toBe(Math.round(r.height)),await x.click(t.getByRole(`menuitem`,{name:`Delete`})),await b(t.queryByTestId(`held-more-place`)).toBeNull(),await b(t.queryByTestId(`held-more-person`)).toBeNull(),await x.click(t.getByRole(`menuitem`,{name:`Keep`})),await b(t.getByTestId(`held-more-person`)).toBeInTheDocument(),await x.click(t.getByTestId(`held-more-place`)),await O(e),await b(C(e).getByText(`Done: Put the file in a Space`)).toBeInTheDocument(),t=await D(e,/Good catch/),await x.click(t.getByRole(`button`,{name:`Back`})),await O(e),await b(C(e).getByText(`Done: Put the file in a Space`)).toBeInTheDocument()}},F={render:()=>(0,y.jsx)(_,{message:f,own:E}),play:async({canvasElement:e})=>{let t=await D(e,`Message removed`);await b(t.queryByTestId(`held-emoji`)).toBeNull(),await b(t.getAllByRole(`menuitem`).map(e=>e.getAttribute(`aria-label`))).toEqual([`Reply`]),await x.click(t.getByRole(`button`,{name:`Back`})),await O(e)}},I={render:()=>(0,y.jsx)(_,{message:p,height:640}),play:async({canvasElement:e})=>{let t=await D(e,/^Paragraph 28 /),n=e.ownerDocument.defaultView;await S(()=>{let e=t.getByTestId(`held-list`).getBoundingClientRect(),r=t.getByTestId(`held-who`).getBoundingClientRect(),i=t.getByTestId(`held-back`).getBoundingClientRect();b(r.top).toBeGreaterThanOrEqual(0),b(e.bottom).toBeLessThanOrEqual(Math.min(n.innerHeight,i.top))});let r=t.getByTestId(`held-words`);await b(r.scrollHeight).toBeGreaterThan(r.clientHeight)}},L={render:()=>(0,y.jsx)(_,{message:g}),play:async({canvasElement:e})=>{let t=C(e);await x.click(t.getByText(`the handle's story`)),await b(C(e.ownerDocument.body).queryByTestId(`held-message`)).toBeNull()}},R=[`Playground`,`Mine`,`OneKindOfDelete`,`EveryEmoji`,`DetailsAndBack`,`OwnLines`,`Removed`,`Long`,`ALink`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <Stage message={ANSWER} can={{
    react: true,
    reply: true,
    forMe: true
  }} />,
  play: async ({
    canvasElement
  }) => {
    const page = await open(canvasElement, /The drag bar now takes/);
    await expect(within(page.getByTestId('held-who')).getByText('Pear')).toBeInTheDocument();
    const pill = within(page.getByTestId('held-emoji'));
    await expect(pill.getAllByRole('button')).toHaveLength(8); // seven, and "More emoji"
    await expect(pill.getByRole('button', {
      name: 'Heart'
    })).toHaveAttribute('aria-pressed', 'true'); // mine
    await expect(page.getByTestId('held-when')).toHaveTextContent(/^Today .+ · worked 48 s$/);
    const list = within(page.getByTestId('held-list'));
    await expect(list.getAllByRole('menuitem').map(el => el.getAttribute('aria-label'))).toEqual(['Reply', 'Copy', 'Details', 'Delete']);
    // all of it on the screen
    const win = canvasElement.ownerDocument.defaultView!;
    const box = page.getByTestId('held-list').getBoundingClientRect();
    await waitFor(() => expect(box.bottom).toBeLessThanOrEqual(win.innerHeight));
    await userEvent.click(page.getByTestId('held-quick-2'));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText(/^Reacted: /)).toBeInTheDocument();
  }
}`,...k.parameters?.docs?.source},description:{story:`An agent's answer: its author over it, seven emoji and the button for the rest, the time and how long it worked.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <Stage message={MINE} mine quoted={[THEIRS]} />,
  play: async ({
    canvasElement
  }) => {
    const page = await open(canvasElement, /Good catch/);
    await expect(within(page.getByTestId('held-who')).getByText('You')).toBeInTheDocument();
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await expect(page.getByTestId('held-when')).toHaveTextContent('Delete this message?');
    await expect(page.queryByTestId('held-emoji')).toBeNull();
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Keep'
    }));
    await expect(page.getByRole('menuitem', {
      name: 'Reply'
    })).toBeInTheDocument();
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await userEvent.click(page.getByRole('menuitem', {
      name: 'For everyone'
    }));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText('Deleted for everyone')).toBeInTheDocument();
  }
}`,...A.parameters?.docs?.source},description:{story:`Mine: on its right edge, "You" over it. Delete asks in the same list: for me, for everyone, or keep it.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <Stage message={MINE} mine can={{
    react: true,
    reply: true,
    deleteOne: true
  }} />,
  play: async ({
    canvasElement
  }) => {
    const page = await open(canvasElement, /Good catch/);
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await expect(page.getAllByRole('menuitem').map(el => el.getAttribute('aria-label'))).toEqual(['Delete', 'Keep']);
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText('Deleted')).toBeInTheDocument();
  }
}`,...j.parameters?.docs?.source},description:{story:'One kind of delete (`can.deleteOne`): asked once, "Delete" or "Keep".',...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <Stage message={THEIRS} />,
  play: async ({
    canvasElement
  }) => {
    const page = await open(canvasElement, /One thing/);
    await userEvent.click(page.getByRole('button', {
      name: 'More emoji'
    }));
    const all = within(await page.findByTestId('held-emoji-all'));
    await expect(page.queryByTestId('held-list')).toBeNull();
    await expect(all.getAllByRole('menuitem').length).toBeGreaterThan(100);
    await userEvent.type(page.getByPlaceholderText('Search emoji'), 'pear');
    await waitFor(() => expect(all.getAllByRole('menuitem').length).toBeLessThan(10));
    await userEvent.click(all.getAllByRole('menuitem')[0]!);
    await closed(canvasElement);
    await expect(within(canvasElement).getByText(/^Reacted: /)).toBeInTheDocument();
    // the one given rests on the message's bottom right edge
    await expect(within(canvasElement).getByRole('toolbar', {
      name: 'Reactions'
    })).toBeInTheDocument();
  }
}`,...M.parameters?.docs?.source},description:{story:`The whole emoji list: it scrolls, a search under it. It takes the place of the small list while it is open.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <Stage message={ANSWER} />,
  play: async ({
    canvasElement
  }) => {
    const page = await open(canvasElement, /The drag bar now takes/);
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Details'
    }));
    await expect(await page.findByTestId('message-details')).toBeInTheDocument();
    await expect(page.queryByTestId('held-list')).toBeNull();
    await expect(page.getByTestId('message-details-steps')).toHaveTextContent('Thought for 48 s · 11 steps');
    await userEvent.click(page.getByRole('button', {
      name: 'Back'
    }));
    await expect(await page.findByTestId('held-list')).toBeInTheDocument();
    await userEvent.click(page.getByRole('button', {
      name: 'More emoji'
    }));
    await userEvent.keyboard('{Escape}');
    await expect(await page.findByTestId('held-list')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await closed(canvasElement);
  }
}`,...N.parameters?.docs?.source},description:{story:`Details is a whole page; the way back returns to the held message, then to the conversation. Escape does too.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <Stage message={MINE} mine quoted={[THEIRS]} own={OWN} />,
  play: async ({
    canvasElement
  }) => {
    let page = await open(canvasElement, /Good catch/);
    const names = () => page.getAllByRole('menuitem').map(el => el.getAttribute('aria-label'));
    await expect(names()).toEqual(['Reply', 'Copy', 'Details', 'Put the file in a Space', 'Everything from this person', 'Delete']);
    // as tall as the list's own lines
    const mine = page.getByTestId('held-more-place').getBoundingClientRect();
    const theirs = page.getByRole('menuitem', {
      name: 'Copy'
    }).getBoundingClientRect();
    await expect(Math.round(mine.height)).toBe(Math.round(theirs.height));
    // the list asks about a delete: the app's lines step aside, and come back with Keep
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Delete'
    }));
    await expect(page.queryByTestId('held-more-place')).toBeNull();
    await expect(page.queryByTestId('held-more-person')).toBeNull();
    await userEvent.click(page.getByRole('menuitem', {
      name: 'Keep'
    }));
    await expect(page.getByTestId('held-more-person')).toBeInTheDocument();
    // a press closes the held message, then does the thing
    await userEvent.click(page.getByTestId('held-more-place'));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText('Done: Put the file in a Space')).toBeInTheDocument();
    page = await open(canvasElement, /Good catch/);
    await userEvent.click(page.getByRole('button', {
      name: 'Back'
    }));
    await closed(canvasElement);
    await expect(within(canvasElement).getByText('Done: Put the file in a Space')).toBeInTheDocument();
  }
}`,...P.parameters?.docs?.source},description:{story:"The app's own lines (`more`): after Copy and Details and before Delete, drawn as the list's own. A press closes the\nheld message first, then does the thing. They are not there while the list asks about a delete.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <Stage message={REMOVED} own={OWN} />,
  play: async ({
    canvasElement
  }) => {
    const page = await open(canvasElement, 'Message removed');
    await expect(page.queryByTestId('held-emoji')).toBeNull();
    await expect(page.getAllByRole('menuitem').map(el => el.getAttribute('aria-label'))).toEqual(['Reply']);
    await userEvent.click(page.getByRole('button', {
      name: 'Back'
    }));
    await closed(canvasElement);
  }
}`,...F.parameters?.docs?.source},description:{story:`A message removed keeps Reply only: no emoji, nothing to copy, no page, and none of the app's own lines.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <Stage message={LONG} height={640} />,
  play: async ({
    canvasElement
  }) => {
    const page = await open(canvasElement, /^Paragraph 28 /);
    const win = canvasElement.ownerDocument.defaultView!;
    await waitFor(() => {
      const list = page.getByTestId('held-list').getBoundingClientRect();
      const who = page.getByTestId('held-who').getBoundingClientRect();
      const back = page.getByTestId('held-back').getBoundingClientRect();
      expect(who.top).toBeGreaterThanOrEqual(0);
      expect(list.bottom).toBeLessThanOrEqual(Math.min(win.innerHeight, back.top));
    });
    const words = page.getByTestId('held-words');
    await expect(words.scrollHeight).toBeGreaterThan(words.clientHeight);
  }
}`,...I.parameters?.docs?.source},description:{story:`Longer than the screen: the message scrolls inside its own frame; the emoji and the list stay under it.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <Stage message={ANSWER} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText("the handle's story"));
    await expect(within(canvasElement.ownerDocument.body).queryByTestId('held-message')).toBeNull();
  }
}`,...L.parameters?.docs?.source},description:{story:`A press on a link in a message opens the link, not the message.`,...L.parameters?.docs?.description}}}})))()}z();export{L as ALink,N as DetailsAndBack,M as EveryEmoji,I as Long,A as Mine,j as OneKindOfDelete,P as OwnLines,k as Playground,F as Removed,R as __namedExportsOrder,T as default};