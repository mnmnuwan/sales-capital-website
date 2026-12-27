import {mascot} from '../../characters/peacock.js';
import {S,A,B,item,palm,lotus,person,mono,L,PP,SK} from './street-art.js';
import T from '../../../content/landing-page.json';const TXT=T.street,N=S.length;
// Night street: scrolling switches the six services on. Visitors can also tap a light or a switch.
const $=i=>document.getElementById(i),svg=$('st-s'),still=false;
const ORDER=S.map(s=>s.k),home=k=>S.find(s=>s.ks.includes(k)).k;
let on=new Set(),off=new Set(),step=0,latest='',lay=null,P=[],kx=[],view={x0:0,W:1600};
function build(){const cw=svg.clientWidth,ch=svg.clientHeight;if(!cw||!ch)return;const tall=cw<900,k=tall?'tall':'wide',l=L[k],sc=Math.min(cw/l.W,ch/l.H,1.15),W=cw/sc,HH=ch/sc,x0=(l.W-W)/2;svg.setAttribute('viewBox',`${x0} ${l.H-HH} ${W} ${HH}`);
 const at=n=>`transform="translate(${l[n][0]} ${l[n][1]}) scale(${l[n][2]})"`,put=n=>`<g ${at(n)}>${B[n]||item(n)}</g>`,X=x0-20,WW=W+40,last=l.G[l.G.length-1];
 const stars=Array.from({length:46},(_,i)=>`<circle cx="${x0+(i*197.3)%W}" cy="${(i*83.7)%(tall?210:300)}" r="${i%5?1.6:2.6}"/>`).join('');
 const far=y=>{let s='';for(let x=x0-40,i=0;x<x0+W;i++){const w=60+(i*37)%50,h=(tall?90:130)+(i*71)%(tall?90:170);s+=`<rect x="${x}" y="${y-h}" width="${w}" height="${h}"/>`;x+=w+6}return s};
 const street=(y,h)=>`<rect x="${X}" y="${y-4}" width="${WW}" height="${h}" fill="#50558E"/><path d="M${X} ${y-4}h${WW}" stroke="#7A80BE" stroke-width="5"/>`;
 // cables: one from each item down to its own switch
 const base={video:[60,0],call:[230,0],act:[80,0],seo:[0,0],web:[85,0],brand:[-80,0],inf:[0,0],ads:[0,0],soc:[0,0],ev:[150,0]};const sw=[...$('st-w').children],sr=svg.getBoundingClientRect();
 kx=S.map((s,i)=>{const q=s.ks[0],p=l[q],x=p[0]+base[q][0]*p[2],r=sw[i]?.getBoundingClientRect();if(!tall){const tx=r&&r.width?x0+(r.left+r.width/2-sr.left)/sc:x0+W*(i+.5)/N;return `M${x} ${p[1]+8}V${650+i*8}H${tx}V${l.H+4}`}
  const left=x<340,lane=left?10+i*4:670-i*5;return p[1]>800?`M${x} ${p[1]+4}V${892}H340V${l.H+4}`:`M${x} ${p[1]+4}V${p[1]+20+(i%4)*5}H${lane}V${880+(i%3)*8}H${336+i}V${l.H+4}`});
 const cab=`<g pointer-events="none">${kx.map((d,i)=>`<path class="cg" data-c="${S[i].k}" d="${d}"/><path class="cb" data-c="${S[i].k}" d="${d}"/>`).join('')}</g>`;
 const G=l.G;svg.innerHTML=`<defs><linearGradient id="stg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${G[0]}"><stop offset="0" stop-color="#161A40"/><stop offset="1" stop-color="#4A3A7C"/></linearGradient></defs><rect x="${X}" y="-1500" width="${WW}" height="${G[0]+1500}" fill="url(#stg)"/><g id="st-gl" class="dim" opacity="0"><ellipse cx="${l.W/2}" cy="${G[0]}" rx="${l.W*.62}" ry="${tall?190:270}" fill="#C76A6A" opacity=".28"/><ellipse cx="${l.W/2}" cy="${G[0]}" rx="${l.W*.42}" ry="${tall?110:160}" fill="#F9BC15" opacity=".22"/></g><g fill="#fff" opacity=".75">${stars}</g><circle cx="${tall?330:560}" cy="${tall?64:84}" r="${tall?24:32}" fill="#FFF1C9"/><circle cx="${tall?341:574}" cy="${tall?57:75}" r="${tall?21:28}" fill="#1E2150"/>
 <g fill="#2B2F68">${far(G[0])}</g>${lotus(tall?292:470,G[0],tall?.62:.95)}${tall?palm(640,G[0],.7)+palm(262,G[0],.55):palm(600,G[0],1.1)+palm(1052,G[0],1.25)+palm(x0+20,G[0],1.1)+(W>1700?palm(x0+W-40,G[0],1.2):'')}
 ${put('tower')}${put('hall')}${put('video')}${put('call')}${put('ads')}
 ${tall?street(372,232)+put('soc')+`<rect x="${X}" y="462" width="${WW}" height="134" fill="#3E437C"/><path d="M${X} 462h${WW}" stroke="#6166A6" stroke-width="4"/>`+street(596,264)+`<rect x="${X}" y="690" width="${WW}" height="162" fill="#343970"/><path d="M${X} 690h${WW}" stroke="#565B9A" stroke-width="4"/>`+street(852,70):street(590,60)+`<rect x="${X}" y="642" width="${WW}" height="62" fill="#262B5C"/>`}
 ${tall?put('ev')+put('act')+`<rect x="${X}" y="876" width="${WW}" height="40" fill="#262B5C"/>`:''}${cab}
 <g id="st-pk" pointer-events="none" transform="translate(${tall?'292 374':'880 274'})">${mascot(tall?118:138)}</g>${put('shop')}${put('brand')}${put('web')}${tall?'':put('ev')+put('act')+put('soc')}${put('seo')}${put('inf')}<g id="st-cr" pointer-events="none">${PP.map((o,i)=>{const q={...o,sk:SK[i%4]};return`<g class="pp"><g class="fx">${person(z=>z,q)}<g class="dim pd">${person(mono,q)}</g></g></g>`}).join('')}</g>`;
 const cs=tall?.78:.98;P=[...svg.querySelectorAll('.pp')].map((g,i)=>{const o=P[i]||{};const n=PP.length,slot=(i%2?1:-1)*(tall?46:56)+(i%2?1:-1)*Math.floor(i/2)*(tall?36:34);return Object.assign(o,{g,fx:g.querySelector('.fx'),lg:g.querySelectorAll('.lg'),pd:g.querySelector('.pd'),y:l.crowd[1]+(i*5)%(tall?12:20),home:l.crowd[0]+slot,x:lay===k&&o.x!==undefined?o.x:x0+(i+.4)*W/n,dir:o.dir||(i%2?1:-1),s:cs,ph:i*1.7})});
 lay=k;view={x0,W};names();paint();move(0)}
