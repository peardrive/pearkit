import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-DZeHDcwB.js";import{I as a,_t as o,w as s}from"./iframe-P1akJgzi.js";import{a as c,d as l}from"./reactionsLogic-3on8P2jo.js";import{n as u,r as d,t as f}from"./EmojiPill-Be15JiW6.js";function p(e){let[t,n]=(0,m.useState)(!1),[r,a]=(0,m.useState)([`+`]),s=e=>{a(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),n(!1)};return(0,h.jsxs)(o,{style:{alignItems:`flex-start`,gap:10,padding:12,minHeight:320},children:[t?(0,h.jsx)(f,{favourites:e.favourites,onPick:s,testIDPrefix:`demo`}):(0,h.jsx)(u,{...e,gave:e=>r.includes(l(e)),onPick:s,onMore:()=>n(!0),testIDPrefix:`demo`}),(0,h.jsx)(i,{variant:`caption`,tone:`muted`,children:r.length?`Given: ${r.join(` `)}`:`Nothing given.`})]})}var m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{m=t(n()),a(),r(),d(),c(),h=s(),{expect:g,fn:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`EmojiReactions/EmojiPill`,tags:[`use/conversation/reactions`,`use/conversation/chat`,`project/rkeychat`],component:u,parameters:{docs:{description:{component:"**The emoji pill**, the one every place reacts with: one rounded line in glass, seven emoji (the person's own first, `favourites`, then the standard set), the ones this person already gave lit gold (`gave`), and at its end the `emoji-add` button. That button asks for **every emoji** (`EmojiEvery`): eight to a line, scrolling, in the same glass, with a search under it, shown in the pill's place. A heart is always sent as `'+'`. `ReactionBox` (the add button's box) and `HeldMessage` (a held chat message) show both by themselves. These two are exported for a place that draws its own surface; a place that only needs reactions uses `EmojiReactions`."}}},args:{favourites:[`🎉`,`👀`],cell:36,onPick:_(),onMore:_()},argTypes:{cell:{control:{type:`range`,min:30,max:48,step:2}}}},x={render:e=>(0,h.jsx)(o,{style:{alignItems:`flex-start`,padding:12},children:(0,h.jsx)(u,{...e,testIDPrefix:`demo`})})},S={render:e=>(0,h.jsx)(p,{favourites:e.favourites,cell:e.cell}),play:async({canvasElement:e})=>{let t=y(e),n=y(t.getByRole(`toolbar`,{name:`React`}));await g(n.getAllByRole(`button`)).toHaveLength(8),await g(n.getAllByRole(`button`)[0]).toHaveAccessibleName(`🎉`),await g(n.getByRole(`button`,{name:`Heart`})).toHaveAttribute(`aria-pressed`,`true`),await v.click(n.getByRole(`button`,{name:`More emoji`}));let r=y(await t.findByTestId(`demo-emoji-all`));await g(t.queryByTestId(`demo-emoji`)).toBeNull(),await v.type(r.getByPlaceholderText(`Search emoji`),`no such thing`),await g(r.getByText(`Nothing called "no such thing".`)).toBeInTheDocument(),await v.clear(r.getByPlaceholderText(`Search emoji`)),await v.type(r.getByPlaceholderText(`Search emoji`),`heart`),await v.click(r.getAllByRole(`menuitem`,{name:`Heart`})[0]),await g(await t.findByText(`Nothing given.`)).toBeInTheDocument(),await g(t.getByRole(`button`,{name:`Heart`})).toHaveAttribute(`aria-pressed`,`false`)}},C={render:e=>(0,h.jsx)(o,{style:{alignItems:`flex-start`,padding:12},children:(0,h.jsx)(f,{favourites:e.favourites,onPick:e.onPick,testIDPrefix:`demo`})}),play:async({args:e,canvasElement:t})=>{let n=y(t).getAllByRole(`menuitem`);await g(n[0]).toHaveAccessibleName(`🎉`);let r=n[0].getBoundingClientRect().top;await g(n.filter(e=>e.getBoundingClientRect().top===r)).toHaveLength(8),await v.click(n[1]),await g(e.onPick).toHaveBeenCalledWith(`👀`)}},w={render:e=>(0,h.jsxs)(o,{style:{alignItems:`flex-start`,gap:12,padding:12},children:[(0,h.jsx)(u,{favourites:e.favourites,onPick:e.onPick,onMore:e.onMore,cell:32}),(0,h.jsx)(u,{favourites:e.favourites,onPick:e.onPick,onMore:e.onMore,cell:44}),(0,h.jsx)(u,{favourites:e.favourites,onPick:e.onPick})]})},T=[`Playground`,`PillThenEvery`,`Every`,`Sizes`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <View style={{
    alignItems: 'flex-start',
    padding: 12
  }}>
      <EmojiPill {...args} testIDPrefix="demo" />
    </View>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <Both favourites={args.favourites} cell={args.cell} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const pill = within(canvas.getByRole('toolbar', {
      name: 'React'
    }));
    await expect(pill.getAllByRole('button')).toHaveLength(8); // seven, and "More emoji"
    await expect(pill.getAllByRole('button')[0]).toHaveAccessibleName('🎉'); // the person's own first
    await expect(pill.getByRole('button', {
      name: 'Heart'
    })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(pill.getByRole('button', {
      name: 'More emoji'
    }));
    const all = within(await canvas.findByTestId('demo-emoji-all'));
    await expect(canvas.queryByTestId('demo-emoji')).toBeNull();
    await userEvent.type(all.getByPlaceholderText('Search emoji'), 'no such thing');
    await expect(all.getByText('Nothing called "no such thing".')).toBeInTheDocument();
    await userEvent.clear(all.getByPlaceholderText('Search emoji'));
    await userEvent.type(all.getByPlaceholderText('Search emoji'), 'heart');
    await userEvent.click(all.getAllByRole('menuitem', {
      name: 'Heart'
    })[0]!);
    // a heart, however it is spelled, is the like: mine was taken back
    await expect(await canvas.findByText('Nothing given.')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Heart'
    })).toHaveAttribute('aria-pressed', 'false');
  }
}`,...S.parameters?.docs?.source},description:{story:`The pill, then every emoji in its place: a pick from either gives the emoji, and the one given is lit gold.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <View style={{
    alignItems: 'flex-start',
    padding: 12
  }}>
      <EmojiEvery favourites={args.favourites} onPick={args.onPick} testIDPrefix="demo" />
    </View>,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const cells = canvas.getAllByRole('menuitem');
    await expect(cells[0]).toHaveAccessibleName('🎉');
    // eight to a line
    const top = cells[0]!.getBoundingClientRect().top;
    await expect(cells.filter(c => c.getBoundingClientRect().top === top)).toHaveLength(8);
    await userEvent.click(cells[1]!);
    await expect(args.onPick).toHaveBeenCalledWith('👀');
  }
}`,...C.parameters?.docs?.source},description:{story:`Every emoji alone: eight to a line, the person's own first, a search under it.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <View style={{
    alignItems: 'flex-start',
    gap: 12,
    padding: 12
  }}>
      <EmojiPill favourites={args.favourites} onPick={args.onPick} onMore={args.onMore} cell={32} />
      <EmojiPill favourites={args.favourites} onPick={args.onPick} onMore={args.onMore} cell={44} />
      <EmojiPill favourites={args.favourites} onPick={args.onPick} />
    </View>
}`,...w.parameters?.docs?.source},description:{story:`A larger cell, as a held chat message uses on a wide screen, and a pill with no button for the rest.`,...w.parameters?.docs?.description}}}})))()}E();export{C as Every,S as PillThenEvery,x as Playground,w as Sizes,T as __namedExportsOrder,b as default};