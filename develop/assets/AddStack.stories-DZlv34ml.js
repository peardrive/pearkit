import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{w as n}from"./iframe-CjGrHUxE.js";import{i as r,r as i}from"./AddMenu-BMuig1MP.js";import{n as a,r as o}from"./AddMenu.stories-CPMtfFTR.js";var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),r(),o(),s=n(),{expect:c,userEvent:l,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`AddMenu/AddStack`,tags:[`use/conversation/chat`,`use/files/sharing`,`project/studio`],component:i,parameters:{docs:{description:{component:'The fan-out version of the chat\'s add menu: the things fan up out of the button like a Dock stack, a grid where there is room, a straight list on a phone or when something sits above. Its sibling is `AddMenu` (the familiar one); asked for "the add menu" without being told which, an agent asks which one.'}}}},p={render:()=>(0,s.jsx)(a,{which:`stack`})},m={name:`AddStack: the fan-out`,render:()=>(0,s.jsx)(a,{which:`stack`}),play:async({canvasElement:e})=>{let t=d(e),n=d(e.ownerDocument.body);await l.click(t.getByRole(`button`,{name:`Add (stack)`}));let r=await u(()=>n.getByRole(`menuitem`,{name:`Record a voice memo`}));await c(n.getAllByRole(`menuitem`)).toHaveLength(6),await new Promise(e=>setTimeout(e,600)),await l.click(r),await u(()=>c(t.getByText(`Picked: Voice memo`)).toBeTruthy())}},h={name:`AddStack on a small screen: a list`,parameters:{viewport:{defaultViewport:`mobile1`}},render:()=>(0,s.jsx)(a,{which:`stack`,width:330,height:420})},g=[`Playground`,`FanOut`,`SmallScreen`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Bench which="stack" />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'AddStack: the fan-out',
  render: () => <Bench which="stack" />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(c.getByRole('button', {
      name: 'Add (stack)'
    }));
    const voice = await waitFor(() => body.getByRole('menuitem', {
      name: 'Record a voice memo'
    }));
    await expect(body.getAllByRole('menuitem')).toHaveLength(6);
    await new Promise(r => setTimeout(r, 600)); // let the fan settle
    await userEvent.click(voice);
    await waitFor(() => expect(c.getByText('Picked: Voice memo')).toBeTruthy());
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'AddStack on a small screen: a list',
  parameters: {
    viewport: {
      defaultViewport: 'mobile1'
    }
  },
  render: () => <Bench which="stack" width={330} height={420} />
}`,...h.parameters?.docs?.source},description:{story:`On a small screen the stack is a straight list.`,...h.parameters?.docs?.description}}}})))()}_();export{m as FanOut,p as Playground,h as SmallScreen,g as __namedExportsOrder,f as default};