import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,s as n}from"./Icon-6kw3g3fC.js";import{I as r,ht as i,rt as a,w as o}from"./iframe-Be1HpQn5.js";import{n as s,t as c}from"./Button-D0lTsT5g.js";import{n as l,t as u}from"./MediaNotice-BShHXFN3.js";import{i as d,n as f,t as p}from"./helpers-CtLE15gP.js";import{n as m,t as h}from"./video-dusk-BP8JZpOW.js";function g({children:e,width:t=360,height:n=202}){return(0,_.jsxs)(i,{className:`overflow-hidden rounded-card border border-overlay/[0.07]`,style:{width:t,height:n},children:[(0,_.jsx)(a,{source:{uri:m},resizeMode:`cover`,style:{position:`absolute`,top:0,left:0,width:`100%`,height:`100%`}}),e]})}var _,v,y,b,x,S,C;function w(){return(w=e((()=>{r(),l(),s(),n(),d(),h(),_=o(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`MediaNotice`,tags:[`use/media/playback`,`use/feedback/notice`],component:u,parameters:{docs:{description:{component:'The notice over a player that cannot play. A media element only knows "error"; the app finds out why and says so where the media is, with one way out, instead of spinning or re-opening the stream in a loop. **offline**: nobody online holds the file. **unplayable**: the stream kept failing. Composes `EmptyState` and `Button`; the scrim uses the `background` token so it follows the theme.'}}},argTypes:{kind:{control:`inline-radio`,options:[`offline`,`unplayable`,`custom`]},tone:{control:`inline-radio`,options:[void 0,`neutral`,`warning`,`danger`,`info`,`primary`,`success`,`accent`]},icon:{control:`select`,options:[void 0,...t]},scrim:{control:{type:`range`,min:0,max:1,step:.02}}},args:{kind:`offline`,onRetry:v()},decorators:[e=>(0,_.jsx)(g,{children:(0,_.jsx)(e,{})})]},b={},x={decorators:[e=>(0,_.jsx)(e,{})],render:()=>(0,_.jsxs)(p,{children:[(0,_.jsx)(f,{title:`Offline: nobody online holds the file`,children:(0,_.jsx)(g,{children:(0,_.jsx)(u,{kind:`offline`,onRetry:v()})})}),(0,_.jsx)(f,{title:`Unplayable: the stream kept failing`,children:(0,_.jsx)(g,{children:(0,_.jsx)(u,{kind:`unplayable`,onRetry:v()})})}),(0,_.jsx)(f,{title:`Custom copy and actions`,children:(0,_.jsx)(g,{children:(0,_.jsx)(u,{kind:`custom`,icon:`document`,title:`Preview not available`,description:`Open it in the app that made it.`,actions:(0,_.jsx)(c,{size:`sm`,variant:`primary`,icon:`export`,label:`Open`,onPress:v()})})})})]})},S={decorators:[e=>(0,_.jsx)(i,{style:{width:360},children:(0,_.jsx)(e,{})})],args:{overlay:!1,kind:`offline`}},C=[`Playground`,`Kinds`,`Inline`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <Story />],
  render: () => <Column>
      <Showcase title="Offline: nobody online holds the file">
        <Stage>
          <MediaNotice kind="offline" onRetry={fn()} />
        </Stage>
      </Showcase>
      <Showcase title="Unplayable: the stream kept failing">
        <Stage>
          <MediaNotice kind="unplayable" onRetry={fn()} />
        </Stage>
      </Showcase>
      <Showcase title="Custom copy and actions">
        <Stage>
          <MediaNotice kind="custom" icon="document" title="Preview not available" description="Open it in the app that made it." actions={<Button size="sm" variant="primary" icon="export" label="Open" onPress={fn()} />} />
        </Stage>
      </Showcase>
    </Column>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <View style={{
    width: 360
  }}>
        <Story />
      </View>],
  args: {
    overlay: false,
    kind: 'offline'
  }
}`,...S.parameters?.docs?.source},description:{story:`Without the overlay it is an ordinary block: a row in a list of attachments, a card in a feed.`,...S.parameters?.docs?.description}}}})))()}w();export{S as Inline,x as Kinds,b as Playground,C as __namedExportsOrder,y as default};