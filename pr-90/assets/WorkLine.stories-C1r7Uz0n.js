import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{I as r,ht as i,w as a}from"./iframe-BfF8h5m1.js";import{r as o,t as s}from"./Avatar-CpSgUHiE.js";import{o as c,s as l,t as u}from"./heldLogic-CPexzcMy.js";import{n as d,t as f}from"./Composer-C6ESUL1H.js";import{n as p,t as m}from"./WorkLine-DtCgTtLG.js";var h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{h=t(n()),r(),o(),d(),c(),p(),g=a(),{expect:_,fn:v,userEvent:y,within:b}=__STORYBOOK_MODULE_TEST__,x={title:`Chat/WorkLine`,tags:[`use/conversation/chat`,`project/rkeychat`],component:m,parameters:{docs:{description:{component:'**What an agent is doing, in a few words, resting on the field\'s top edge**: its mark, breathing while it works, and "Reading", "Running tests", "Writing" (`phraseOf(step)` makes the words from the agent\'s newest step). Nothing else of the work is in the conversation: the steps are on the answer\'s Details page. When the agent asks before it goes on, the same line carries the question and Refuse / Allow (`askWords(tool)`). `Composer` places it (`above`), `Chat` too (`workLine`).'}}},args:{words:`Reading`}},S={},C={render:()=>(0,g.jsx)(i,{style:{gap:10},children:[`started`,`Read: src/app.ts`,`allowed Bash: npm test`,`Edit: src/app.ts`,`WebFetch: https://example.com`].map(e=>(0,g.jsx)(m,{words:l(e),still:!0},e))}),play:async({canvasElement:e})=>{let t=b(e);for(let e of[`Thinking`,`Reading`,`Running tests`,`Writing`,`Browsing the web`])await _(t.getByText(e)).toBeInTheDocument()}},w={args:{words:u(`Bash`),onRefuse:v(),onAllow:v()},play:async({canvasElement:e,args:t})=>{let n=b(e);await _(n.getByText(`Run a command?`)).toBeInTheDocument(),await y.click(n.getByRole(`button`,{name:`Allow`})),await _(t.onAllow).toHaveBeenCalled(),await y.click(n.getByRole(`button`,{name:`Refuse`})),await _(t.onRefuse).toHaveBeenCalled()}},T={args:{words:`Writing`,mark:(0,g.jsx)(s,{seed:`ana`,size:22,label:`A`}),onPress:v()},play:async({canvasElement:e,args:t})=>{await y.click(b(e).getByText(`Writing`)),await _(t.onPress).toHaveBeenCalled()}},E={render:()=>(0,g.jsx)(()=>{let[e,t]=(0,h.useState)(``),[n,r]=(0,h.useState)(!0);return(0,g.jsx)(i,{className:`justify-end overflow-hidden rounded-card border border-overlay/[0.08] bg-background`,style:{width:420,maxWidth:`100%`,height:200},children:(0,g.jsx)(f,{value:e,onChangeText:t,onSend:()=>t(``),above:n?(0,g.jsx)(m,{words:u(`Bash`),onRefuse:()=>r(!1),onAllow:()=>r(!1)}):(0,g.jsx)(m,{words:`Running tests`})})})},{}),play:async({canvasElement:e})=>{let t=b(e),n=t.getByTestId(`work-line`).getBoundingClientRect(),r=t.getByPlaceholderText(`Message`).getBoundingClientRect();await _(n.bottom).toBeLessThanOrEqual(r.top),await y.click(t.getByRole(`button`,{name:`Allow`})),await _(t.getByText(`Running tests`)).toBeInTheDocument()}},D=[`Playground`,`Words`,`Asks`,`OwnMark`,`OnTheField`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <View style={{
    gap: 10
  }}>
      {['started', 'Read: src/app.ts', 'allowed Bash: npm test', 'Edit: src/app.ts', 'WebFetch: https://example.com'].map(step => <WorkLine key={step} words={phraseOf(step)} still />)}
    </View>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const words of ['Thinking', 'Reading', 'Running tests', 'Writing', 'Browsing the web']) await expect(canvas.getByText(words)).toBeInTheDocument();
  }
}`,...C.parameters?.docs?.source},description:{story:`The words, from the agent's newest step.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    words: askWords('Bash'),
    onRefuse: fn(),
    onAllow: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Run a command?')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Allow'
    }));
    await expect(args.onAllow).toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Refuse'
    }));
    await expect(args.onRefuse).toHaveBeenCalled();
  }
}`,...w.parameters?.docs?.source},description:{story:`The agent asks before it goes on: the question, Refuse and Allow, on the same line.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    words: 'Writing',
    mark: <Avatar seed="ana" size={22} label="A" />,
    onPress: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByText('Writing'));
    await expect(args.onPress).toHaveBeenCalled();
  }
}`,...T.parameters?.docs?.source},description:{story:`A person's agent, or a person writing: any mark. A press on the line opens what the app has behind it.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => {
    const Field = () => {
      const [value, setValue] = useState('');
      const [asks, setAsks] = useState(true);
      return <View className="justify-end overflow-hidden rounded-card border border-overlay/[0.08] bg-background" style={{
        width: 420,
        maxWidth: '100%',
        height: 200
      }}>
          <Composer value={value} onChangeText={setValue} onSend={() => setValue('')} above={asks ? <WorkLine words={askWords('Bash')} onRefuse={() => setAsks(false)} onAllow={() => setAsks(false)} /> : <WorkLine words="Running tests" />} />
        </View>;
    };
    return <Field />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const line = canvas.getByTestId('work-line').getBoundingClientRect();
    const field = canvas.getByPlaceholderText('Message').getBoundingClientRect();
    await expect(line.bottom).toBeLessThanOrEqual(field.top);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Allow'
    }));
    await expect(canvas.getByText('Running tests')).toBeInTheDocument();
  }
}`,...E.parameters?.docs?.source},description:{story:"Where it lives: on the top edge of the field (`Composer` `above`).",...E.parameters?.docs?.description}}}})))()}O();export{w as Asks,E as OnTheField,T as OwnMark,S as Playground,C as Words,D as __namedExportsOrder,x as default};