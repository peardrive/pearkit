import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-BSGUfKTk.js";import{n as a,t as o}from"./Icon-BudaRfUT.js";import{ct as s,k as c,w as l}from"./iframe-CuJbYd_b.js";import{a as u,o as d}from"./EmojiPicker-MbWCbQ31.js";import{c as f,i as p,u as m}from"./reactionsLogic-CZGuhBlb.js";import{n as h,t as g}from"./EmojiReactions-D7Xd5czI.js";function _(e){let{start:t=T,...n}=e,[r,a]=(0,v.useState)(t),[o,c]=(0,v.useState)([]),[l,u]=(0,v.useState)(``);return(0,y.jsxs)(s,{style:{gap:12,paddingTop:90,minHeight:200},children:[(0,y.jsx)(g,{...n,reactions:r,recent:o,onToggle:e=>{a(t=>m(t,e)),c(t=>d(t,f(e),8)),u(e)}}),(0,y.jsx)(i,{variant:`caption`,tone:`muted`,children:l?`Sent: ${l}`:`Nothing sent yet.`})]})}var v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{v=t(n()),c(),u(),r(),a(),h(),p(),y=l(),{expect:b,userEvent:x,waitFor:S,within:C}=__STORYBOOK_MODULE_TEST__,w={title:`EmojiReactions`,tags:[`use/conversation/reactions`,`use/conversation/chat`,`project/studio`,`project/peardrive`],component:g,parameters:{docs:{description:{component:"**Emoji reactions**, the one way every app does them (PearDrive's reaction tool, made a Pearkit piece). **The row:** each emoji given, with its count, yours lit gold; a chip gives that emoji or takes yours back. **The add button** (a filled smiley with a small plus, `emoji-add`) is a toggle: a press opens the box, a press again or a press anywhere else closes it, and nothing is added unless an emoji is picked. **The box** is a pill of the person's 6 to 8 most recent or most used (`recent`, kept by the app), filled from the standard set (heart, laughing, thinking, fire, thumbs up, thumbs down, surprised, sad), with **more** at its right end for the full emoji list. A pick sends it and closes the box; Escape closes it. **The heart is the like:** stored and sent as `'+'`; a heart emoji that came another way is counted with it. Each emoji is given on its own, so a person can give several. Emoji appear only here, as reaction content: never as an icon, a button or a label. The pieces are there one by one for an app that places them apart: `ReactionRow`, `ReactionAddButton`, `ReactionBox`."}}},args:{size:`md`,align:`left`,add:!0,more:!0,pillCount:8},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`]},align:{control:`inline-radio`,options:[`left`,`right`]},pillCount:{control:{type:`range`,min:6,max:8,step:1}}}},T=[{c:`+`,n:4,me:!0},{c:`😂`,n:2},{c:`🔥`,n:1},{c:`❤️`,n:1}],E={render:e=>(0,y.jsx)(_,{...e})},D={render:e=>(0,y.jsxs)(s,{style:{paddingTop:90,gap:6,maxWidth:420},children:[(0,y.jsx)(s,{className:`self-start rounded-2xl bg-pane px-3 py-2`,children:(0,y.jsx)(i,{children:`The new cut is up, have a look when you can.`})}),(0,y.jsx)(_,{...e,start:T,size:`sm`})]})},O={render:e=>(0,y.jsx)(_,{...e,start:[]})},k={render:e=>(0,y.jsx)(_,{...e,start:[{c:`🔥`,n:2}]}),play:async({canvasElement:e})=>{let t=C(e),n=C(e.ownerDocument.body);await x.click(t.getByRole(`button`,{name:`React`}));let r=await n.findByRole(`menu`,{name:`React`});await x.click(C(r).getByRole(`menuitem`,{name:`Heart`})),await S(()=>b(n.queryByRole(`menu`,{name:`React`})).toBeNull()),await b(t.getByText(`Sent: +`)).toBeInTheDocument(),await b(t.getByRole(`button`,{name:`Heart, 1, yours`})).toBeInTheDocument(),await x.click(t.getByRole(`button`,{name:`Heart, 1, yours`})),await S(()=>b(t.queryByRole(`button`,{name:/^Heart/})).toBeNull())}},A={render:()=>(0,y.jsxs)(s,{style:{flexDirection:`row`,gap:24,alignItems:`center`},children:[(0,y.jsx)(o,{name:`emoji-add`,solid:!0,emboss:!0,size:28}),(0,y.jsx)(o,{name:`emoji`,solid:!0,emboss:!0,size:28}),(0,y.jsx)(o,{name:`emoji-add`,size:28}),(0,y.jsx)(o,{name:`emoji`,size:28})]})},j=[`Playground`,`UnderAMessage`,`NoneYet`,`PickOne`,`TheIcons`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => <Live {...args} />
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <View style={{
    paddingTop: 90,
    gap: 6,
    maxWidth: 420
  }}>
      <View className="self-start rounded-2xl bg-pane px-3 py-2">
        <Text>The new cut is up, have a look when you can.</Text>
      </View>
      <Live {...args} start={GIVEN} size="sm" />
    </View>
}`,...D.parameters?.docs?.source},description:{story:`Under a message: the row, and the button to add one.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <Live {...args} start={[]} />
}`,...O.parameters?.docs?.source},description:{story:`Nobody has reacted yet: only the add button.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => <Live {...args} start={[{
    c: '🔥',
    n: 2
  }]} />,
  // emoji-ok: reaction content
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: 'React'
    }));
    const box = await page.findByRole('menu', {
      name: 'React'
    });
    await userEvent.click(within(box).getByRole('menuitem', {
      name: 'Heart'
    }));
    await waitFor(() => expect(page.queryByRole('menu', {
      name: 'React'
    })).toBeNull());
    await expect(canvas.getByText('Sent: +')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Heart, 1, yours'
    })).toBeInTheDocument();
    // The chip takes it back.
    await userEvent.click(canvas.getByRole('button', {
      name: 'Heart, 1, yours'
    }));
    await waitFor(() => expect(canvas.queryByRole('button', {
      name: /^Heart/
    })).toBeNull());
  }
}`,...k.parameters?.docs?.source},description:{story:`The add button opens the pill, a pick gives the emoji and closes it, a press again closes it.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    flexDirection: 'row',
    gap: 24,
    alignItems: 'center'
  }}>
      <Icon name="emoji-add" solid emboss size={28} />
      <Icon name="emoji" solid emboss size={28} />
      <Icon name="emoji-add" size={28} />
      <Icon name="emoji" size={28} />
    </View>
}`,...A.parameters?.docs?.source},description:{story:`The new icons: the add button's smiley with a plus, and the plain smiley for a composer's emoji button.`,...A.parameters?.docs?.description}}}})))()}M();export{O as NoneYet,k as PickOne,E as Playground,A as TheIcons,D as UnderAMessage,j as __namedExportsOrder,w as default};