import{j as e}from"./jsx-runtime-DiklIkkE.js";import{r as c}from"./index-DRjF_FHU.js";import{U as C}from"./UIRenderer-DQCkZFMx.js";import{g as d,v as R}from"./index-CFDBaqSd.js";import"./Input-CnPhKmpd.js";import"./Icon-SjaEyqMz.js";import"./LessonPicker-Cx4B5we4.js";import"./SearchBar-CtBX7dvi.js";import"./Patterns-C9D0QKC5.js";import"./Templates-DIqZBsyI.js";import"./tokens-CtwgXy3Z.js";function E({initial:O}){const[p,m]=c.useState(JSON.stringify(O,null,2)),[T,w]=c.useState([]),a=c.useMemo(()=>{try{return{tree:JSON.parse(p)}}catch(r){return{error:r.message}}},[p]),s=a.tree?R(a.tree):null;return e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(320px, 1fr) 395px",gap:24,alignItems:"start",font:"14px Manrope"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:Object.entries(d).map(([r,o])=>e.jsx("button",{onClick:()=>m(JSON.stringify(o,null,2)),children:r.replace("Example","")},r))}),e.jsx("textarea",{value:p,onChange:r=>m(r.target.value),spellCheck:!1,style:{height:460,font:"12px ui-monospace, monospace",padding:12,borderRadius:12,border:"1px solid var(--color-border-strong)"}}),e.jsxs("div",{children:[e.jsx("b",{children:a.error?"Invalid JSON":s!=null&&s.valid?"✓ Valid":"✗ Lint errors"}),e.jsxs("ul",{style:{margin:"8px 0",paddingLeft:18},children:[a.error&&e.jsx("li",{children:a.error}),s==null?void 0:s.issues.map((r,o)=>e.jsxs("li",{style:{color:r.level==="error"?"var(--color-feedback-error-fg)":"var(--color-feedback-warning-fg)"},children:[e.jsx("code",{children:r.path})," [",r.rule,"] ",r.message]},o))]})]}),e.jsxs("div",{children:[e.jsx("b",{children:"onAction log"}),e.jsx("pre",{style:{margin:0,maxHeight:120,overflow:"auto"},children:T.slice(-6).join(`
`)})]})]}),e.jsx("div",{style:{border:"1px solid var(--color-border-default)",borderRadius:32,overflow:"hidden","--dd-safe-top":"54px"},children:a.tree&&e.jsx(C,{tree:a.tree,unsafe:!0,onAction:r=>w(o=>[...o,JSON.stringify(r)])})})]})}const P={title:"AI/Playground",component:E,parameters:{layout:"padded"}},n={args:{initial:d["Tab Root"]}},t={args:{initial:d.Quiz}},i={args:{initial:d.Lesson}},l={name:"Invalid tree (lint demo)",args:{initial:{template:"Chat",slots:{Messages:[{component:"Button",props:{Label:"Send me a really long label now please",Variant:"Huge"}}]}}}};var g,u,x;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    initial: examples['Tab Root']
  }
}`,...(x=(u=n.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var f,h,v;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    initial: examples.Quiz
  }
}`,...(v=(h=t.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var j,y,b;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    initial: examples.Lesson
  }
}`,...(b=(y=i.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var S,I,L;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Invalid tree (lint demo)',
  args: {
    initial: {
      template: 'Chat',
      slots: {
        Messages: [{
          component: 'Button',
          props: {
            Label: 'Send me a really long label now please',
            Variant: 'Huge'
          }
        }]
      }
    } as UITree
  }
}`,...(L=(I=l.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};const _=["Home","Quiz","Lesson","InvalidTree"];export{n as Home,l as InvalidTree,i as Lesson,t as Quiz,_ as __namedExportsOrder,P as default};
