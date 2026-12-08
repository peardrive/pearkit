import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{n,t as r}from"./Text-p72AMT3v.js";import{ct as i,k as a,w as o}from"./iframe-C33lPWPY.js";import{n as s,t as c}from"./Button-CocZK7iU.js";import{n as l,t as u}from"./TextField-DGhGrjbu.js";import{n as d,t as f}from"./Dialog-D2Fkn0ep.js";var p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{p=t(),a(),d(),s(),l(),n(),m=o(),{expect:h,userEvent:g,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Dialog`,tags:[`use/feedback/confirm`],component:f,parameters:{layout:`fullscreen`,docs:{description:{component:"Centered modal on top of React Native `Modal` (portalled on web, with the theme re-applied inside). Escape and backdrop close it; `actions` render as a right-aligned footer. `onSubmit` names the one main action: Enter presses it, never with `destructive`."}}},decorators:[e=>(0,m.jsx)(i,{style:{minHeight:560},children:(0,m.jsx)(e,{})})]},b={name:`Form dialog`,render:()=>{let[e,t]=(0,p.useState)(!0);return(0,m.jsxs)(i,{className:`p-6`,children:[(0,m.jsx)(c,{variant:`secondary`,icon:`arrow-down`,label:`Receive`,onPress:()=>t(!0),className:`self-start`}),(0,m.jsx)(f,{open:e,onClose:()=>t(!1),icon:`arrow-down`,title:`Receive files`,description:`Paste the share link someone sent you. You'll see their files as soon as you're connected.`,actions:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{label:`Cancel`,variant:`ghost`,onPress:()=>t(!1)}),(0,m.jsx)(c,{label:`Join space`,variant:`primary`,icon:`link`,onPress:()=>t(!1)})]}),children:(0,m.jsx)(u,{label:`Share link`,mono:!0,icon:`link`,placeholder:`pearcore://…`,autoFocus:!0})})]})}},x={render:()=>{let[e,t]=(0,p.useState)(!0);return(0,m.jsxs)(i,{className:`p-6`,children:[(0,m.jsx)(c,{variant:`danger`,icon:`stop-circle`,label:`Stop sharing`,onPress:()=>t(!0),className:`self-start`}),(0,m.jsx)(f,{open:e,onClose:()=>t(!1),title:`Stop sharing photo_2.mp4?`,width:380,actions:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{label:`Keep sharing`,variant:`ghost`,onPress:()=>t(!1)}),(0,m.jsx)(c,{label:`Stop sharing`,variant:`danger`,onPress:()=>t(!1)})]}),children:(0,m.jsx)(r,{variant:`body`,tone:`muted`,children:`Peers that haven't finished downloading will lose access. The file stays on your disk.`})})]})}},S={name:`Enter presses the main action`,render:()=>{let[e,t]=(0,p.useState)(!0),[n,a]=(0,p.useState)(``),[o,s]=(0,p.useState)(0),l=()=>{s(e=>e+1),t(!1)};return(0,m.jsxs)(i,{className:`p-6 gap-3`,children:[(0,m.jsx)(c,{variant:`secondary`,icon:`arrow-down`,label:`Receive`,onPress:()=>t(!0),className:`self-start`}),(0,m.jsx)(r,{variant:`body`,tone:`muted`,children:`Joined ${o} time${o===1?``:`s`}`}),(0,m.jsx)(f,{open:e,onClose:()=>t(!1),icon:`arrow-down`,title:`Receive files`,description:`Paste the share link and press Enter.`,onSubmit:l,submitDisabled:!n.trim(),actions:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{label:`Cancel`,variant:`ghost`,onPress:()=>t(!1)}),(0,m.jsx)(c,{label:`Join space`,variant:`primary`,icon:`link`,disabled:!n.trim(),onPress:l})]}),children:(0,m.jsx)(u,{label:`Share link`,mono:!0,icon:`link`,placeholder:`pearcore://…`,value:n,onChangeText:a,autoFocus:!0})})]})},play:async({canvasElement:e})=>{let t=v(e),n=v(document.body),r=await n.findByLabelText(`Share link`);await g.click(r),await g.keyboard(`{Enter}`),await h(t.getByText(`Joined 0 times`)).toBeInTheDocument(),await g.type(r,`a-link`),await g.keyboard(`{Enter}{Enter}`),await _(()=>h(t.getByText(`Joined 1 time`)).toBeInTheDocument()),await _(()=>h(n.queryByLabelText(`Share link`)).toBeNull()),await new Promise(e=>setTimeout(e,700)),await g.click(t.getByRole(`button`,{name:`Receive`})),await n.findByLabelText(`Share link`),document.activeElement?.blur?.(),await g.keyboard(`{Enter}`),await _(()=>h(t.getByText(`Joined 2 times`)).toBeInTheDocument())}},C={name:`Enter never presses a delete`,render:()=>{let[e,t]=(0,p.useState)(!0),[n,a]=(0,p.useState)(0),o=()=>{a(e=>e+1),t(!1)};return(0,m.jsxs)(i,{className:`p-6 gap-3`,children:[(0,m.jsx)(c,{variant:`danger`,icon:`stop-circle`,label:`Delete post`,onPress:()=>t(!0),className:`self-start`}),(0,m.jsx)(r,{variant:`body`,tone:`muted`,children:`Deleted ${n}`}),(0,m.jsx)(f,{open:e,onClose:()=>t(!1),title:`Delete this post?`,width:380,destructive:!0,onSubmit:o,actions:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{label:`Cancel`,variant:`ghost`,onPress:()=>t(!1)}),(0,m.jsx)(c,{label:`Delete post`,variant:`danger`,onPress:o})]}),children:(0,m.jsx)(r,{variant:`body`,tone:`muted`,children:`It leaves the Space for everyone.`})})]})},play:async({canvasElement:e})=>{let t=v(e),n=v(document.body);await n.findByText(`Delete this post?`),document.activeElement?.blur?.(),await g.keyboard(`{Enter}`),await h(t.getByText(`Deleted 0`)).toBeInTheDocument(),await h(n.getByText(`Delete this post?`)).toBeInTheDocument(),await g.click(v(n.getByRole(`dialog`)).getByRole(`button`,{name:`Delete post`})),await _(()=>h(t.getByText(`Deleted 1`)).toBeInTheDocument())}},w=[`JoinSpace`,`Confirm`,`EnterJoins`,`EnterNeverDeletes`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Form dialog',
  render: () => {
    const [open, setOpen] = useState(true);
    return <View className="p-6">
        <Button variant="secondary" icon="arrow-down" label="Receive" onPress={() => setOpen(true)} className="self-start" />
        <Dialog open={open} onClose={() => setOpen(false)} icon="arrow-down" title="Receive files" description="Paste the share link someone sent you. You'll see their files as soon as you're connected." actions={<>
              <Button label="Cancel" variant="ghost" onPress={() => setOpen(false)} />
              <Button label="Join space" variant="primary" icon="link" onPress={() => setOpen(false)} />
            </>}>
          <TextField label="Share link" mono icon="link" placeholder="pearcore://…" autoFocus />
        </Dialog>
      </View>;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(true);
    return <View className="p-6">
        <Button variant="danger" icon="stop-circle" label="Stop sharing" onPress={() => setOpen(true)} className="self-start" />
        <Dialog open={open} onClose={() => setOpen(false)} title="Stop sharing photo_2.mp4?" width={380} actions={<>
              <Button label="Keep sharing" variant="ghost" onPress={() => setOpen(false)} />
              <Button label="Stop sharing" variant="danger" onPress={() => setOpen(false)} />
            </>}>
          <Text variant="body" tone="muted">
            Peers that haven't finished downloading will lose access. The file stays on your disk.
          </Text>
        </Dialog>
      </View>;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Enter presses the main action',
  render: () => {
    const [open, setOpen] = useState(true);
    const [link, setLink] = useState('');
    const [joined, setJoined] = useState(0);
    const join = () => {
      setJoined(n => n + 1);
      setOpen(false);
    };
    return <View className="p-6 gap-3">
        <Button variant="secondary" icon="arrow-down" label="Receive" onPress={() => setOpen(true)} className="self-start" />
        <Text variant="body" tone="muted">{\`Joined \${joined} time\${joined === 1 ? '' : 's'}\`}</Text>
        <Dialog open={open} onClose={() => setOpen(false)} icon="arrow-down" title="Receive files" description="Paste the share link and press Enter." onSubmit={join} submitDisabled={!link.trim()} actions={<>
              <Button label="Cancel" variant="ghost" onPress={() => setOpen(false)} />
              <Button label="Join space" variant="primary" icon="link" disabled={!link.trim()} onPress={join} />
            </>}>
          <TextField label="Share link" mono icon="link" placeholder="pearcore://…" value={link} onChangeText={setLink} autoFocus />
        </Dialog>
      </View>;
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement);
    const body = within(document.body);
    const field = await body.findByLabelText('Share link');
    await userEvent.click(field);
    await userEvent.keyboard('{Enter}');
    await expect(page.getByText('Joined 0 times')).toBeInTheDocument(); // nothing typed: the main button is not live
    await userEvent.type(field, 'a-link');
    await userEvent.keyboard('{Enter}{Enter}'); // twice in a moment is one join
    await waitFor(() => expect(page.getByText('Joined 1 time')).toBeInTheDocument());
    await waitFor(() => expect(body.queryByLabelText('Share link')).toBeNull());
    // and from anywhere in the dialog, with the keyboard in no field at all
    await new Promise(r => setTimeout(r, 700));
    await userEvent.click(page.getByRole('button', {
      name: 'Receive'
    }));
    await body.findByLabelText('Share link');
    (document.activeElement as HTMLElement | null)?.blur?.();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(page.getByText('Joined 2 times')).toBeInTheDocument());
  }
}`,...S.parameters?.docs?.source},description:{story:`Enter presses the main action: the link is typed, Enter joins, once. Nothing to join with, nothing happens.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Enter never presses a delete',
  render: () => {
    const [open, setOpen] = useState(true);
    const [deleted, setDeleted] = useState(0);
    const remove = () => {
      setDeleted(n => n + 1);
      setOpen(false);
    };
    return <View className="p-6 gap-3">
        <Button variant="danger" icon="stop-circle" label="Delete post" onPress={() => setOpen(true)} className="self-start" />
        <Text variant="body" tone="muted">{\`Deleted \${deleted}\`}</Text>
        <Dialog open={open} onClose={() => setOpen(false)} title="Delete this post?" width={380} destructive onSubmit={remove} actions={<>
              <Button label="Cancel" variant="ghost" onPress={() => setOpen(false)} />
              <Button label="Delete post" variant="danger" onPress={remove} />
            </>}>
          <Text variant="body" tone="muted">
            It leaves the Space for everyone.
          </Text>
        </Dialog>
      </View>;
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement);
    const body = within(document.body);
    await body.findByText('Delete this post?');
    (document.activeElement as HTMLElement | null)?.blur?.();
    await userEvent.keyboard('{Enter}');
    await expect(page.getByText('Deleted 0')).toBeInTheDocument();
    await expect(body.getByText('Delete this post?')).toBeInTheDocument();
    await userEvent.click(within(body.getByRole('dialog')).getByRole('button', {
      name: 'Delete post'
    }));
    await waitFor(() => expect(page.getByText('Deleted 1')).toBeInTheDocument());
  }
}`,...C.parameters?.docs?.source},description:{story:`Enter never deletes: the dialog stays, and the count stays at 0 until the button is clicked.`,...C.parameters?.docs?.description}}}})))()}T();export{x as Confirm,S as EnterJoins,C as EnterNeverDeletes,b as JoinSpace,w as __namedExportsOrder,y as default};