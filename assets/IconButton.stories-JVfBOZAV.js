import{j as a}from"./jsx-runtime-DiklIkkE.js";import{fn as g}from"./dist-DeN4tkzB.js";import{I as o}from"./IconButton-ZYYEMnO_.js";import"./index-DRjF_FHU.js";import"./Icon-cltR398I.js";import"./cx-DlPFGSwc.js";import"./Spinner-BmCabS1N.js";const w={title:"Components/Icon Button",component:o,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Playground for Icon Button: every Control maps to a prop (Figma property names). Rules: Docs / Design system."}}},args:{icon:"arrow-left",label:"Go back",variant:"Primary",appearance:"Inverse",size:"M",loading:!1,disabled:!1,onClick:g()},argTypes:{variant:{name:"Type (variant)",control:"inline-radio",options:["Primary","Secondary","Tertiary","Overlay"],description:"Overlay = on photos/artwork (the stage shows a peach artwork tone)"},appearance:{control:"inline-radio",options:["Default","Inverse"],description:"Inverse: black Primary (also the brand back button on light screens), white Secondary/Tertiary on bg/brand"},size:{control:"inline-radio",options:["L","M"]}},render:r=>a.jsx("div",{style:{background:r.variant==="Overlay"?"var(--color-accent-peach-strong)":r.appearance==="Inverse"&&r.variant!=="Primary"?"var(--color-bg-brand)":"var(--color-bg-canvas)",padding:24,borderRadius:24,display:"flex",justifyContent:"center"},children:a.jsx(o,{...r})})},t={},m=["Primary","Secondary","Tertiary","Overlay"],n={parameters:{controls:{disable:!0}},render:()=>a.jsxs("div",{style:{display:"grid",gap:12},children:[["Default","Inverse"].map(r=>a.jsxs("div",{style:{display:"flex",gap:16,padding:16,borderRadius:16,background:r==="Inverse"?"var(--color-bg-brand)":"var(--color-bg-canvas)"},children:[m.filter(e=>!(e==="Overlay"&&r==="Inverse")).map(e=>a.jsx(o,{icon:e==="Overlay"?"arrow-right":"arrow-left",label:`${e} ${r}`,variant:e,appearance:r},e)),a.jsx(o,{icon:"arrow-left",label:"Loading",appearance:r,loading:!0})]},r)),a.jsxs("div",{style:{display:"flex",gap:16,padding:16,borderRadius:16,background:"var(--color-accent-peach-strong)"},children:[a.jsx(o,{icon:"arrow-right",label:"Overlay M",variant:"Overlay",size:"M"}),a.jsx(o,{icon:"arrow-right",label:"Overlay L",variant:"Overlay",size:"L"})]})]})};var s,i,l;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(l=(i=t.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var c,d,p,v,y;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 12
  }}>
      {(['Default', 'Inverse'] as const).map(a => <div key={a} style={{
      display: 'flex',
      gap: 16,
      padding: 16,
      borderRadius: 16,
      background: a === 'Inverse' ? 'var(--color-bg-brand)' : 'var(--color-bg-canvas)'
    }}>
          {types.filter(t => !(t === 'Overlay' && a === 'Inverse')).map(t => <IconButton key={t} icon={t === 'Overlay' ? 'arrow-right' : 'arrow-left'} label={\`\${t} \${a}\`} variant={t} appearance={a} />)}
          <IconButton icon="arrow-left" label="Loading" appearance={a} loading />
        </div>)}
      <div style={{
      display: 'flex',
      gap: 16,
      padding: 16,
      borderRadius: 16,
      background: 'var(--color-accent-peach-strong)'
    }}>
        <IconButton icon="arrow-right" label="Overlay M" variant="Overlay" size="M" />
        <IconButton icon="arrow-right" label="Overlay L" variant="Overlay" size="L" />
      </div>
    </div>
}`,...(p=(d=n.parameters)==null?void 0:d.docs)==null?void 0:p.source},description:{story:"Every Type × Appearance, each on the surface it belongs to.",...(y=(v=n.parameters)==null?void 0:v.docs)==null?void 0:y.description}}};const k=["Playground","AllTypes"];export{n as AllTypes,t as Playground,k as __namedExportsOrder,w as default};
