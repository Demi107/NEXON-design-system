import{j as e}from"./jsx-runtime-DiklIkkE.js";import{r as d}from"./index-DRjF_FHU.js";import{l as R,U as T}from"./UIRenderer-DYH5CM-D.js";import{g as p}from"./index-YnZ4Eel7.js";import"./Button-CSmPX5Lc.js";import"./Icon-SjaEyqMz.js";import"./cx-DlPFGSwc.js";import"./IconButton-BxIk_uBH.js";import"./Chip-DVOEkCMG.js";import"./AnswerOption-C1UpJ9_B.js";import"./Tag-M_SaBfcw.js";import"./ProgressBar-DZJV4r1g.js";import"./ListRow-B48CD0Kr.js";import"./Toggle-BhSC4l_h.js";import"./LessonCard-CjlL2tPB.js";import"./ChatBubble-BHPdVvx2.js";import"./Dialog-DWco9Y2a.js";import"./Avatar-BKvu82dP.js";import"./SearchBar-tWhK8ZLH.js";import"./Streak-VZIrI9Un.js";import"./VocabularyCard-CLRZu0Dh.js";import"./EmptyState-fNy9eeWF.js";import"./Drawing-Dv9t0KFA.js";import"./Patterns-BOjNXf8U.js";import"./Input-9R-4NXtO.js";import"./Templates-DzQGPrb8.js";import"./TopBar-C8OE237y.js";import"./BottomNav-BOrnzO4E.js";import"./Tabs-CSuDgPo3.js";import"./LessonPicker-DMSxIXNE.js";import"./tokens-CtwgXy3Z.js";function E({initial:O}){const[m,c]=d.useState(JSON.stringify(O,null,2)),[w,C]=d.useState([]),o=d.useMemo(()=>{try{return{tree:JSON.parse(m)}}catch(r){return{error:r.message}}},[m]),s=o.tree?R(o.tree):null;return e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(320px, 1fr) 395px",gap:24,alignItems:"start",font:"14px Manrope"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:Object.entries(p).map(([r,a])=>e.jsx("button",{onClick:()=>c(JSON.stringify(a,null,2)),children:r.replace("Example","")},r))}),e.jsx("textarea",{value:m,onChange:r=>c(r.target.value),spellCheck:!1,style:{height:460,font:"12px ui-monospace, monospace",padding:12,borderRadius:12,border:"1px solid var(--color-border-strong)"}}),e.jsxs("div",{children:[e.jsx("b",{children:o.error?"Invalid JSON":s!=null&&s.valid?"✓ Valid":"✗ Lint errors"}),e.jsxs("ul",{style:{margin:"8px 0",paddingLeft:18},children:[o.error&&e.jsx("li",{children:o.error}),s==null?void 0:s.issues.map((r,a)=>e.jsxs("li",{style:{color:r.level==="error"?"var(--color-feedback-error-fg)":"var(--color-feedback-warning-fg)"},children:[e.jsx("code",{children:r.path})," [",r.rule,"] ",r.message]},a))]})]}),e.jsxs("div",{children:[e.jsx("b",{children:"onAction log"}),e.jsx("pre",{style:{margin:0,maxHeight:120,overflow:"auto"},children:w.slice(-6).join(`
`)})]})]}),e.jsx("div",{style:{border:"1px solid var(--color-border-default)",borderRadius:32,overflow:"hidden","--dd-safe-top":"54px"},children:o.tree&&e.jsx(T,{tree:o.tree,unsafe:!0,onAction:r=>C(a=>[...a,JSON.stringify(r)])})})]})}const le={title:"AI/Playground",component:E,parameters:{layout:"padded"}},t={args:{initial:p["Tab Root"]}},n={args:{initial:p.Quiz}},i={args:{initial:p.Lesson}},l={name:"Invalid tree (lint demo)",args:{initial:{template:"Chat",slots:{Messages:[{component:"Button",props:{Label:"Send me a really long label now please",Variant:"Huge"}}]}}}};var g,u,x;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    initial: examples['Tab Root']
  }
}`,...(x=(u=t.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var f,h,v;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    initial: examples.Quiz
  }
}`,...(v=(h=n.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var j,y,b;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(L=(I=l.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};const pe=["Home","Quiz","Lesson","InvalidTree"];export{t as Home,l as InvalidTree,i as Lesson,n as Quiz,pe as __namedExportsOrder,le as default};