function names(){const v=$('st-b').value.trim()||'Your brand';document.querySelectorAll('#street .bn').forEach(t=>{t.textContent=v;t.setAttribute('font-size',t.dataset.s);let w=0;try{w=t.getComputedTextLength()}catch{}if(w>+t.dataset.w)t.setAttribute('font-size',Math.max(7,t.dataset.s*t.dataset.w/w))});}

function paint(){svg.querySelectorAll('.it').forEach(g=>g.classList.toggle('on',on.has(home(g.dataset.k))));svg.querySelectorAll('[data-c]').forEach(g=>g.classList.toggle('on',on.has(g.dataset.c)));$('st-gl')?.setAttribute('opacity',on.size/N);const pk=$('st-pk');if(pk){pk.style.opacity=.35+.65*on.size/N;pk.classList.toggle('pk-on',on.size===N)}P.forEach(p=>p.pd.setAttribute('opacity',.78*(1-on.size/N)));
 [...$('st-w').children].forEach(b=>b.setAttribute('aria-checked',on.has(b.dataset.k)));$('st-n').textContent=on.size+'/'+N;$('st-back').hidden=!off.size;$('st-back').textContent=off.size>1?'Switch them back on':'Switch it back on'}
function say(a,b){const m=$('st-m'),s=document.createElement('b');s.textContent=a;m.replaceChildren(s,b)}
const by=k=>S.find(s=>s.k===k);
function update(){on=new Set(ORDER.slice(0,step).filter(k=>!off.has(k)));paint();const o=[...off].pop();
 if(o)say(by(o).n+' is off.',by(o).m);else if(!step)say(TXT.dark.title,TXT.dark.text);else if(step===N)say(TXT.lit.title,TXT.lit.text);else say(by(latest).n,by(latest).on)}
export function flip(k){if(off.has(k))off.delete(k);else if(on.has(k))off.add(k);else{step=ORDER.indexOf(k)+1;latest=k}update()}
export const setP=p=>{const n=Math.max(0,Math.min(N,Math.floor((p-.03)/.137)+(p>.03?1:0)));if(n===step)return;step=n;latest=ORDER[n-1]||'';off.clear();update()};
export const resize=()=>build();
function move(dt,t=0){P.forEach((p,i)=>{const stay=i<on.size*P.length/N;let v=0;if(stay){const d=p.home-p.x;if(Math.abs(d)>3){v=Math.sign(d)*95}else p.x=p.home}else v=p.dir*52;
 p.x+=v*dt;if(!stay){if(p.x>view.x0+view.W+50)p.x=view.x0-45;if(p.x<view.x0-50)p.x=view.x0+view.W+45}
 const face=v?Math.sign(v):p.home<L[lay].crowd[0]?1:-1,a=v?Math.sin(t*8+p.ph)*20:0;p.g.setAttribute('transform',`translate(${p.x.toFixed(1)} ${(p.y-(v?Math.abs(Math.sin(t*8+p.ph))*2:0)).toFixed(1)}) scale(${p.s})`);p.fx.setAttribute('transform',`scale(${face} 1)`);p.lg[0].setAttribute('transform',`rotate(${a.toFixed(1)} 0 -46)`);p.lg[1].setAttribute('transform',`rotate(${(-a).toFixed(1)} 0 -46)`)})}

let T0=0;export const tick=dt=>{T0+=dt;move(dt,T0)};
export function init(){
 $('st-w').onclick=e=>{const b=e.target.closest('[data-k]');if(b)flip(b.dataset.k)};
 svg.addEventListener('click',e=>{const g=e.target.closest('.it');if(g)flip(home(g.dataset.k))});
 $('st-back').onclick=()=>{off.clear();update()};
 const q=(new URLSearchParams(location.search).get('brand')||'').trim();if(/^[\p{L}\p{M}\p{N} '&.\-]{2,22}$/u.test(q))$('st-b').value=q;
 $('st-b').addEventListener('input',names);build();update();document.fonts.ready.then(names)}
export const state=()=>({n:on.size,off:[...off],msg:$('st-m').textContent});
