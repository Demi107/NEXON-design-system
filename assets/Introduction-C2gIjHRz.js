import{j as e}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as i}from"./react-x_x4CBN7.js";import{M as o}from"./index-BuCCRTVG.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-BGZgpdYJ.js";import"./index-BQlqJDUE.js";import"./index-Bhelpi4i.js";import"./index-Bhqu_tAV.js";function t(r){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...i(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Introduction"}),`
`,e.jsx(n.h1,{id:"doooodle-design-system",children:"Doooodle Design System"}),`
`,e.jsxs(n.p,{children:["React + TypeScript implementation of the Doooodle Figma library (",e.jsx(n.a,{href:"https://www.figma.com/design/Nv6JODgBtGSMimdioqHIWN/AI-native-design-system",rel:"nofollow",children:"Figma file"}),`).
Figma is the source of truth; names, variants and slots in code mirror Figma 1:1.`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Layers:"})," Tokens → Components (30) → Patterns (7) → Templates (12, with slots) → Screens."]}),`
`,e.jsx(n.h2,{id:"kid-first-rules",children:"Kid-first rules"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Touch target ≥ 48px (56 for the kid CTA). Kid-facing text ≥ 16px, instructions 20px, 14px absolute minimum."}),`
`,e.jsx(n.li,{children:"One main CTA per layer (screen, overlay). Never use color alone to carry meaning."}),`
`,e.jsxs(n.li,{children:["Action blue ",e.jsx(n.code,{children:"action/primary/bg"})," (#3454CC) for buttons; logo blue (#4169FF) only for logo, illustration and titles ≥ 24px."]}),`
`,e.jsxs(n.li,{children:["On a brand-blue background, buttons switch to ",e.jsx(n.strong,{children:"On Brand"})," (black)."]}),`
`,e.jsx(n.li,{children:"Category hues rotate violet → pink → lime → sky → peach → cream. One hue per stage."}),`
`,e.jsxs(n.li,{children:["Paint colors (",e.jsx(n.code,{children:"paint/*"}),") are for artwork only, never UI."]}),`
`]}),`
`,e.jsx(n.h2,{id:"for-ai",children:"For AI"}),`
`,e.jsxs(n.p,{children:["Generate ",e.jsx(n.strong,{children:"template + slots JSON"})," (see ",e.jsx(n.strong,{children:"Docs / Design system"})," §8), validate with ",e.jsx(n.code,{children:"validateTree()"}),", render with ",e.jsx(n.code,{children:"<UIRenderer>"}),`.
Try it in `,e.jsx(n.strong,{children:"AI / Playground"}),"."]})]})}function u(r={}){const{wrapper:n}={...i(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(t,{...r})}):t(r)}export{u as default};
