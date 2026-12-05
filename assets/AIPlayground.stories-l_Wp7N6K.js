import{j as e}from"./jsx-runtime-DiklIkkE.js";import{r as d}from"./index-DRjF_FHU.js";import{l as C,U as R}from"./UIRenderer-Bap-4TLK.js";import{g as p}from"./index-B1O0Wos5.js";import"./Button-K-ozQHVL.js";import"./Icon-cltR398I.js";import"./cx-DlPFGSwc.js";import"./Spinner-BmCabS1N.js";import"./IconButton-ZYYEMnO_.js";import"./Chip-BEU_EFVU.js";import"./AnswerOption-BFYxUmHO.js";import"./Tag-C3CBll05.js";import"./ProgressBar-DZJV4r1g.js";import"./ListRow-CbLxUbQt.js";import"./Toggle-BhSC4l_h.js";import"./LessonCard-Tc-TiqJb.js";import"./ChatBubble-BthOIfNk.js";import"./Dialog-2xg6qa0D.js";import"./Avatar-ZStYeXLf.js";import"./SearchBar-NoNTMxXK.js";import"./Streak-BwUo4hpX.js";import"./VocabularyCard-9hr4tL_f.js";import"./EmptyState-Bp1HTsrH.js";import"./Drawing-D8_AVcG9.js";import"./Patterns-BGScc6RP.js";import"./Input-NWonB4kv.js";import"./Templates-AlJtUdQ6.js";import"./TopBar-DhBdvgT-.js";import"./BottomNav-Wjwz9o9M.js";import"./Tabs-CSuDgPo3.js";import"./LessonPicker-C4zQNFx1.js";import"./screen-rules-DO1MYJLf.js";import"./content-CyDPD7LZ.js";import"./tokens-DTt7WaJi.js";function E({initial:T}){const[m,c]=d.useState(JSON.stringify(T,null,2)),[O,w]=d.useState([]),o=d.useMemo(()=>{try{return{tree:JSON.parse(m)}}catch(r){return{error:r.message}}},[m]),s=o.tree?C(o.tree):null;return e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(320px, 1fr) 395px",gap:24,alignItems:"start",font:"14px Manrope"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:Object.entries(p).map(([r,t])=>e.jsx("button",{onClick:()=>c(JSON.stringify(t,null,2)),children:r.replace("Example","")},r))}),e.jsx("textarea",{value:m,onChange:r=>c(r.target.value),spellCheck:!1,style:{height:460,font:"12px ui-monospace, monospace",padding:12,borderRadius:12,border:"1px solid var(--color-border-strong)"}}),e.jsxs("div",{children:[e.jsx("b",{children:o.error?"Invalid JSON":s!=null&&s.valid?"✓ Valid":"✗ Lint errors"}),e.jsxs("ul",{style:{margin:"8px 0",paddingLeft:18},children:[o.error&&e.jsx("li",{children:o.error}),s==null?void 0:s.issues.map((r,t)=>e.jsxs("li",{style:{color:r.level==="error"?"var(--color-feedback-error-fg)":"var(--color-feedback-warning-fg)"},children:[e.jsx("code",{children:r.path})," [",r.rule,"] ",r.message]},t))]})]}),e.jsxs("div",{children:[e.jsx("b",{children:"onAction log"}),e.jsx("pre",{style:{margin:0,maxHeight:120,overflow:"auto"},children:O.slice(-6).join(`
`)})]})]}),e.jsx("div",{style:{border:"1px solid var(--color-border-default)",borderRadius:32,overflow:"hidden","--dd-safe-top":"54px"},children:o.tree&&e.jsx(R,{tree:o.tree,unsafe:!0,onAction:r=>w(t=>[...t,JSON.stringify(r)])})})]})}const de={title:"AI/Playground",component:E,parameters:{layout:"padded"}},a={args:{initial:p["Tab Root"]}},n={args:{initial:p.Quiz}},i={args:{initial:p.Lesson}},l={name:"Invalid tree (lint demo)",args:{initial:{template:"Chat",slots:{Messages:[{component:"Button",props:{Label:"Send me a really long label now please",Type:"Huge"}}]}}}};var g,u,x;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(L=(I=l.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};const ce=["Home","Quiz","Lesson","InvalidTree"];export{a as Home,l as InvalidTree,i as Lesson,n as Quiz,ce as __namedExportsOrder,de as default};
