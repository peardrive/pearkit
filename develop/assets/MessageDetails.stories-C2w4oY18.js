import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{I as n,ht as r,w as i}from"./iframe-C0v0zRPX.js";import{n as a,t as o}from"./MessageDetails-CYdEBXya.js";import{a as s,i as c,o as l,r as u,t as d}from"./held-BXd1evX2.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),n(),a(),l(),f=i(),{expect:p,fn:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Chat/MessageDetails`,tags:[`use/conversation/chat`,`project/rkeychat`],component:o,decorators:[e=>(0,f.jsx)(r,{className:`overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,maxWidth:`100%`,height:640},children:(0,f.jsx)(e,{})})],parameters:{docs:{description:{component:'**Details of one message, as a page of its own**, like a note: who wrote it and when, what its agent did on the way to it (`message.steps`: how long after the first step, the tool, what it did; a step that was asked for says who allowed it), then the whole of the message, its words to select and copy. Nothing to press but the way back. `HeldMessage` opens it from "Details".'}}},args:{message:d,onBack:m()}},v={play:async({canvasElement:e,args:t})=>{let n=g(e);await p(n.getByTestId(`message-details-when`)).toHaveTextContent(/^Today /);let r=n.getByTestId(`message-details-steps`);await p(r).toHaveTextContent(`Thought for 48 s · 11 steps`),await p(g(r).getByText(`Run the tests (allowed by Sam)`)).toBeInTheDocument(),await p(g(r).queryByText(`Wrote the answer`)).toBeNull(),await h.click(n.getByRole(`button`,{name:`Show all 11`})),await p(g(r).getByText(`Wrote the answer`)).toBeInTheDocument(),await h.click(n.getByRole(`button`,{name:`Back`})),await p(t.onBack).toHaveBeenCalled()}},y={args:{message:u,mine:!0,quoted:[s]},play:async({canvasElement:e})=>{let t=g(e);await p(t.getByText(`You`)).toBeInTheDocument(),await p(t.getByText(/^Ana: One thing/)).toBeInTheDocument(),await p(t.queryByTestId(`message-details-steps`)).toBeNull()}},b={args:{message:c}},x=[`Playground`,`Mine`,`Removed`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('message-details-when')).toHaveTextContent(/^Today /);
    const steps = canvas.getByTestId('message-details-steps');
    await expect(steps).toHaveTextContent('Thought for 48 s · 11 steps');
    await expect(within(steps).getByText('Run the tests (allowed by Sam)')).toBeInTheDocument();
    await expect(within(steps).queryByText('Wrote the answer')).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Show all 11'
    }));
    await expect(within(steps).getByText('Wrote the answer')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Back'
    }));
    await expect(args.onBack).toHaveBeenCalled();
  }
}`,...v.parameters?.docs?.source},description:{story:`An agent's answer: eight of its eleven steps, then all of them.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    message: MINE,
    mine: true,
    quoted: [THEIRS]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('You')).toBeInTheDocument();
    await expect(canvas.getByText(/^Ana: One thing/)).toBeInTheDocument();
    await expect(canvas.queryByTestId('message-details-steps')).toBeNull();
  }
}`,...y.parameters?.docs?.source},description:{story:`Mine, an answer to someone: "You", the message it answers on one line, no steps.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    message: REMOVED
  }
}`,...b.parameters?.docs?.source},description:{story:`A message removed: its place, not its words.`,...b.parameters?.docs?.description}}}})))()}S();export{y as Mine,v as Playground,b as Removed,x as __namedExportsOrder,_ as default};