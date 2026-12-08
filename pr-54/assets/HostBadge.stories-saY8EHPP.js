import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{n,t as r}from"./Text-BeKWNIvs.js";import{n as i,t as a}from"./Icon-p7CpcDsG.js";import{ct as o,k as s,ut as c,w as l}from"./iframe-EuOuuVBS.js";import{r as u,t as d}from"./LinearGradient-CpRfJj76.js";import{r as f,t as p}from"./Avatar-6B8edqpP.js";import{i as m,n as h,t as g}from"./helpers-BReNNex0.js";function _({label:e=`HOST`,style:t}){return(0,v.jsxs)(o,{accessible:!0,accessibilityRole:`text`,accessibilityLabel:e===`HOST`?`Host`:e,style:[{alignSelf:`flex-start`,flexDirection:`row`,alignItems:`center`,gap:3,paddingTop:2,paddingRight:7,paddingBottom:2,paddingLeft:5,borderRadius:6,boxShadow:`0px 1px 2px rgba(0,0,0,0.4)`},t],children:[(0,v.jsx)(d,{direction:`to-bottom`,radius:6,colors:[{color:y[0],offset:0},{color:y[1],offset:.5},{color:y[2],offset:1}]}),(0,v.jsx)(a,{name:`crown-solid`,size:11,color:b}),(0,v.jsx)(r,{weight:`bold`,numberOfLines:1,style:{color:b,fontSize:10.5,lineHeight:14,letterSpacing:.63,flexShrink:0,...c.OS===`web`?{fontWeight:`800`,whiteSpace:`nowrap`}:null},children:e}),(0,v.jsx)(o,{pointerEvents:`none`,style:{position:`absolute`,top:0,right:0,bottom:0,left:0,borderRadius:6,boxShadow:`inset 0px 1px 0px rgba(255,255,255,0.5), inset 0px -1px 0px rgba(0,0,0,0.2)`}})]})}var v,y,b;function x(){return(x=e((()=>{t(),s(),n(),u(),i(),v=l(),y=[`#ffe08a`,`#f0b93a`,`#b9811c`],b=`#1d1405`,_.__docgenInfo={description:'The detailed host mark: a gold pill with a small black crown and the word HOST. For detailed pages and a\nperson\'s list of Spaces; the crown on the picture (`HostMark`, `Avatar mark="host"`) is the quick sign\neverywhere else. It never wraps.',methods:[],displayName:`HostBadge`,props:{label:{required:!1,tsType:{name:`string`},description:"The word. Default `HOST`; a translated app passes its own.",defaultValue:{value:`'HOST'`,computed:!1}},style:{required:!1,tsType:{name:`StyleProp`,elements:[{name:`ViewStyle`}],raw:`StyleProp<ViewStyle>`},description:``}}}})))()}var S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{t(),s(),x(),f(),n(),m(),S=l(),{expect:C,within:w}=__STORYBOOK_MODULE_TEST__,T={title:`HostBadge`,tags:[`use/people/role`],component:_,parameters:{docs:{description:{component:'The detailed host mark: a gold pill with a small black crown and the word HOST. For detailed pages and a person\'s list of Spaces; everywhere else the crown on the picture (`Avatar mark="host"`) is the quick sign. It never wraps.'}}}},E={},D=[{name:`Family photos`,host:!0},{name:`Podcast drafts`,host:!1},{name:`Studio archive`,host:!0}],O={name:`In a person's list of Spaces`,render:()=>(0,S.jsxs)(g,{width:320,children:[(0,S.jsx)(h,{title:`Alone`,children:(0,S.jsx)(_,{})}),(0,S.jsx)(o,{style:{gap:10},children:D.map(e=>(0,S.jsxs)(o,{style:{flexDirection:`row`,alignItems:`center`,gap:10},children:[(0,S.jsx)(p,{seed:e.name,size:30,mark:e.host?`host`:void 0}),(0,S.jsx)(r,{variant:`body`,weight:`semibold`,style:{flex:1},numberOfLines:1,children:e.name}),e.host?(0,S.jsx)(_,{}):null]},e.name))}),(0,S.jsx)(o,{style:{width:40},children:(0,S.jsx)(_,{})})]}),play:async({canvasElement:e})=>{for(let t of w(e).getAllByLabelText(`Host`))t.textContent?.includes(`HOST`)&&await C(t.getBoundingClientRect().height).toBeLessThan(22)}},k=[`Playground`,`InAListOfSpaces`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "In a person's list of Spaces",
  render: () => <Column width={320}>
      <Showcase title="Alone">
        <HostBadge />
      </Showcase>
      <View style={{
      gap: 10
    }}>
        {SPACES.map(s => <View key={s.name} style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
      }}>
            <Avatar seed={s.name} size={30} mark={s.host ? 'host' : undefined} />
            <Text variant="body" weight="semibold" style={{
          flex: 1
        }} numberOfLines={1}>
              {s.name}
            </Text>
            {s.host ? <HostBadge /> : null}
          </View>)}
      </View>
      <View style={{
      width: 40
    }}>
        <HostBadge />
      </View>
    </Column>,
  play: async ({
    canvasElement
  }) => {
    // Even squeezed into 40 px, the word stays on one line.
    for (const badge of within(canvasElement).getAllByLabelText('Host')) {
      if (!badge.textContent?.includes('HOST')) continue;
      await expect(badge.getBoundingClientRect().height).toBeLessThan(22);
    }
  }
}`,...O.parameters?.docs?.source}}}})))()}A();export{O as InAListOfSpaces,E as Playground,k as __namedExportsOrder,T as default};