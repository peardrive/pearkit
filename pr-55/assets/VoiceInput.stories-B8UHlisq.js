import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-BoSaFQPl.js";import{ct as a,k as o,w as s}from"./iframe-B7eB8WQ1.js";import{i as c,n as l,r as u,t as d}from"./Composer-B-7xJ9iF.js";import{i as f,n as p,t as m}from"./helpers-B6_kBXpK.js";function h(e=!1){let t=!1;return{start:async()=>!e&&(t=!0,!0),stop:async()=>t?(t=!1,{blob:new Blob([`voice`],{type:`audio/webm`}),type:`audio/webm`,seconds:3}):null,probe:async()=>e?`NotAllowedError: Permission denied`:null,get active(){return t},stream:null,get error(){return e?`NotAllowedError: Permission denied`:null}}}function g({transcribe:e,refuse:t}){let[n,r]=(0,_.useState)(``),[o,s]=(0,_.useState)([]),c=(0,_.useMemo)(()=>h(t),[t]);return(0,v.jsxs)(a,{style:{width:460,paddingTop:90},children:[(0,v.jsx)(d,{value:n,onChangeText:r,onSend:()=>{s(e=>[...e,n]),r(``)},onAttach:()=>{},placeholder:`What do you want to work on?`,voice:{transcribe:e,recorder:c}}),(0,v.jsxs)(i,{variant:`caption`,tone:`muted`,style:{padding:10},children:[`Sent: `,o.length?o.join(` | `):`nothing`]})]})}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{_=t(n()),o(),c(),l(),r(),f(),v=s(),{expect:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`VoiceInput`,tags:[`use/forms/text`,`use/media/recording`,`use/conversation/chat`,`project/studio`],component:u,parameters:{docs:{description:{component:"Talk instead of typing. Press the microphone to record (a red dot, the clock and the level show); press again and the words are written into the field. **Nothing is sent and no audio is attached**: the words wait in the field until Send. Esc cancels. The app supplies `transcribe(audio, mime)`, so Pearkit never holds a key (Pearkit Studio sends the audio to PPQ's transcription from its main process). A failure is said in words; if only the writing failed, the recording is kept and a press tries again. `onStart` / `onStop` let an app do something while listening. In a chat: `<Composer voice={{ transcribe }} />` puts it right of the field, left of Send. For your own look: `useVoiceInput` and `VoiceButtonView`. These stories use a stand-in microphone."}}}},w=`Make the avatar a little bigger on the profile page`,T=(e,t=300)=>()=>new Promise(n=>setTimeout(()=>n(e),t)),E={render:()=>(0,v.jsx)(g,{transcribe:T(w)})},D={name:`In the composer`,render:()=>(0,v.jsx)(g,{transcribe:T(w)}),play:async({canvasElement:e})=>{let t=S(e);await b.click(t.getByRole(`button`,{name:`Talk instead of typing`})),await x(()=>y(t.getByRole(`button`,{name:`Stop and write it down`})).toBeTruthy()),await b.click(t.getByRole(`button`,{name:`Stop and write it down`})),await x(()=>y(t.getByText(`Writing it down…`)).toBeTruthy()),await x(()=>y(t.getByLabelText(`What do you want to work on?`).value).toBe(w)),await y(t.getByText(`Sent: nothing`)).toBeTruthy()}},O={name:`Esc cancels`,render:()=>(0,v.jsx)(g,{transcribe:T(w)}),play:async({canvasElement:e})=>{let t=S(e);await b.click(t.getByRole(`button`,{name:`Talk instead of typing`})),await x(()=>y(t.getByRole(`button`,{name:`Stop and write it down`})).toBeTruthy()),await b.keyboard(`{Escape}`),await x(()=>y(t.getByRole(`button`,{name:`Talk instead of typing`})).toBeTruthy()),await y(t.getByLabelText(`What do you want to work on?`).value).toBe(``)}},k={name:`The microphone refused`,render:()=>(0,v.jsx)(g,{transcribe:T(w),refuse:!0}),play:async({canvasElement:e})=>{let t=S(e);await b.click(t.getByRole(`button`,{name:`Talk instead of typing`})),await x(()=>y(t.getByRole(`alert`).textContent).toMatch(/microphone was refused/))}},A={name:`The writing fails, then a retry`,render:()=>{let e=0;return(0,v.jsx)(g,{transcribe:()=>new Promise((t,n)=>setTimeout(()=>++e===1?n(Error(`the service answered 502`)):t(w),200))})},play:async({canvasElement:e})=>{let t=S(e);await b.click(t.getByRole(`button`,{name:`Talk instead of typing`})),await x(()=>y(t.getByRole(`button`,{name:`Stop and write it down`})).toBeTruthy()),await b.click(t.getByRole(`button`,{name:`Stop and write it down`})),await x(()=>y(t.getByRole(`alert`).textContent).toMatch(/502/)),await b.click(t.getByRole(`button`,{name:`Try writing it down again`})),await x(()=>y(t.getByLabelText(`What do you want to work on?`).value).toBe(w))}},j={name:`On its own`,render:()=>{let[e,t]=(0,_.useState)(``),n=(0,_.useMemo)(()=>h(),[]);return(0,v.jsx)(m,{width:420,children:(0,v.jsxs)(p,{children:[(0,v.jsx)(u,{transcribe:T(w),recorder:n,onText:t}),(0,v.jsx)(i,{variant:`body`,children:e||`Press the microphone, then press it again.`})]})})}},M={name:`With the real microphone`,render:()=>{let[e,t]=(0,_.useState)(``);return(0,v.jsx)(a,{style:{width:460,paddingTop:90},children:(0,v.jsx)(d,{value:e,onChangeText:t,onSend:()=>t(``),voice:{transcribe:async(e,t)=>`(${Math.round(e.size/1024)} KB of ${t})`}})})}},N=[`Playground`,`InTheComposer`,`EscCancels`,`MicrophoneRefused`,`WritingFailsThenRetries`,`OnItsOwn`,`RealMicrophone`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <InAComposer transcribe={slowly(SAID)} />
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'In the composer',
  render: () => <InAComposer transcribe={slowly(SAID)} />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', {
      name: 'Talk instead of typing'
    }));
    await waitFor(() => expect(c.getByRole('button', {
      name: 'Stop and write it down'
    })).toBeTruthy());
    await userEvent.click(c.getByRole('button', {
      name: 'Stop and write it down'
    }));
    await waitFor(() => expect(c.getByText('Writing it down…')).toBeTruthy());
    await waitFor(() => expect((c.getByLabelText('What do you want to work on?') as HTMLTextAreaElement).value).toBe(SAID));
    // Nothing was sent: the words wait for Send.
    await expect(c.getByText('Sent: nothing')).toBeTruthy();
  }
}`,...D.parameters?.docs?.source},description:{story:`In the chat composer: right of the field, left of Send. Talk, stop, and the words wait in the field.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Esc cancels',
  render: () => <InAComposer transcribe={slowly(SAID)} />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', {
      name: 'Talk instead of typing'
    }));
    await waitFor(() => expect(c.getByRole('button', {
      name: 'Stop and write it down'
    })).toBeTruthy());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(c.getByRole('button', {
      name: 'Talk instead of typing'
    })).toBeTruthy());
    await expect((c.getByLabelText('What do you want to work on?') as HTMLTextAreaElement).value).toBe('');
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'The microphone refused',
  render: () => <InAComposer transcribe={slowly(SAID)} refuse />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', {
      name: 'Talk instead of typing'
    }));
    await waitFor(() => expect(c.getByRole('alert').textContent).toMatch(/microphone was refused/));
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'The writing fails, then a retry',
  render: () => {
    let calls = 0;
    const flaky: Transcribe = () => new Promise((resolve, reject) => setTimeout(() => ++calls === 1 ? reject(new Error('the service answered 502')) : resolve(SAID), 200));
    return <InAComposer transcribe={flaky} />;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', {
      name: 'Talk instead of typing'
    }));
    await waitFor(() => expect(c.getByRole('button', {
      name: 'Stop and write it down'
    })).toBeTruthy());
    await userEvent.click(c.getByRole('button', {
      name: 'Stop and write it down'
    }));
    await waitFor(() => expect(c.getByRole('alert').textContent).toMatch(/502/));
    await userEvent.click(c.getByRole('button', {
      name: 'Try writing it down again'
    }));
    await waitFor(() => expect((c.getByLabelText('What do you want to work on?') as HTMLTextAreaElement).value).toBe(SAID));
  }
}`,...A.parameters?.docs?.source},description:{story:`The writing fails once: the words say so, the recording is kept, and a press tries again.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'On its own',
  render: () => {
    const [text, setText] = useState('');
    const recorder = useMemo(() => fakeRecorder(), []);
    return <Column width={420}>
        <Showcase>
          <VoiceButton transcribe={slowly(SAID)} recorder={recorder} onText={setText} />
          <Text variant="body">{text || 'Press the microphone, then press it again.'}</Text>
        </Showcase>
      </Column>;
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'With the real microphone',
  render: () => {
    const [value, setValue] = useState('');
    const describe: Transcribe = async (audio, mime) => \`(\${Math.round(audio.size / 1024)} KB of \${mime})\`;
    return <View style={{
      width: 460,
      paddingTop: 90
    }}>
        <Composer value={value} onChangeText={setValue} onSend={() => setValue('')} voice={{
        transcribe: describe
      }} />
      </View>;
  }
}`,...M.parameters?.docs?.source},description:{story:`The real microphone (the browser asks first). The words are a stand-in: they say how long the recording was.`,...M.parameters?.docs?.description}}}})))()}P();export{O as EscCancels,D as InTheComposer,k as MicrophoneRefused,j as OnItsOwn,E as Playground,M as RealMicrophone,A as WritingFailsThenRetries,N as __namedExportsOrder,C as default};