import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-CKc9DbVb.js";import{I as a,ht as o,w as s}from"./iframe-CjGrHUxE.js";import{n as c,t as l}from"./IconButton-DH5taDN3.js";import{r as u,t as d}from"./KeyValueList-BySP5-dL.js";import{n as f,r as p,t as m}from"./FolderTabs-DKVErccn.js";function h(e){let[t,n]=(0,g.useState)(e.value??`video`);return(0,_.jsx)(f,{tabs:x,...e,value:t,onChange:n,children:(0,_.jsxs)(o,{className:`h-[180px] justify-center gap-1 px-2`,children:[(0,_.jsx)(i,{variant:`body-lg`,children:x.find(e=>e.value===t)?.label}),(0,_.jsx)(i,{variant:`caption`,children:`The page of the open tab.`})]})})}var g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{g=t(n()),a(),p(),c(),u(),r(),_=s(),{expect:v,userEvent:y,within:b}=__STORYBOOK_MODULE_TEST__,x=[{value:`video`,label:`Video`,icon:`video`},{value:`audio`,label:`Audio`,icon:`music`},{value:`layers`,label:`Layers`,icon:`grid-1`,count:3}],S={title:`FolderTabs`,tags:[`use/navigation/tabs`,`project/rkeychat`],component:f,parameters:{docs:{description:{component:"Folder tabs: the open tab is lit and opens straight into its page; the page edge runs on from the tab, across the top, round the corners and fades down the sides. Use it wherever a panel splits into pages. `FolderTabPage` is the framed page on its own.\n\nThe top edge belongs to the row, not to the page: the open tab carries the edge away from itself to both sides, what stands before and after the tabs carries it on to the corners, and the page draws the corners, the sides and the bottom. The gap in the edge is the open tab itself, so nothing is measured and nothing is left behind when the window changes size or the tabs scroll. The row has no padding at its sides (it is as wide as the page): inset `leading` and `trailing` themselves."}}},args:{tabs:x,value:`video`},decorators:[e=>(0,_.jsx)(o,{style:{width:380},children:(0,_.jsx)(e,{})})]},C={render:e=>(0,_.jsx)(h,{...e})},w={name:`With a trailing action`,render:()=>(0,_.jsx)(h,{trailing:(0,_.jsx)(l,{icon:`search-normal`,size:`sm`,accessibilityLabel:`Search`})})},T={name:`Icons only, after a title`,render:()=>{let e=[{value:`chat`,label:`Chat`,icon:`chat-solid`},{value:`files`,label:`Files`,icon:`files-solid`},{value:`settings`,label:`Settings`,icon:`sliders-solid`}],[t,n]=(0,g.useState)(`chat`);return(0,_.jsx)(f,{tabs:e,value:t,onChange:n,iconOnly:!0,leading:(0,_.jsxs)(o,{className:`flex-1 justify-center px-1`,children:[(0,_.jsx)(i,{variant:`title`,numberOfLines:1,children:`Main`}),(0,_.jsx)(i,{variant:`caption`,tone:`subtle`,numberOfLines:1,children:`PearDrive`})]}),children:(0,_.jsx)(o,{className:`h-[160px] justify-center px-2`,children:(0,_.jsxs)(i,{variant:`caption`,children:[e.find(e=>e.value===t)?.label,`: a title before the tabs, the tabs as icons, and the page still opens under the open one.`]})})})}},E={name:`The edge travels with the open tab`,decorators:[e=>(0,_.jsx)(o,{style:{width:760},children:(0,_.jsx)(e,{})})],render:()=>{let e=[{value:`chat`,label:`Chat`,icon:`chat-solid`},{value:`files`,label:`Files`,icon:`files-solid`},{value:`settings`,label:`Settings`,icon:`sliders-solid`}],[t,n]=(0,g.useState)(`chat`);return(0,_.jsx)(o,{testID:`folder-tabs-box`,style:[{width:420,minWidth:260,maxWidth:760,padding:8},{resize:`horizontal`,overflow:`auto`}],children:(0,_.jsx)(f,{tabs:e,value:t,onChange:n,iconOnly:!0,accessibilityLabel:`Places`,leading:(0,_.jsxs)(o,{className:`flex-1 justify-center pl-2`,children:[(0,_.jsx)(i,{variant:`title`,numberOfLines:1,children:`Main`}),(0,_.jsx)(i,{variant:`caption`,tone:`subtle`,numberOfLines:1,children:`PearDrive`})]}),trailing:(0,_.jsx)(l,{icon:`search-normal`,size:`sm`,accessibilityLabel:`Search`,className:`mb-1 mr-1`}),children:(0,_.jsx)(o,{className:`h-[140px] justify-center px-2`,children:(0,_.jsx)(i,{variant:`caption`,children:`Drag the lower right corner of this box. The tabs move with the box's right side, and the gap in the lit edge moves with the open tab.`})})})})},play:async({canvasElement:e})=>{let t=b(e),n=t.getByTestId(`folder-tabs-box`),r=e=>t.getByTestId(e).getBoundingClientRect(),i=()=>new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>e(null)))),a=async(e,t)=>v(Math.abs(e-t)).toBeLessThanOrEqual(1),o=async()=>{let e=t.getByRole(`tablist`,{name:`Places`}).getBoundingClientRect(),i=t.getByRole(`tab`,{selected:!0}).getBoundingClientRect(),o=n.getBoundingClientRect();return await a(r(`pk-folder-edge-before`).right,i.left),await a(r(`pk-folder-edge-after`).left,i.right),await a(r(`pk-folder-edge-leading`).right,e.left),await a(r(`pk-folder-edge-leading`).left,o.left+8+13),await a(r(`pk-folder-edge-trailing`).left,e.right),await a(r(`pk-folder-edge-trailing`).right,o.right-8-13),i.left},s=await o();for(let e of[700,300,420]){n.style.width=`${e}px`,await i();let t=await o();e!==420&&await v(Math.abs(t-s)).toBeGreaterThan(50)}await y.click(t.getByRole(`tab`,{name:`Settings`})),await i(),await o()}},D={name:`More tabs than room`,render:()=>{let e=[`Main`,`Favorites`,`Kit`,`Sources`,`Recorded`,`Exports`].map(e=>({value:e.toLowerCase(),label:e})),[t,n]=(0,g.useState)(`main`);return(0,_.jsx)(f,{tabs:e,value:t,onChange:n,children:(0,_.jsx)(o,{className:`h-[140px]`})})}},O={name:`FolderTabPage on its own`,render:()=>(0,_.jsx)(m,{squareTopLeft:!1,children:(0,_.jsx)(d,{items:[{label:`Format`,value:`16:9`},{label:`Length`,value:`00:12:40`}]})})},k=[`Playground`,`WithTrailing`,`IconsAfterATitle`,`TravelsWithTheTab`,`ManyTabs`,`PageOnItsOwn`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Controlled {...args} />
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'With a trailing action',
  render: () => <Controlled trailing={<IconButton icon="search-normal" size="sm" accessibilityLabel="Search" />} />
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Icons only, after a title',
  render: () => {
    const places: FolderTab[] = [{
      value: 'chat',
      label: 'Chat',
      icon: 'chat-solid'
    }, {
      value: 'files',
      label: 'Files',
      icon: 'files-solid'
    }, {
      value: 'settings',
      label: 'Settings',
      icon: 'sliders-solid'
    }];
    const [value, setValue] = useState('chat');
    return <FolderTabs tabs={places} value={value} onChange={setValue} iconOnly leading={<View className="flex-1 justify-center px-1">
            <Text variant="title" numberOfLines={1}>
              Main
            </Text>
            <Text variant="caption" tone="subtle" numberOfLines={1}>
              PearDrive
            </Text>
          </View>}>
        <View className="h-[160px] justify-center px-2">
          <Text variant="caption">
            {places.find(p => p.value === value)?.label}: a title before the tabs, the tabs as icons, and the page
            still opens under the open one.
          </Text>
        </View>
      </FolderTabs>;
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'The edge travels with the open tab',
  decorators: [Story => <View style={{
    width: 760
  }}>
        <Story />
      </View>],
  render: () => {
    const places: FolderTab[] = [{
      value: 'chat',
      label: 'Chat',
      icon: 'chat-solid'
    }, {
      value: 'files',
      label: 'Files',
      icon: 'files-solid'
    }, {
      value: 'settings',
      label: 'Settings',
      icon: 'sliders-solid'
    }];
    const [value, setValue] = useState('chat');
    return <View testID="folder-tabs-box" style={[{
      width: 420,
      minWidth: 260,
      maxWidth: 760,
      padding: 8
    }, {
      resize: 'horizontal',
      overflow: 'auto'
    } as never]}>
        <FolderTabs tabs={places} value={value} onChange={setValue} iconOnly accessibilityLabel="Places" leading={<View className="flex-1 justify-center pl-2">
              <Text variant="title" numberOfLines={1}>
                Main
              </Text>
              <Text variant="caption" tone="subtle" numberOfLines={1}>
                PearDrive
              </Text>
            </View>} trailing={<IconButton icon="search-normal" size="sm" accessibilityLabel="Search" className="mb-1 mr-1" />}>
          <View className="h-[140px] justify-center px-2">
            <Text variant="caption">
              Drag the lower right corner of this box. The tabs move with the box's right side, and the gap in the lit
              edge moves with the open tab.
            </Text>
          </View>
        </FolderTabs>
      </View>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const box = c.getByTestId('folder-tabs-box');
    const rect = (id: string) => c.getByTestId(id).getBoundingClientRect();
    const settle = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(null))));
    const near = async (a: number, b: number) => expect(Math.abs(a - b)).toBeLessThanOrEqual(1);
    const holds = async () => {
      const strip = c.getByRole('tablist', {
        name: 'Places'
      }).getBoundingClientRect();
      const tab = c.getByRole('tab', {
        selected: true
      }).getBoundingClientRect();
      const page = box.getBoundingClientRect();
      // the edge stops at the open tab's two sides
      await near(rect('pk-folder-edge-before').right, tab.left);
      await near(rect('pk-folder-edge-after').left, tab.right);
      // and runs on without a break: from the tabs to the piece before them, to the top-left corner; the same after
      await near(rect('pk-folder-edge-leading').right, strip.left);
      await near(rect('pk-folder-edge-leading').left, page.left + 8 + 13);
      await near(rect('pk-folder-edge-trailing').left, strip.right);
      await near(rect('pk-folder-edge-trailing').right, page.right - 8 - 13);
      return tab.left;
    };
    const at420 = await holds();
    for (const width of [700, 300, 420]) {
      box.style.width = \`\${width}px\`;
      await settle();
      const left = await holds();
      // the tabs did move: this is a test of travelling, not of standing still
      if (width !== 420) await expect(Math.abs(left - at420)).toBeGreaterThan(50);
    }
    await userEvent.click(c.getByRole('tab', {
      name: 'Settings'
    }));
    await settle();
    await holds();
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'More tabs than room',
  render: () => {
    const many: FolderTab[] = ['Main', 'Favorites', 'Kit', 'Sources', 'Recorded', 'Exports'].map(l => ({
      value: l.toLowerCase(),
      label: l
    }));
    const [value, setValue] = useState('main');
    return <FolderTabs tabs={many} value={value} onChange={setValue}>
        <View className="h-[140px]" />
      </FolderTabs>;
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'FolderTabPage on its own',
  render: () => <FolderTabPage squareTopLeft={false}>
      <KeyValueList items={[{
      label: 'Format',
      value: '16:9'
    }, {
      label: 'Length',
      value: '00:12:40'
    }]} />
    </FolderTabPage>
}`,...O.parameters?.docs?.source}}}})))()}A();export{T as IconsAfterATitle,D as ManyTabs,O as PageOnItsOwn,C as Playground,E as TravelsWithTheTab,w as WithTrailing,k as __namedExportsOrder,S as default};