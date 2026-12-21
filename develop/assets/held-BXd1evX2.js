import{n as e}from"./rolldown-runtime-BCiCTKAo.js";var t,n,r,i,a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{t={id:`me`,name:`Sam`},n={id:`ana`,name:`Ana`},r={id:`pear`,name:`Pear`,agent:!0},i=new Date,i.setHours(14,41,0,0),a=i.getTime(),o=(e,t,n={})=>({id:`s${e}`,ts:a-48e3+e*1e3,text:t,...n}),s=[o(0,`Read: src/components/layout/ResizeHandle/ResizeHandle.tsx`),o(3,`Grep: bg-white`),o(6,`Read: src/theme/tokens.ts`),o(9,`Edit: src/components/layout/ResizeHandle/ResizeHandle.tsx`),o(14,`Run the tests`,{kind:`ask`,status:`allowed`,by:`Sam`}),o(21,`allowed Bash: npx vitest run ResizeHandle`),o(30,`Read: src/components/layout/ResizeHandle/ResizeHandle.stories.tsx`),o(34,`Edit: src/components/layout/ResizeHandle/ResizeHandle.stories.tsx`),o(39,`allowed (auto) Bash: npx tsc --noEmit`),o(44,`WebFetch: https://peardrive.github.io/pearkit`),o(47,`Wrote the answer`)],c={id:`answer`,author:r,ts:a,text:`The drag bar now takes the **overlay** colour, so it shows on the light theme too.

To check it:

\`\`\`sh
npm run storybook
\`\`\`

More in [the handle's story](https://peardrive.github.io/pearkit).`,steps:s,reactions:[{emoji:`+`,count:2,mine:!0},{emoji:`🎉`,count:1}]},l={id:`theirs`,author:n,ts:a-24e4,text:`One thing: it disappears on the light theme.`},u={id:`mine`,author:t,ts:a-12e4,text:`Good catch. It should use the overlay colour, not white.`,re:[`theirs`]},d={id:`removed`,author:n,ts:a-6e4,text:``,redacted:!0},f={id:`long`,author:r,ts:a,text:Array.from({length:28},(e,t)=>`Paragraph ${t+1} of a long answer: more than the screen holds, so it scrolls inside its own frame.`).join(`

`)}})))()}export{l as a,d as i,f as n,p as o,u as r,c as t};