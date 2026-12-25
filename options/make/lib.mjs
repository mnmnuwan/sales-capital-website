import * as fk from 'fontkit';import fs from 'node:fs';
const F={};export const font=(n,v)=>{const k=n+JSON.stringify(v||'');if(F[k])return F[k];let f=fk.create(fs.readFileSync(n));if(v)f=f.getVariation(v);return F[k]=f};
export const N=(p,w=400)=>`node_modules/@fontsource/${p}/files/${p}-latin-${w}-normal.woff2`;
// text -> glyph outlines at size 1000/em, with true ink box
export const run=(f,t)=>{const r=f.layout(t),s=1000/f.unitsPerEm;let x=0;const gl=[];r.glyphs.forEach((g,i)=>{const p=r.positions[i],b=g.path.bbox;gl.push({ch:t[i],x:x*s,adv:p.xAdvance*s,d:g.path.scale(s,-s).toSVG().replace(/-?\d+\.\d+/g,m=>(+m).toFixed(1)),b:[b.minX*s,-b.maxY*s,b.maxX*s,-b.minY*s]});x+=p.xAdvance});
 const k=gl.filter(g=>isFinite(g.b[0])&&g.b[2]>g.b[0]);return{gl,x0:Math.min(...k.map(g=>g.x+g.b[0])),x1:Math.max(...k.map(g=>g.x+g.b[2])),y0:Math.min(...k.map(g=>g.b[1])),y1:Math.max(...k.map(g=>g.b[3]))}};
// draw with ink starting at x, baseline y; by width w or size z
export const put=(f,t,{x=0,y=0,w,z,c='#1B1F3B',a='',mid})=>{const r=run(f,t);const s=w?w/(r.x1-r.x0):z/1000,W=(r.x1-r.x0)*s,X=(mid?x-W/2:x)-r.x0*s;return{svg:`<g fill="${c}" transform="translate(${X.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})" ${a}>${r.gl.filter(g=>g.d).map(g=>`<path transform="translate(${g.x.toFixed(1)} 0)" d="${g.d}"/>`).join('')}</g>`,s,W,up:-r.y0*s,dn:r.y1*s}};
