import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-CYcMpS1T.js";import{ct as a,k as o,w as s}from"./iframe-SmIoU4ga.js";import{i as c,n as l}from"./ContextMenu-C_gz1xIH.js";import{n as u,t as d}from"./ApprovalCard-B-XyYq3K.js";function f(e){let[t,n]=(0,p.useState)(null),[r,o]=(0,p.useState)(``);return(0,m.jsxs)(a,{style:{gap:8},children:[(0,m.jsx)(d,{...e,answer:t,onAnswer:n,onReopen:()=>n(null),menu:c({where:`chat`,onRefer:()=>o(`Replying to: ${e.question}`)})}),(0,m.jsx)(i,{variant:`caption`,tone:`muted`,children:r})]})}var p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{p=t(n()),o(),l(),r(),u(),m=s(),{expect:h,fireEvent:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b=`data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%2248%22%20height%3D%2248%22%20fill%3D%22%23ECEAF3%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%228%22%20r%3D%223.4%22%2F%3E%3Ccircle%20cx%3D%226.5%22%20cy%3D%2216%22%20r%3D%223.4%22%2F%3E%3Ccircle%20cx%3D%2217.5%22%20cy%3D%2216%22%20r%3D%223.4%22%2F%3E%3C%2Fsvg%3E`,x={title:`Chat/ApprovalCard`,tags:[`use/conversation/chat`,`project/studio`],component:d,parameters:{docs:{description:{component:"**The agent asks once.** When a person reacts well or says \"that's the one\", the agent asks in one line: the thing's picture, the question in the app's words, **Use** and **Not yet** (the `request_approval(made, question)` tool, answered by the press). Answered, it leaves a line in the app's words with Undo or Ask again. It can be replied to like any message (its right-click). The same ask-and-record as `AskCard`, for approval instead of permission; nothing is used without the power to use it (`canAnswer`)."}}},args:{question:`Submit to the group icon proposal?`,preview:b,words:{done:`Submitted to the group icon proposal`},canAnswer:!0}},S={render:e=>(0,m.jsx)(f,{...e})},C={args:{question:`Place it in the timeline?`,preview:void 0,words:{done:`Placed in the timeline`}},render:e=>(0,m.jsx)(f,{...e})},w={args:{canAnswer:!1}},T={render:e=>(0,m.jsx)(f,{...e}),play:async({canvasElement:e})=>{let t=y(e),n=y(e.ownerDocument.body);await _.click(t.getByRole(`button`,{name:`Use`})),await h(t.getByText(`Submitted to the group icon proposal`)).toBeInTheDocument(),await _.click(t.getByText(`Undo`)),await _.click(t.getByRole(`button`,{name:`Not yet`})),await h(t.getByText(`Kept as a try`)).toBeInTheDocument(),await _.click(t.getByText(`Ask again`)),g.contextMenu(t.getByLabelText(`Submit to the group icon proposal?`),{clientX:60,clientY:30}),await _.click(await n.findByRole(`menuitem`,{name:`Reply`})),await v(()=>h(t.getByText(/^Replying to:/)).toBeInTheDocument())}},E=[`Playground`,`PearcastWords`,`CannotUse`,`AnswerAndReply`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <Live {...args} />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    question: 'Place it in the timeline?',
    preview: undefined,
    words: {
      done: 'Placed in the timeline'
    }
  },
  render: args => <Live {...args} />
}`,...C.parameters?.docs?.source},description:{story:`Pearcast's words: placing a clip in the timeline.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    canAnswer: false
  }
}`,...w.parameters?.docs?.source},description:{story:`Someone who cannot change the thing sees the question, not the buttons.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <Live {...args} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Use'
    }));
    await expect(canvas.getByText('Submitted to the group icon proposal')).toBeInTheDocument();
    await userEvent.click(canvas.getByText('Undo'));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Not yet'
    }));
    await expect(canvas.getByText('Kept as a try')).toBeInTheDocument();
    await userEvent.click(canvas.getByText('Ask again'));
    fireEvent.contextMenu(canvas.getByLabelText('Submit to the group icon proposal?'), {
      clientX: 60,
      clientY: 30
    });
    await userEvent.click(await page.findByRole('menuitem', {
      name: 'Reply'
    }));
    await waitFor(() => expect(canvas.getByText(/^Replying to:/)).toBeInTheDocument());
  }
}`,...T.parameters?.docs?.source},description:{story:`Use, then Undo; Not yet, then Ask again; and Reply from its right-click.`,...T.parameters?.docs?.description}}}})))()}D();export{T as AnswerAndReply,w as CannotUse,C as PearcastWords,S as Playground,E as __namedExportsOrder,x as default};