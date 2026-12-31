import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{I as r,ht as i,w as a}from"./iframe-BfF8h5m1.js";import{n as o,t as s}from"./Button-32zunJ7s.js";import{n as c,t as l}from"./ReactionBox-BB9tfcEC.js";function u(e){let[t,n]=(0,d.useState)(e.open);return(0,f.jsxs)(i,{style:{paddingTop:120},children:[(0,f.jsx)(s,{label:t?`Close`:`Open`,onPress:()=>n(e=>!e)}),(0,f.jsx)(l,{...e,open:t,anchor:{x:40,y:120,width:80,height:32},onClose:()=>{e.onClose(),n(!1)}})]})}var d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{d=t(n()),r(),o(),c(),f=a(),{expect:p,fn:m,userEvent:h,waitFor:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`EmojiReactions/ReactionBox`,tags:[`use/conversation/reactions`],component:l,parameters:{docs:{description:{component:"The box alone: the one emoji pill (`EmojiPill`: seven emoji, the person's most recent or most used first, then the standard set; the ones in `reactions` that are mine lit gold) and at its end the `emoji-add` button, which puts every emoji with a search (`EmojiEvery`) in the pill's place. It sits above its anchor, below when there is no room, inside the window and above the keyboard. A pick closes it and sends the emoji (the heart as '+'). A press outside, Escape or the system's way back steps back: from every emoji to the pill, from the pill to closed. `more={false}` leaves the last button out."}}},args:{open:!0,recent:[`🎉`,`👀`],reactions:[{c:`+`,n:2,me:!0}],more:!0,onPick:m(),onClose:m()},argTypes:{count:{table:{disable:!0}},onMore:{table:{disable:!0}}}},y={render:function(e){let[t,n]=(0,d.useState)(e.open);return(0,f.jsxs)(i,{style:{paddingTop:120},children:[(0,f.jsx)(s,{label:t?`Close`:`Open`,onPress:()=>n(e=>!e)}),(0,f.jsx)(l,{...e,open:t,anchor:{x:40,y:120,width:80,height:32},onClose:()=>{e.onClose(),n(!1)}})]})}},b={render:e=>(0,f.jsx)(u,{...e}),play:async({args:e,canvasElement:t})=>{let n=_(t.ownerDocument.body),r=await n.findByTestId(`reaction-emoji`);await p(_(r).getByRole(`button`,{name:`Heart`})).toHaveAttribute(`aria-pressed`,`true`),await p(_(r).getAllByRole(`button`)[0]).toHaveAccessibleName(`🎉`),await h.click(_(r).getByRole(`button`,{name:`More emoji`})),await p(await n.findByTestId(`reaction-emoji-all`)).toBeInTheDocument(),await h.keyboard(`{Escape}`),await p(await n.findByTestId(`reaction-emoji`)).toBeInTheDocument(),await p(e.onClose).not.toHaveBeenCalled(),await h.click(n.getByRole(`button`,{name:`More emoji`})),await n.findByTestId(`reaction-emoji-all`),await h.click(n.getByRole(`button`,{name:`Close the reactions`})),await p(await n.findByTestId(`reaction-emoji`)).toBeInTheDocument(),await p(e.onClose).not.toHaveBeenCalled(),await h.click(n.getByTestId(`reaction-quick-0`)),await g(()=>p(n.queryByTestId(`reaction-emoji`)).toBeNull()),await p(e.onPick).toHaveBeenCalledWith(`🎉`),await p(e.onClose).toHaveBeenCalledTimes(1)}},x={args:{more:!1},render:e=>(0,f.jsx)(u,{...e}),play:async({canvasElement:e})=>{let t=await _(e.ownerDocument.body).findByTestId(`reaction-emoji`);await p(_(t).getAllByRole(`button`)).toHaveLength(7),await p(_(t).queryByRole(`button`,{name:`More emoji`})).toBeNull()}},S=[`Playground`,`StepsBack`,`SevenOnly`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    return <View style={{
      paddingTop: 120
    }}>
        <Button label={open ? 'Close' : 'Open'} onPress={() => setOpen(o => !o)} />
        <ReactionBox {...args} open={open} anchor={{
        x: 40,
        y: 120,
        width: 80,
        height: 32
      }} onClose={() => {
        args.onClose();
        setOpen(false);
      }} />
      </View>;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <Opened {...args} />,
  play: async ({
    args,
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const pill = await page.findByTestId('reaction-emoji');
    await expect(within(pill).getByRole('button', {
      name: 'Heart'
    })).toHaveAttribute('aria-pressed', 'true');
    await expect(within(pill).getAllByRole('button')[0]).toHaveAccessibleName('🎉'); // emoji-ok: reaction content
    await userEvent.click(within(pill).getByRole('button', {
      name: 'More emoji'
    }));
    await expect(await page.findByTestId('reaction-emoji-all')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await expect(await page.findByTestId('reaction-emoji')).toBeInTheDocument();
    await expect(args.onClose).not.toHaveBeenCalled();
    // a press outside does the same, one step at a time
    await userEvent.click(page.getByRole('button', {
      name: 'More emoji'
    }));
    await page.findByTestId('reaction-emoji-all');
    await userEvent.click(page.getByRole('button', {
      name: 'Close the reactions'
    }));
    await expect(await page.findByTestId('reaction-emoji')).toBeInTheDocument();
    await expect(args.onClose).not.toHaveBeenCalled();
    await userEvent.click(page.getByTestId('reaction-quick-0'));
    await waitFor(() => expect(page.queryByTestId('reaction-emoji')).toBeNull());
    await expect(args.onPick).toHaveBeenCalledWith('🎉'); // emoji-ok: reaction content
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  }
}`,...b.parameters?.docs?.source},description:{story:`The steps back: every emoji, Escape, the pill, Escape, closed. A pick sends the emoji and closes.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    more: false
  },
  render: args => <Opened {...args} />,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const pill = await page.findByTestId('reaction-emoji');
    await expect(within(pill).getAllByRole('button')).toHaveLength(7);
    await expect(within(pill).queryByRole('button', {
      name: 'More emoji'
    })).toBeNull();
  }
}`,...x.parameters?.docs?.source},description:{story:"`more={false}`: the seven, and no button for the rest.",...x.parameters?.docs?.description}}}})))()}C();export{y as Playground,x as SevenOnly,b as StepsBack,S as __namedExportsOrder,v as default};