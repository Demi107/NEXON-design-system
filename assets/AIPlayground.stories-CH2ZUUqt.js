import{j as e}from"./jsx-runtime-BYYWji4R.js";import{r as d}from"./index-ClcD9ViR.js";import{l as C,U as R}from"./UIRenderer-BUH9pGMh.js";import{g as p}from"./index-D0Vmw04X.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./Button-O6siQ7dE.js";import"./Icon-BDBSMS6i.js";import"./cx-DlPFGSwc.js";import"./Spinner-DsWDktfh.js";import"./IconButton-CbHmIzjI.js";import"./Chip--sud6kDe.js";import"./AnswerOption-BhV-D1KV.js";import"./Tag-DPLuDwFH.js";import"./ProgressBar-B52y4u9K.js";import"./ListRow-BYZJ6Rvx.js";import"./Toggle-BlJJ1so5.js";import"./LessonCard-9aHjDNvn.js";import"./ChatBubble-CiOMF5Fo.js";import"./Dialog-DI502p2h.js";import"./Avatar-CxgtfBPe.js";import"./SearchBar-DonFDQHK.js";import"./Streak-BO3fhS0-.js";import"./VocabularyCard-TGhnbaCS.js";import"./EmptyState-CCKg_uCG.js";import"./Drawing-DOArz9O5.js";import"./Patterns-C_yZqkbW.js";import"./Input-BbQ8R7J8.js";import"./Templates-DadaM-1d.js";import"./TopBar-aKWA-p2E.js";import"./BottomNav-CKDLEyYQ.js";import"./Tabs-CRXtEIc5.js";import"./LessonPicker-BjmcHUzg.js";import"./screen-rules-DO1MYJLf.js";import"./content-CyDPD7LZ.js";import"./tokens-DTt7WaJi.js";function E({initial:T}){const[m,c]=d.useState(JSON.stringify(T,null,2)),[O,w]=d.useState([]),o=d.useMemo(()=>{try{return{tree:JSON.parse(m)}}catch(r){return{error:r.message}}},[m]),s=o.tree?C(o.tree):null;return e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(320px, 1fr) 395px",gap:24,alignItems:"start",font:"14px Manrope"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:Object.entries(p).map(([r,t])=>e.jsx("button",{onClick:()=>c(JSON.stringify(t,null,2)),children:r.replace("Example","")},r))}),e.jsx("textarea",{value:m,onChange:r=>c(r.target.value),spellCheck:!1,style:{height:460,font:"12px ui-monospace, monospace",padding:12,borderRadius:12,border:"1px solid var(--color-border-strong)"}}),e.jsxs("div",{children:[e.jsx("b",{children:o.error?"Invalid JSON":s!=null&&s.valid?"✓ Valid":"✗ Lint errors"}),e.jsxs("ul",{style:{margin:"8px 0",paddingLeft:18},children:[o.error&&e.jsx("li",{children:o.error}),s==null?void 0:s.issues.map((r,t)=>e.jsxs("li",{style:{color:r.level==="error"?"var(--color-feedback-error-fg)":"var(--color-feedback-warning-fg)"},children:[e.jsx("code",{children:r.path})," [",r.rule,"] ",r.message]},t))]})]}),e.jsxs("div",{children:[e.jsx("b",{children:"onAction log"}),e.jsx("pre",{style:{margin:0,maxHeight:120,overflow:"auto"},children:O.slice(-6).join(`
`)})]})]}),e.jsx("div",{style:{border:"1px solid var(--color-border-default)",borderRadius:32,overflow:"hidden","--dd-safe-top":"54px"},children:o.tree&&e.jsx(R,{tree:o.tree,unsafe:!0,onAction:r=>w(t=>[...t,JSON.stringify(r)])})})]})}const ce={title:"AI/Playground",component:E,parameters:{layout:"padded"}},a={args:{initial:p["Tab Root"]}},n={args:{initial:p.Quiz}},i={args:{initial:p.Lesson}},l={name:"Invalid tree (lint demo)",args:{initial:{template:"Chat",slots:{Messages:[{component:"Button",props:{Label:"Send me a really long label now please",Type:"Huge"}}]}}}};var g,u,x;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    initial: examples['Tab Root']
  }
}`,...(x=(u=a.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var f,h,y;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    initial: examples.Quiz
  }
}`,...(y=(h=n.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var v,j,b;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    initial: examples.Lesson
  }
}`,...(b=(j=i.parameters)==null?void 0:j.docs)==null?void 0:b.source}}};var S,I,L;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Invalid tree (lint demo)',
  args: {
    initial: {
      template: 'Chat',
      slots: {
        Messages: [{
          component: 'Button',
          props: {
            Label: 'Send me a really long label now please',
            Type: 'Huge'
          }
        }]
      }
    } as UITree
  }
}`,...(L=(I=l.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};const ge=["Home","Quiz","Lesson","InvalidTree"];export{a as Home,l as InvalidTree,i as Lesson,n as Quiz,ge as __namedExportsOrder,ce as default};
