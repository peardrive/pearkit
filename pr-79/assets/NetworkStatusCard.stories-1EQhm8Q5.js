import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{I as n,ht as r,w as i}from"./iframe-NEpqSj4P.js";import{n as a,r as o}from"./KeyValueList-vMMAovxB.js";import{n as s,t as c}from"./NetworkStatusCard-B9smSXO6.js";import{i as l,r as u}from"./helpers-CICih6fd.js";var d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{d=t(),n(),s(),o(),l(),f=i(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`NetworkStatusCard`,tags:[`use/people/presence`,`use/feedback/status`,`project/peardrop`],component:c,parameters:{docs:{description:{component:"P2P network summary for the sidebar footer: state dot, peer count, live rates and a pause/resume action. `compact` renders just the dot (with a tooltip) for the collapsed rail."}}},argTypes:{state:{control:`inline-radio`,options:[`connected`,`connecting`,`offline`]}},args:{state:`connected`,peers:3,upload:`1.2 MB/s`,download:`3.8 MB/s`},decorators:[e=>(0,f.jsx)(u,{children:(0,f.jsx)(e,{})})]},h={},g={name:`Pause / resume`,render:e=>{let[t,n]=(0,d.useState)(!1);return(0,f.jsx)(c,{...e,paused:t,onPausedChange:n,upload:t?0:1258291,download:t?0:3984588})}},_={render:()=>(0,f.jsxs)(r,{className:`gap-3`,children:[(0,f.jsx)(c,{state:`connected`,peers:3,upload:`1.2 MB/s`,download:`3.8 MB/s`}),(0,f.jsx)(c,{state:`connecting`,peers:0,action:null}),(0,f.jsx)(c,{state:`offline`,action:{label:`Reconnect`,icon:`refresh`,onPress:p()}})]})},v={args:{compact:!0},decorators:[e=>(0,f.jsx)(r,{className:`w-[52px] items-center`,children:(0,f.jsx)(e,{})})]},y=(0,f.jsxs)(r,{className:`w-full`,children:[(0,f.jsx)(a,{label:`Received`,value:`1.4 GB`}),(0,f.jsx)(a,{label:`Sent`,value:`320 MB`}),(0,f.jsx)(a,{label:`Network`,value:`Public DHT`,divider:!1})]}),b={args:{details:y}},x={name:`Details (open)`,args:{details:y,defaultDetailsOpen:!0}},S={name:`Compact with details`,args:{compact:!0,details:y},decorators:[e=>(0,f.jsx)(r,{className:`w-[52px] items-center`,children:(0,f.jsx)(e,{})})]},C=[`Playground`,`PauseResume`,`States`,`Compact`,`Details`,`DetailsOpen`,`CompactDetails`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Pause / resume',
  render: args => {
    const [paused, setPaused] = useState(false);
    return <NetworkStatusCard {...args} paused={paused} onPausedChange={setPaused} upload={paused ? 0 : 1258291} download={paused ? 0 : 3984588} />;
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <View className="gap-3">
      <NetworkStatusCard state="connected" peers={3} upload="1.2 MB/s" download="3.8 MB/s" />
      <NetworkStatusCard state="connecting" peers={0} action={null} />
      <NetworkStatusCard state="offline" action={{
      label: 'Reconnect',
      icon: 'refresh',
      onPress: fn()
    }} />
    </View>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    compact: true
  },
  decorators: [Story => <View className="w-[52px] items-center">
        <Story />
      </View>]
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    details: sampleDetails
  }
}`,...b.parameters?.docs?.source},description:{story:"An arrow on the status row unfolds `details` above it.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Details (open)',
  args: {
    details: sampleDetails,
    defaultDetailsOpen: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Compact with details',
  args: {
    compact: true,
    details: sampleDetails
  },
  decorators: [Story => <View className="w-[52px] items-center">
        <Story />
      </View>]
}`,...S.parameters?.docs?.source},description:{story:`In the icon rail, pressing the dot opens the details in a popover beside it.`,...S.parameters?.docs?.description}}}})))()}w();export{v as Compact,S as CompactDetails,b as Details,x as DetailsOpen,g as PauseResume,h as Playground,_ as States,C as __namedExportsOrder,m as default};