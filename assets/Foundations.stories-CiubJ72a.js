import{j as e}from"./jsx-runtime-BYYWji4R.js";import{t as o}from"./tokens-DTt7WaJi.js";import{i as I,I as $}from"./Icon-BDBSMS6i.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";const N={title:"Foundations",parameters:{layout:"padded",controls:{disable:!0},actions:{disable:!0}}},O={display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(150px, 1fr))",gap:12},a={font:"500 12px Manrope",color:"var(--color-text-secondary)",wordBreak:"break-all"},s={render:()=>e.jsx("div",{style:O,children:Object.keys(o.color).map(r=>e.jsxs("div",{children:[e.jsx("div",{style:{height:56,borderRadius:12,border:"1px solid var(--color-border-default)",background:`var(--color-${r.replace(/\//g,"-")})`}}),e.jsx("div",{style:a,children:r})]},r))})},n={name:"Paint (artwork only)",render:()=>e.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:Object.keys(o.paint).map(r=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:56,height:56,borderRadius:999,border:"1px solid var(--color-border-default)",background:`var(--paint-${r})`}}),e.jsxs("div",{style:a,children:["paint/",r]})]},r))})},t={render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:16},children:Object.keys(o.typography).map(r=>e.jsxs("div",{children:[e.jsx("div",{style:a,children:r}),e.jsx("div",{className:`dd-text-${r.replace("/","-")}`,children:"Draw a big yellow moon"})]},r))})},d={render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Object.keys(o.space).map(r=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("span",{style:{...a,width:80},children:["space/",r]}),e.jsx("span",{style:{height:16,width:`var(--space-${r})`,background:"var(--color-action-primary-bg)",borderRadius:4}})]},r))})},i={render:()=>e.jsx("div",{style:O,children:Object.keys(I).map(r=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx($,{name:r}),e.jsx("span",{style:a,children:r})]},r))})};var l,c,p;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <div style={grid}>
      {Object.keys(tokens.color).map(k => <div key={k}>
          <div style={{
        height: 56,
        borderRadius: 12,
        border: '1px solid var(--color-border-default)',
        background: \`var(--color-\${k.replace(/\\//g, '-')})\`
      }} />
          <div style={cap}>{k}</div>
        </div>)}
    </div>
}`,...(p=(c=s.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var y,m,v;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Paint (artwork only)',
  render: () => <div style={{
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap'
  }}>
      {Object.keys(tokens.paint).map(k => <div key={k} style={{
      textAlign: 'center'
    }}>
          <div style={{
        width: 56,
        height: 56,
        borderRadius: 999,
        border: '1px solid var(--color-border-default)',
        background: \`var(--paint-\${k})\`
      }} />
          <div style={cap}>paint/{k}</div>
        </div>)}
    </div>
}`,...(v=(m=n.parameters)==null?void 0:m.docs)==null?void 0:v.source}}};var x,g,u;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  }}>
      {Object.keys(tokens.typography).map(k => <div key={k}><div style={cap}>{k}</div><div className={\`dd-text-\${k.replace('/', '-')}\`}>Draw a big yellow moon</div></div>)}
    </div>
}`,...(u=(g=t.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var h,k,b;d.parameters={...d.parameters,docs:{...(h=d.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 8
  }}>
      {Object.keys(tokens.space).map(k => <div key={k} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }}>
          <span style={{
        ...cap,
        width: 80
      }}>space/{k}</span>
          <span style={{
        height: 16,
        width: \`var(--space-\${k})\`,
        background: 'var(--color-action-primary-bg)',
        borderRadius: 4
      }} />
        </div>)}
    </div>
}`,...(b=(k=d.parameters)==null?void 0:k.docs)==null?void 0:b.source}}};var j,f,w;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <div style={grid}>
      {(Object.keys(iconPaths) as IconName[]).map(k => <div key={k} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }}><Icon name={k} /><span style={cap}>{k}</span></div>)}
    </div>
}`,...(w=(f=i.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};const T=["Colors","Paint","Typography","Spacing","Icons"];export{s as Colors,i as Icons,n as Paint,d as Spacing,t as Typography,T as __namedExportsOrder,N as default};
