import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{w as t}from"./iframe-B1qNgIcq.js";import{n,t as r}from"./PresenceRow-BPZFhx-q.js";import{i,n as a}from"./helpers-DHvMqI03.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o=t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=[{id:`sam`,name:`Sam`,online:!0},{id:`ana`,name:`Ana`,online:!0},{id:`pear`,name:`Pear`,agent:!0,online:!0},{id:`tomas`,name:`Tomas`,online:!1},{id:`ines`,name:`Ines`,online:!0},{id:`kofi`,name:`Kofi`,online:!1},{id:`mai`,name:`Mai`,online:!0},{id:`rui`,name:`Rui`,online:!0}],l={title:`PresenceRow`,tags:[`use/people/presence`,`use/people`],component:r,parameters:{docs:{description:{component:'Who is around: a row of small avatars, each with its online dot (a bot is drawn with `AgentMark`), and "+N" for everyone past `max`. A person who is away is dimmed and their dot is quiet; pressing a face reports its id, so a host can open that person. Sits anywhere a group is shown — a home block, a Space header, a project page.'}}},args:{people:c,max:6}},u={},d={render:()=>(0,o.jsxs)(a,{title:`A face for every size of header`,className:`gap-8`,children:[(0,o.jsx)(r,{people:c,size:20,max:5}),(0,o.jsx)(r,{people:c,size:28}),(0,o.jsx)(r,{people:c,size:40,max:4})]})},f={args:{onPress:s(),max:4}},p={args:{max:c.length}},m={args:{people:[{id:`sam`,name:`Sam`,online:!0}]}},h=[`Playground`,`Sizes`,`Pressable`,`Everyone`,`Alone`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Showcase title="A face for every size of header" className="gap-8">
      <PresenceRow people={PEOPLE} size={20} max={5} />
      <PresenceRow people={PEOPLE} size={28} />
      <PresenceRow people={PEOPLE} size={40} max={4} />
    </Showcase>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    onPress: fn(),
    max: 4
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    max: PEOPLE.length
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    people: [{
      id: 'sam',
      name: 'Sam',
      online: true
    }]
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Alone,p as Everyone,u as Playground,f as Pressable,d as Sizes,h as __namedExportsOrder,l as default};