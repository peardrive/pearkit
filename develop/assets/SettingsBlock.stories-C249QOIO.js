import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{n,t as r}from"./Text-BsvkzjlA.js";import{ct as i,k as a,w as o}from"./iframe-DUtjIHao.js";import{n as s,t as c}from"./Button-BJaCcQvx.js";import{n as l,t as u}from"./HostMark-C81fgEtu.js";import{n as d,t as f}from"./Toggle-D2beXUob.js";import{n as p,t as m}from"./SegmentedControl-DNE9hz5N.js";import{n as h,r as g,t as _}from"./SettingsBlock-CLM_1z60.js";import{i as v,t as y}from"./helpers-CTWigsHO.js";function b(){let[e,t]=(0,S.useState)(!0),[n,i]=(0,S.useState)(`comfortable`);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(h,{label:`Name`,hint:`How this device appears to others`,control:(0,C.jsx)(r,{variant:`label`,weight:`semibold`,children:`Sam's Mac`}),onPress:T()}),(0,C.jsx)(h,{label:`Workspace folder`,control:`~/Anjou`,onPress:T()}),(0,C.jsx)(h,{label:`Can hold projects`,hint:`Keeps a copy of every project it is in`,control:(0,C.jsx)(f,{value:e,onValueChange:t,accessibilityLabel:`Can hold projects`})}),(0,C.jsx)(h,{label:`Density`,control:(0,C.jsx)(m,{size:`sm`,options:[{value:`compact`,label:`Compact`},{value:`comfortable`,label:`Comfortable`}],value:n,onChange:i}),divider:!1})]})}function x(){let[e,t]=(0,S.useState)(!1),[n,r]=(0,S.useState)(!0);return(0,C.jsxs)(_,{title:`Hosting`,icon:`crown`,description:`keep this Space open for the others`,children:[(0,C.jsx)(h,{label:`Host this Space`,hint:`This device keeps it reachable while it is on`,mark:(0,C.jsx)(u,{state:e?`online`:`off`,size:20}),control:(0,C.jsx)(f,{tone:`gold`,value:e,onValueChange:t,accessibilityLabel:`Host this Space`})}),(0,C.jsx)(h,{label:`Announce as host`,hint:`Others see the crown on your picture`,revealWhen:e,control:(0,C.jsx)(f,{value:n,onValueChange:r,accessibilityLabel:`Announce as host`}),divider:!1})]})}var S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{S=t(),a(),g(),s(),p(),n(),d(),l(),v(),C=o(),{expect:w,fn:T,userEvent:E,waitFor:D,within:O}=__STORYBOOK_MODULE_TEST__,k={title:`SettingsBlock`,tags:[`use/settings`,`project/peardrive`],component:_,parameters:{docs:{description:{component:"PearDrive's settings look, for any app: a card per block with a visual cue, a title and a quiet blurb, and one line per setting (`SettingsRow`): label and hint at the left, the control at the right — a `Toggle`, a `SegmentedControl`, a value, a `Button`, or a chevron when the row opens something. `ProfileCard` is built from these."}}},args:{title:`This device`,icon:`setting-2-bold`,description:`its name and key`},decorators:[e=>(0,C.jsx)(i,{style:{width:460},children:(0,C.jsx)(e,{})})]},A={render:e=>(0,C.jsx)(_,{...e,children:(0,C.jsx)(b,{})})},j={render:()=>(0,C.jsxs)(y,{width:460,children:[(0,C.jsx)(_,{title:`This device`,icon:`setting-2-bold`,description:`its name and key`,children:(0,C.jsx)(b,{})}),(0,C.jsxs)(_,{title:`Media`,icon:`image`,description:`pictures and GIFs to reply with`,trailing:(0,C.jsx)(c,{size:`sm`,variant:`ghost`,label:`Open`,onPress:T()}),children:[(0,C.jsx)(h,{label:`Cache`,hint:`Thumbnails kept on this device`,control:`184 MB`}),(0,C.jsx)(h,{label:`Clear the cache`,icon:`refresh`,onPress:T()}),(0,C.jsx)(h,{label:`Remove the space`,icon:`close`,destructive:!0,onPress:T(),divider:!1})]}),(0,C.jsxs)(_,{title:`Rules`,description:`when the bot speaks`,children:[(0,C.jsx)(h,{label:`Wake on mention`,control:(0,C.jsx)(f,{value:!0,onValueChange:T(),accessibilityLabel:`Wake on mention`})}),(0,C.jsx)(h,{label:`Daily cap`,control:`40 messages`,onPress:T(),disabled:!0}),(0,C.jsx)(h,{label:`Runtime`,control:`Claude, on Mac Mini`,divider:!1})]})]})},M={name:`A row that appears with its parent`,render:()=>(0,C.jsx)(y,{width:460,children:(0,C.jsx)(x,{})}),play:async({canvasElement:e})=>{let t=O(e),n=()=>t.getByText(`Announce as host`),r=()=>n().closest(`[data-testid="settings-reveal"]`).getBoundingClientRect().height;await w(r()).toBe(0),await E.click(t.getByRole(`switch`,{name:`Host this Space`})),await D(()=>w(r()).toBeGreaterThan(30),{timeout:2e3}),await E.click(t.getByRole(`switch`,{name:`Host this Space`})),await D(()=>w(r()).toBe(0),{timeout:2e3})}},N=[`Playground`,`Variants`,`RevealedRow`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <SettingsBlock {...args}>
      <Live />
    </SettingsBlock>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <Column width={460}>
      <SettingsBlock title="This device" icon="setting-2-bold" description="its name and key">
        <Live />
      </SettingsBlock>
      <SettingsBlock title="Media" icon="image" description="pictures and GIFs to reply with" trailing={<Button size="sm" variant="ghost" label="Open" onPress={fn()} />}>
        <SettingsRow label="Cache" hint="Thumbnails kept on this device" control="184 MB" />
        <SettingsRow label="Clear the cache" icon="refresh" onPress={fn()} />
        <SettingsRow label="Remove the space" icon="close" destructive onPress={fn()} divider={false} />
      </SettingsBlock>
      <SettingsBlock title="Rules" description="when the bot speaks">
        <SettingsRow label="Wake on mention" control={<Toggle value onValueChange={fn()} accessibilityLabel="Wake on mention" />} />
        <SettingsRow label="Daily cap" control="40 messages" onPress={fn()} disabled />
        <SettingsRow label="Runtime" control="Claude, on Mac Mini" divider={false} />
      </SettingsBlock>
    </Column>
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'A row that appears with its parent',
  render: () => <Column width={460}>
      <Hosting />
    </Column>,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const child = () => c.getByText('Announce as host');
    const openHeight = () => child().closest('[data-testid="settings-reveal"]')!.getBoundingClientRect().height;
    await expect(openHeight()).toBe(0);
    await userEvent.click(c.getByRole('switch', {
      name: 'Host this Space'
    }));
    await waitFor(() => expect(openHeight()).toBeGreaterThan(30), {
      timeout: 2000
    });
    await userEvent.click(c.getByRole('switch', {
      name: 'Host this Space'
    }));
    await waitFor(() => expect(openHeight()).toBe(0), {
      timeout: 2000
    });
  }
}`,...M.parameters?.docs?.source},description:{story:`A row that only appears when its parent switch is on: it opens (about 280 ms) and folds away again.`,...M.parameters?.docs?.description}}}})))()}P();export{A as Playground,M as RevealedRow,j as Variants,N as __namedExportsOrder,k as default};