import{j as a}from"./jsx-runtime-BYYWji4R.js";import{fn as g}from"./dist-DeN4tkzB.js";import{I as n}from"./IconButton-DXSzXeT2.js";const u={title:"Components/Icon Button",component:n,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Playground for Icon Button: every Control maps to a prop (Figma property names). Rules: Docs / Design system."}}},args:{icon:"arrow-left",label:"Go back",variant:"Primary",appearance:"Inverse",size:"M",loading:!1,disabled:!1,onClick:g()},argTypes:{variant:{name:"Type (variant)",control:"inline-radio",options:["Primary","Secondary","Tertiary","Overlay"],description:"Overlay = on photos/artwork (the stage shows a peach artwork tone)"},appearance:{control:"inline-radio",options:["Default","Inverse"],description:"Inverse: black Primary (also the brand back button on light screens), white Secondary/Tertiary on bg/brand"},size:{control:"inline-radio",options:["L","M"]}},render:r=>a.jsx("div",{style:{background:r.variant==="Overlay"?"var(--color-accent-peach-strong)":r.appearance==="Inverse"&&r.variant!=="Primary"?"var(--color-bg-brand)":"var(--color-bg-canvas)",padding:24,borderRadius:24,display:"flex",justifyContent:"center"},children:a.jsx(n,{...r})})},t={},b=["Primary","Secondary","Tertiary","Overlay"],o={parameters:{controls:{disable:!0}},render:()=>a.jsxs("div",{style:{display:"grid",gap:12},children:[["Default","Inverse"].map(r=>a.jsxs("div",{style:{display:"flex",gap:16,padding:16,borderRadius:16,background:r==="Inverse"?"var(--color-bg-brand)":"var(--color-bg-canvas)"},children:[b.filter(e=>!(e==="Overlay"&&r==="Inverse")).map(e=>a.jsx(n,{icon:e==="Overlay"?"arrow-right":"arrow-left",label:`${e} ${r}`,variant:e,appearance:r},e)),a.jsx(n,{icon:"arrow-left",label:"Loading",appearance:r,loading:!0})]},r)),a.jsxs("div",{style:{display:"flex",gap:16,padding:16,borderRadius:16,background:"var(--color-accent-peach-strong)"},children:[a.jsx(n,{icon:"arrow-right",label:"Overlay M",variant:"Overlay",size:"M"}),a.jsx(n,{icon:"arrow-right",label:"Overlay L",variant:"Overlay",size:"L"})]})]})};var s,i,l;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(l=(i=t.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var c,d,p,v,y;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(p=(d=o.parameters)==null?void 0:d.docs)==null?void 0:p.source},description:{story:"Every Type × Appearance, each on the surface it belongs to.",...(y=(v=o.parameters)==null?void 0:v.docs)==null?void 0:y.description}}};const m=["Playground","AllTypes"],x=Object.freeze(Object.defineProperty({__proto__:null,AllTypes:o,Playground:t,__namedExportsOrder:m,default:u},Symbol.toStringTag,{value:"Module"}));export{t as P,x as S};
