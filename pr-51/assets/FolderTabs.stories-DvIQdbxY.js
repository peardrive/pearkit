import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{n as r,t as i}from"./Text-D5caSfTZ.js";import{n as a,r as o}from"./Icon-_j9q-SHA.js";import{C as s,E as c,P as l,S as u,St as d,T as f,_t as p,bt as m,ct as h,k as g,nt as _,ot as v,w as y}from"./iframe-DW_FvzvY.js";import{a as b,l as x,o as S,r as C,t as w,u as T}from"./module-C_iV989N.js";import{n as E,t as D}from"./IconButton-B9RCvDGr.js";import{n as O,t as ee}from"./CountBadge-67ZTbSwe.js";import{r as k,t as te}from"./KeyValueList-n_BIAXfx.js";function ne(e,t){let n=Math.max(0,e);return{left:t||n===0?0:n+1,right:n+1}}function re(e,t,n,r,i,a=!1){let o=.5,s=.5,c=e-.5,l=t-.5,u=Math.max(0,Math.min(n,(e-1)/2,(t-1)/2)),d=Math.max(0,Math.min(r,u)),f=i?Math.max(o+d,Math.min(c-u,i.start)):null,p=i?Math.max(o+d,Math.min(c-u,i.end)):null,m=a?c-u-.5:p??o+d,h=`M ${m} ${s} L ${c-u} ${s} A ${u} ${u} 0 0 1 ${c} ${s+u} L ${c} ${l-u} A ${u} ${u} 0 0 1 ${c-u} ${l} L ${o+u} ${l} A ${u} ${u} 0 0 1 ${o} ${l-u} L ${o} ${s+d}`;return d>0&&(h+=` A ${d} ${d} 0 0 1 ${o+d} ${s}`),a?d>0&&(h+=` L ${o+d+.5} ${s}`):h+=` L ${f??m} ${s}`,h}function A(){return(A=e((()=>{})))()}function j({children:e,opening:t=null,openTop:n=!1,radius:r=12,squareTopLeft:i=!0,fade:a=110,lit:o=!0,padded:c=!0,className:l,style:u}){let d=s(),m=`pk-ftp-${(0,P.useId)().replace(/[^a-zA-Z0-9_-]/g,``)}`,[h,g]=(0,P.useState)({w:0,h:0}),_=e=>{let{width:t,height:n}=e.nativeEvent.layout;(t!==h.w||n!==h.h)&&g({w:t,h:n})},y=h.w>0&&h.h>0?re(h.w,h.h,r,i?0:r,t,n):null;return(0,F.jsxs)(v,{onLayout:_,className:f(`relative bg-overlay/[0.03]`,c&&`p-2`,l),style:[{borderRadius:r,borderTopLeftRadius:i?0:r},u],children:[y?(0,F.jsxs)(T,{pointerEvents:`none`,width:h.w,height:h.h,style:p.absoluteFill,children:[(0,F.jsx)(C,{children:(0,F.jsxs)(b,{id:m,x1:`0`,y1:`0`,x2:`0`,y2:a,gradientUnits:`userSpaceOnUse`,children:[(0,F.jsx)(x,{offset:0,stopColor:d.colors.primary,stopOpacity:.68}),(0,F.jsx)(x,{offset:14/a,stopColor:d.colors.primary,stopOpacity:.68}),(0,F.jsx)(x,{offset:44/a,stopColor:d.colors.primary,stopOpacity:.27}),(0,F.jsx)(x,{offset:1,stopColor:d.colors.primary,stopOpacity:0})]})}),(0,F.jsx)(S,{d:y,fill:`none`,stroke:d.colors.overlay,strokeOpacity:.045,strokeWidth:1}),o?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(S,{d:y,fill:`none`,stroke:`url(#${m})`,strokeOpacity:.22,strokeWidth:4}),(0,F.jsx)(S,{d:y,fill:`none`,stroke:`url(#${m})`,strokeWidth:1})]}):null]}):null,e]})}function M({style:e,testID:t}){let n=s().colors.primary;return(0,F.jsxs)(v,{pointerEvents:`none`,"aria-hidden":!0,testID:t,style:[{height:3},e],children:[(0,F.jsx)(v,{style:{height:1,backgroundColor:d(n,.73)}}),(0,F.jsx)(v,{style:{height:1,backgroundColor:d(n,.15)}}),(0,F.jsx)(v,{style:{height:1,backgroundColor:d(n,.075)}})]})}function N({tabs:e,value:t,onChange:n,children:r,trailing:a,leading:c,iconOnly:u=!1,iconSize:p=u?18:14,squareTopLeft:m=c==null,radius:g=12,padded:y=!0,className:b,rowClassName:x,rowStyle:S,pageClassName:C,style:w,accessibilityLabel:T=`Tabs`}){let E=s(),D=ne(g,m),O=e.some(e=>e.value===t),k=h.OS===`web`?{boxShadow:`0 -8px 22px -8px ${d(E.colors.primary,.5)}, inset 0 1px 0 ${d(E.colors.primary,.2)}`}:{shadowColor:E.colors.primary,shadowOpacity:.45,shadowRadius:10,shadowOffset:{width:0,height:-4}};return(0,F.jsxs)(v,{className:f(`min-w-0`,b),style:w,children:[(0,F.jsxs)(v,{className:f(`flex-row items-end`,x),style:[S,{marginBottom:-3}],children:[c==null?D.left>0?(0,F.jsx)(v,{style:{width:D.left}}):null:(0,F.jsxs)(v,{className:`min-w-0 flex-1 self-stretch pr-1.5`,style:{paddingBottom:3},children:[c,(0,F.jsx)(M,{testID:`pk-folder-edge-leading`,style:{position:`absolute`,left:D.left,right:0,bottom:0}})]}),(0,F.jsxs)(_,{horizontal:!0,showsHorizontalScrollIndicator:!1,className:c==null?`min-w-0 flex-1`:`min-w-0 shrink grow-0`,contentContainerClassName:`items-end gap-[3px] overflow-hidden pt-2.5`,contentContainerStyle:{flexGrow:1,paddingBottom:3},accessibilityRole:h.OS===`web`?`tablist`:void 0,accessibilityLabel:T,children:[e.map((e,r)=>{let a=e.value===t;return(0,F.jsxs)(l,{onPress:()=>!a&&n(e.value),disabled:e.disabled,accessibilityRole:`tab`,accessibilityLabel:e.label,accessibilityState:{selected:a,disabled:!!e.disabled},"aria-selected":a,className:f(`flex-row items-center gap-1.5 rounded-t-[11px] border border-b-0`,u?`px-[15px] pb-[9px] pt-2`:`px-[13px] pb-[7px] pt-1.5`,h.OS===`web`&&`cursor-pointer select-none`,a?`z-10 border-primary/60 bg-overlay/[0.03]`:`border-overlay/[0.08] bg-overlay/[0.03] hover:bg-overlay/[0.06]`,e.disabled&&`opacity-40`,r===0&&`ml-0`),style:a?k:void 0,children:[o(e.icon,{size:p,tone:a?`primary`:`icon`}),u&&e.icon!=null?null:(0,F.jsx)(i,{variant:`body`,weight:a?`semibold`:`medium`,tone:a?`primary-text`:`muted`,numberOfLines:1,children:e.label}),e.count==null?null:(0,F.jsx)(ee,{value:e.count}),a?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(M,{testID:`pk-folder-edge-before`,style:{position:`absolute`,top:`100%`,right:`100%`,width:I}}),(0,F.jsx)(M,{testID:`pk-folder-edge-after`,style:{position:`absolute`,top:`100%`,left:`100%`,width:I}})]}):null]},e.value)}),O?null:(0,F.jsx)(M,{testID:`pk-folder-edge-closed`,style:{position:`absolute`,left:0,right:0,bottom:0}})]}),a==null?(0,F.jsx)(v,{style:{width:D.right}}):(0,F.jsxs)(v,{className:`flex-row items-end self-stretch pl-1.5`,style:{paddingBottom:3},children:[a,(0,F.jsx)(M,{testID:`pk-folder-edge-trailing`,style:{position:`absolute`,left:0,right:D.right,bottom:0}})]})]}),(0,F.jsx)(j,{openTop:!0,radius:g,squareTopLeft:m,padded:y,className:C,children:r})]})}var P,F,I;function L(){return(L=e((()=>{P=t(n()),g(),w(),c(),a(),u(),m(),O(),r(),A(),F=y(),I=1e4,j.__docgenInfo={description:'A framed page: a faint frame all round, and a `primary` edge across the top that turns the corners\nand fades out down the sides. Under `FolderTabs` it is the open tab\'s page; on its own it frames any\npanel that should read as "the one in use".',methods:[],displayName:`FolderTabPage`,props:{children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},opening:{required:!1,tsType:{name:`union`,raw:`{ start: number; end: number } | null`,elements:[{name:`signature`,type:`object`,raw:`{ start: number; end: number }`,signature:{properties:[{key:`start`,value:{name:`number`,required:!0}},{key:`end`,value:{name:`number`,required:!0}}]}},{name:`null`}]},description:`The opening in the top edge where the open tab joins the page, in px from the page's left edge.
Leave it out for a page with no tab above it.`,defaultValue:{value:`null`,computed:!1}},openTop:{required:!1,tsType:{name:`boolean`},description:`Leave the whole top edge to what stands above the page: draw only the corners, the sides and the bottom.
\`FolderTabs\` sets it, because there the row of tabs draws the top edge (so the gap is the open tab itself).
Default false.`,defaultValue:{value:`false`,computed:!1}},radius:{required:!1,tsType:{name:`number`},description:`Corner radius. Default 12.`,defaultValue:{value:`12`,computed:!1}},squareTopLeft:{required:!1,tsType:{name:`boolean`},description:`Square the top-left corner, where a row of tabs starts. Default true.`,defaultValue:{value:`true`,computed:!1}},fade:{required:!1,tsType:{name:`number`},description:`How far down the lit edge runs before it has faded out, in px. Default 110.`,defaultValue:{value:`110`,computed:!1}},lit:{required:!1,tsType:{name:`boolean`},description:`Light the edge (the open page). Default true; false leaves only the faint frame.`,defaultValue:{value:`true`,computed:!1}},padded:{required:!1,tsType:{name:`boolean`},description:`Inner padding. Default true (8px).`,defaultValue:{value:`true`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}},N.__docgenInfo={description:`Folder tabs: a row of tabs whose open one is lit and opens straight into its page, with the page's
edge running on from the tab, across the top, round the corners and fading down the sides. The page
is a \`FolderTabPage\`. When the tabs outgrow the row they scroll sideways.

How it holds together: the top edge belongs to the row, not to the page. The open tab carries the edge away
from itself to both sides, what stands before and after the tabs carries it on to the corners, and the page
draws the corners, the sides and the bottom. The gap in the edge is the open tab, so the two cannot part
when the window changes size or the tabs scroll. Nothing is measured.`,methods:[],displayName:`FolderTabs`,props:{tabs:{required:!0,tsType:{name:`Array`,elements:[{name:`FolderTab`}],raw:`FolderTab[]`},description:``},value:{required:!0,tsType:{name:`string`},description:"The open tab's `value`."},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`The open tab's page.`},trailing:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Something at the end of the tab row, e.g. a search button.`},leading:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Something before the tabs, e.g. the page's title. It takes the room the tabs leave, so the tabs sit at the
end of the row; the page's edge still opens exactly under the open tab. Without it the tabs start at the left.
Inset it yourself (see \`rowClassName\`).`},iconOnly:{required:!1,tsType:{name:`boolean`},description:`Draw each tab as its icon alone; the label stays its name for a screen reader. Default false.`,defaultValue:{value:`false`,computed:!1}},iconSize:{required:!1,tsType:{name:`number`},description:"Size of the tabs' icons. Default 14, or 18 with `iconOnly`.",defaultValue:{value:`iconOnly ? 18 : 14`,computed:!1}},squareTopLeft:{required:!1,tsType:{name:`boolean`},description:"Square the page's top-left corner. Default true, or false with `leading` (no tab starts in that corner).",defaultValue:{value:`leading == null`,computed:!1}},radius:{required:!1,tsType:{name:`number`},description:`Page corner radius. Default 12.`,defaultValue:{value:`12`,computed:!1}},padded:{required:!1,tsType:{name:`boolean`},description:`Inner padding of the page. Default true.`,defaultValue:{value:`true`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},rowClassName:{required:!1,tsType:{name:`string`},description:"The row the tabs are in (with `leading` and `trailing`): a height, a safe-area padding at the top, a drag\nregion. No padding at its sides: the row carries the page's top edge and must be as wide as the page, so\n`leading` and `trailing` keep their own distance from the ends."},rowStyle:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``},pageClassName:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``},accessibilityLabel:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Tabs'`,computed:!1}}}}})))()}function R(e){let[t,n]=(0,z.useState)(e.value??`video`);return(0,B.jsx)(N,{tabs:W,...e,value:t,onChange:n,children:(0,B.jsxs)(v,{className:`h-[180px] justify-center gap-1 px-2`,children:[(0,B.jsx)(i,{variant:`body-lg`,children:W.find(e=>e.value===t)?.label}),(0,B.jsx)(i,{variant:`caption`,children:`The page of the open tab.`})]})})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{z=t(n()),g(),L(),E(),k(),r(),B=y(),{expect:V,userEvent:H,within:U}=__STORYBOOK_MODULE_TEST__,W=[{value:`video`,label:`Video`,icon:`video`},{value:`audio`,label:`Audio`,icon:`music`},{value:`layers`,label:`Layers`,icon:`grid-1`,count:3}],G={title:`FolderTabs`,tags:[`use/navigation/tabs`,`project/rkeychat`],component:N,parameters:{docs:{description:{component:"Folder tabs: the open tab is lit and opens straight into its page; the page edge runs on from the tab, across the top, round the corners and fades down the sides. Use it wherever a panel splits into pages. `FolderTabPage` is the framed page on its own.\n\nThe top edge belongs to the row, not to the page: the open tab carries the edge away from itself to both sides, what stands before and after the tabs carries it on to the corners, and the page draws the corners, the sides and the bottom. The gap in the edge is the open tab itself, so nothing is measured and nothing is left behind when the window changes size or the tabs scroll. The row has no padding at its sides (it is as wide as the page): inset `leading` and `trailing` themselves."}}},args:{tabs:W,value:`video`},decorators:[e=>(0,B.jsx)(v,{style:{width:380},children:(0,B.jsx)(e,{})})]},K={render:e=>(0,B.jsx)(R,{...e})},q={name:`With a trailing action`,render:()=>(0,B.jsx)(R,{trailing:(0,B.jsx)(D,{icon:`search-normal`,size:`sm`,accessibilityLabel:`Search`})})},J={name:`Icons only, after a title`,render:()=>{let e=[{value:`chat`,label:`Chat`,icon:`chat-solid`},{value:`files`,label:`Files`,icon:`files-solid`},{value:`settings`,label:`Settings`,icon:`sliders-solid`}],[t,n]=(0,z.useState)(`chat`);return(0,B.jsx)(N,{tabs:e,value:t,onChange:n,iconOnly:!0,leading:(0,B.jsxs)(v,{className:`flex-1 justify-center px-1`,children:[(0,B.jsx)(i,{variant:`title`,numberOfLines:1,children:`Main`}),(0,B.jsx)(i,{variant:`caption`,tone:`subtle`,numberOfLines:1,children:`PearDrive`})]}),children:(0,B.jsx)(v,{className:`h-[160px] justify-center px-2`,children:(0,B.jsxs)(i,{variant:`caption`,children:[e.find(e=>e.value===t)?.label,`: a title before the tabs, the tabs as icons, and the page still opens under the open one.`]})})})}},Y={name:`The edge travels with the open tab`,decorators:[e=>(0,B.jsx)(v,{style:{width:760},children:(0,B.jsx)(e,{})})],render:()=>{let e=[{value:`chat`,label:`Chat`,icon:`chat-solid`},{value:`files`,label:`Files`,icon:`files-solid`},{value:`settings`,label:`Settings`,icon:`sliders-solid`}],[t,n]=(0,z.useState)(`chat`);return(0,B.jsx)(v,{testID:`folder-tabs-box`,style:[{width:420,minWidth:260,maxWidth:760,padding:8},{resize:`horizontal`,overflow:`auto`}],children:(0,B.jsx)(N,{tabs:e,value:t,onChange:n,iconOnly:!0,accessibilityLabel:`Places`,leading:(0,B.jsxs)(v,{className:`flex-1 justify-center pl-2`,children:[(0,B.jsx)(i,{variant:`title`,numberOfLines:1,children:`Main`}),(0,B.jsx)(i,{variant:`caption`,tone:`subtle`,numberOfLines:1,children:`PearDrive`})]}),trailing:(0,B.jsx)(D,{icon:`search-normal`,size:`sm`,accessibilityLabel:`Search`,className:`mb-1 mr-1`}),children:(0,B.jsx)(v,{className:`h-[140px] justify-center px-2`,children:(0,B.jsx)(i,{variant:`caption`,children:`Drag the lower right corner of this box. The tabs move with the box's right side, and the gap in the lit edge moves with the open tab.`})})})})},play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`folder-tabs-box`),r=e=>t.getByTestId(e).getBoundingClientRect(),i=()=>new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>e(null)))),a=async(e,t)=>V(Math.abs(e-t)).toBeLessThanOrEqual(1),o=async()=>{let e=t.getByRole(`tablist`,{name:`Places`}).getBoundingClientRect(),i=t.getByRole(`tab`,{selected:!0}).getBoundingClientRect(),o=n.getBoundingClientRect();return await a(r(`pk-folder-edge-before`).right,i.left),await a(r(`pk-folder-edge-after`).left,i.right),await a(r(`pk-folder-edge-leading`).right,e.left),await a(r(`pk-folder-edge-leading`).left,o.left+8+13),await a(r(`pk-folder-edge-trailing`).left,e.right),await a(r(`pk-folder-edge-trailing`).right,o.right-8-13),i.left},s=await o();for(let e of[700,300,420]){n.style.width=`${e}px`,await i();let t=await o();e!==420&&await V(Math.abs(t-s)).toBeGreaterThan(50)}await H.click(t.getByRole(`tab`,{name:`Settings`})),await i(),await o()}},X={name:`More tabs than room`,render:()=>{let e=[`Main`,`Favorites`,`Kit`,`Sources`,`Recorded`,`Exports`].map(e=>({value:e.toLowerCase(),label:e})),[t,n]=(0,z.useState)(`main`);return(0,B.jsx)(N,{tabs:e,value:t,onChange:n,children:(0,B.jsx)(v,{className:`h-[140px]`})})}},Z={name:`FolderTabPage on its own`,render:()=>(0,B.jsx)(j,{squareTopLeft:!1,children:(0,B.jsx)(te,{items:[{label:`Format`,value:`16:9`},{label:`Length`,value:`00:12:40`}]})})},Q=[`Playground`,`WithTrailing`,`IconsAfterATitle`,`TravelsWithTheTab`,`ManyTabs`,`PageOnItsOwn`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: args => <Controlled {...args} />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'With a trailing action',
  render: () => <Controlled trailing={<IconButton icon="search-normal" size="sm" accessibilityLabel="Search" />} />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{J as IconsAfterATitle,X as ManyTabs,Z as PageOnItsOwn,K as Playground,Y as TravelsWithTheTab,q as WithTrailing,Q as __namedExportsOrder,G as default};