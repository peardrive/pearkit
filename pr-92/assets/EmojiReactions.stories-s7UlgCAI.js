import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-DZeHDcwB.js";import{r as a,t as o}from"./Icon-CkNjggYd.js";import{I as s,_t as c,w as l}from"./iframe-P1akJgzi.js";import{i as u,r as d}from"./emoji-WeVVYoAQ.js";import{a as f,d as p,p as m}from"./reactionsLogic-3on8P2jo.js";import{n as h,t as g}from"./EmojiReactions-CtOolmgU.js";function _(e){let{start:t=T,...n}=e,[r,a]=(0,v.useState)(t),[o,s]=(0,v.useState)([]),[l,d]=(0,v.useState)(``);return(0,y.jsxs)(c,{style:{gap:12,paddingTop:90,minHeight:200},children:[(0,y.jsx)(g,{...n,reactions:r,recent:o,onToggle:e=>{a(t=>m(t,e)),s(t=>u(t,p(e),8)),d(e)}}),(0,y.jsx)(i,{variant:`caption`,tone:`muted`,children:l?`Sent: ${l}`:`Nothing sent yet.`})]})}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{v=t(n()),s(),d(),r(),a(),h(),f(),y=l(),{expect:b,userEvent:x,waitFor:S,within:C}=__STORYBOOK_MODULE_TEST__,w={title:`EmojiReactions`,tags:[`use/conversation/reactions`,`use/conversation/chat`,`project/studio`,`project/peardrive`],component:g,parameters:{docs:{description:{component:"**Emoji reactions**, the one way every app does them, under anything a person can react to: a chat message, a comment, a post, a file. **The row:** each emoji given, with its count, yours lit gold; a chip gives that emoji or takes yours back. **The add button** (a filled smiley with a small plus, `emoji-add`) is a toggle: a press opens the box, a press again or a press anywhere else closes it, and nothing is added unless an emoji is picked. **The box is the one emoji pill** (`EmojiPill`, the same one a held chat message shows): seven emoji, the person's most recent or most used first (`recent`, kept by the app), then the standard set (heart, laughing, thinking, fire, thumbs up, thumbs down, surprised); the ones already given by this person are lit gold. **Its last button** shows every emoji with a search (`EmojiEvery`) in the pill's place, inside the window and above the keyboard. A pick sends it and closes the box; a press outside or Escape steps back, from every emoji to the pill, from the pill to closed. **Sizes:** `sm` and `md` for a pointer, `lg` on a touch screen. **The heart is the like:** stored and sent as `'+'`; a heart emoji that came another way is counted with it. Each emoji is given on its own, so a person can give several. Emoji appear only here, as reaction content: never as an icon, a button or a label. The pieces are there one by one for an app that places them apart: `ReactionRow`, `ReactionAddButton`, `ReactionBox`, `EmojiPill`, `EmojiEvery`. Under a post or a file the bar is `SocialBar`, which holds these reactions between Comment and Share."}}},args:{size:`md`,align:`left`,add:!0,more:!0},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},align:{control:`inline-radio`,options:[`left`,`right`]},pillCount:{table:{disable:!0}}}},T=[{c:`+`,n:4,me:!0},{c:`😂`,n:2},{c:`🔥`,n:1},{c:`❤️`,n:1}],E={render:e=>(0,y.jsx)(_,{...e})},D={render:e=>(0,y.jsxs)(c,{style:{paddingTop:90,gap:6,maxWidth:420},children:[(0,y.jsx)(c,{className:`self-start rounded-2xl bg-pane px-3 py-2`,children:(0,y.jsx)(i,{children:`The new cut is up, have a look when you can.`})}),(0,y.jsx)(_,{...e,start:T,size:`sm`})]})},O={render:e=>(0,y.jsx)(_,{...e,start:[]})},k={render:e=>(0,y.jsx)(_,{...e,start:[{c:`🔥`,n:2}]}),play:async({canvasElement:e})=>{let t=C(e),n=C(e.ownerDocument.body);await x.click(t.getByRole(`button`,{name:`React`}));let r=await n.findByRole(`toolbar`,{name:`React`});await b(C(r).getAllByRole(`button`)).toHaveLength(8),await b(C(r).getByRole(`button`,{name:`🔥`})).toHaveAttribute(`aria-pressed`,`false`),await x.click(C(r).getByRole(`button`,{name:`Heart`})),await S(()=>b(n.queryByRole(`toolbar`,{name:`React`})).toBeNull()),await b(t.getByText(`Sent: +`)).toBeInTheDocument(),await b(t.getByRole(`button`,{name:`Heart, 1, yours`})).toBeInTheDocument(),await x.click(t.getByRole(`button`,{name:`Heart, 1, yours`})),await S(()=>b(t.queryByRole(`button`,{name:/^Heart/})).toBeNull())}},A={render:e=>(0,y.jsx)(_,{...e,start:[{c:`+`,n:3,me:!0}]}),play:async({canvasElement:e})=>{let t=C(e),n=C(e.ownerDocument.body),r=e.ownerDocument.defaultView;await x.click(t.getByRole(`button`,{name:`React`}));let i=await n.findByTestId(`reaction-emoji`);await b(C(i).getByRole(`button`,{name:`Heart`})).toHaveAttribute(`aria-pressed`,`true`),await x.click(C(i).getByRole(`button`,{name:`More emoji`}));let a=await n.findByTestId(`reaction-emoji-all`);await b(n.queryByTestId(`reaction-emoji`)).toBeNull(),await S(()=>{let e=a.getBoundingClientRect();b(e.left).toBeGreaterThanOrEqual(0),b(e.top).toBeGreaterThanOrEqual(0),b(e.right).toBeLessThanOrEqual(r.innerWidth),b(e.bottom).toBeLessThanOrEqual(r.innerHeight)}),await x.keyboard(`{Escape}`),await b(await n.findByTestId(`reaction-emoji`)).toBeInTheDocument(),await b(n.queryByTestId(`reaction-emoji-all`)).toBeNull(),await x.click(n.getByRole(`button`,{name:`More emoji`}));let o=C(await n.findByTestId(`reaction-emoji-all`)).getByPlaceholderText(`Search emoji`);await x.type(o,`zzzz`),await b(await n.findByText(`Nothing called "zzzz".`)).toBeInTheDocument(),await x.clear(o),await x.type(o,`rocket`),await x.click(await n.findByRole(`menuitem`,{name:`🚀`})),await S(()=>b(n.queryByTestId(`reaction-emoji-all`)).toBeNull()),await b(t.getByText(`Sent: 🚀`)).toBeInTheDocument(),await b(t.getByRole(`button`,{name:`🚀, 1, yours`})).toBeInTheDocument()}},j={render:e=>(0,y.jsx)(_,{...e,size:`lg`}),play:async({canvasElement:e})=>{let t=C(e),n=t.getByRole(`button`,{name:`Heart, 5, yours`}).getBoundingClientRect();await b(Math.round(n.height)).toBe(30);let r=t.getByRole(`button`,{name:`React`}).getBoundingClientRect();await b(Math.round(r.height)).toBe(32)}},M={render:e=>(0,y.jsxs)(c,{style:{gap:4},children:[(0,y.jsx)(_,{...e,size:`sm`}),(0,y.jsx)(_,{...e,size:`md`}),(0,y.jsx)(_,{...e,size:`lg`})]})},N={render:()=>(0,y.jsxs)(c,{style:{flexDirection:`row`,gap:24,alignItems:`center`},children:[(0,y.jsx)(o,{name:`emoji-add`,solid:!0,emboss:!0,size:28}),(0,y.jsx)(o,{name:`emoji`,solid:!0,emboss:!0,size:28}),(0,y.jsx)(o,{name:`emoji-add`,size:28}),(0,y.jsx)(o,{name:`emoji`,size:28})]})},P=[`Playground`,`UnderAMessage`,`NoneYet`,`PickOne`,`AnyOtherEmoji`,`ForAFinger`,`Sizes`,`TheIcons`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
    // the one pill: seven emoji and the button for every other
    const pill = await page.findByRole('toolbar', {
      name: 'React'
    });
    await expect(within(pill).getAllByRole('button')).toHaveLength(8);
    await expect(within(pill).getByRole('button', {
      name: '🔥'
    })).toHaveAttribute('aria-pressed', 'false'); // emoji-ok: reaction content
    await userEvent.click(within(pill).getByRole('button', {
      name: 'Heart'
    }));
    await waitFor(() => expect(page.queryByRole('toolbar', {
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
  render: args => <Live {...args} start={[{
    c: '+',
    n: 3,
    me: true
  }]} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const win = canvasElement.ownerDocument.defaultView!;
    await userEvent.click(canvas.getByRole('button', {
      name: 'React'
    }));
    const pill = await page.findByTestId('reaction-emoji');
    await expect(within(pill).getByRole('button', {
      name: 'Heart'
    })).toHaveAttribute('aria-pressed', 'true'); // mine
    await userEvent.click(within(pill).getByRole('button', {
      name: 'More emoji'
    }));
    const all = await page.findByTestId('reaction-emoji-all');
    await expect(page.queryByTestId('reaction-emoji')).toBeNull(); // in the pill's place, not beside it
    await waitFor(() => {
      const box = all.getBoundingClientRect();
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.top).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(win.innerWidth);
      expect(box.bottom).toBeLessThanOrEqual(win.innerHeight);
    });
    // a step back: the pill again, then closed
    await userEvent.keyboard('{Escape}');
    await expect(await page.findByTestId('reaction-emoji')).toBeInTheDocument();
    await expect(page.queryByTestId('reaction-emoji-all')).toBeNull();
    await userEvent.click(page.getByRole('button', {
      name: 'More emoji'
    }));
    // the search finds one, or says there is none
    const search = within(await page.findByTestId('reaction-emoji-all')).getByPlaceholderText('Search emoji');
    await userEvent.type(search, 'zzzz');
    await expect(await page.findByText('Nothing called "zzzz".')).toBeInTheDocument();
    await userEvent.clear(search);
    await userEvent.type(search, 'rocket');
    await userEvent.click(await page.findByRole('menuitem', {
      name: '🚀'
    })); // emoji-ok: reaction content
    await waitFor(() => expect(page.queryByTestId('reaction-emoji-all')).toBeNull());
    await expect(canvas.getByText('Sent: 🚀')).toBeInTheDocument(); // emoji-ok: reaction content
    await expect(canvas.getByRole('button', {
      name: '🚀, 1, yours'
    })).toBeInTheDocument(); // emoji-ok: reaction content
  }
}`,...A.parameters?.docs?.source},description:{story:`Every other emoji is behind the pill's last button: the whole list with a search, in the pill's place and inside
the window. Escape (or a press outside) steps back to the pill, then closes. What I gave is lit gold on the pill.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <Live {...args} size="lg" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole('button', {
      name: 'Heart, 5, yours'
    }).getBoundingClientRect();
    await expect(Math.round(chip.height)).toBe(30);
    const add = canvas.getByRole('button', {
      name: 'React'
    }).getBoundingClientRect();
    await expect(Math.round(add.height)).toBe(32);
  }
}`,...j.parameters?.docs?.source},description:{story:'On a touch screen (`size="lg"`): chips and the add button a finger can press.',...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => <View style={{
    gap: 4
  }}>
      <Live {...args} size="sm" />
      <Live {...args} size="md" />
      <Live {...args} size="lg" />
    </View>
}`,...M.parameters?.docs?.source},description:{story:"The three sizes side by side: `sm`, `md` (a pointer) and `lg` (a touch screen).",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source},description:{story:`The new icons: the add button's smiley with a plus, and the plain smiley for a composer's emoji button.`,...N.parameters?.docs?.description}}}})))()}F();export{A as AnyOtherEmoji,j as ForAFinger,O as NoneYet,k as PickOne,E as Playground,M as Sizes,N as TheIcons,D as UnderAMessage,P as __namedExportsOrder,w as default};