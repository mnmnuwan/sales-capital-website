import logo from '../../assets/logo.png';
import {J,C,fig} from './pit-data.js';
const $=i=>document.getElementById(i),svg=$('ps-s');
// Pit stop: scrolling drives the car in, services it and sends it off. Tapping a crew member takes them away.
const cl=x=>Math.min(1,Math.max(0,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},lp=(a,b,x)=>a+(b-a)*x;
// one crew member seen from above, facing +y
const tyre=(w,h)=>`<rect x="${-w/2+4}" y="${-h/2+5}" width="${w}" height="${h}" rx="9" fill="#1B1F3B" opacity=".2"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="9" fill="#22232B"/><path d="M${-w/2+10} ${-h/2+2}v${h-4}M${w/2-10} ${-h/2+2}v${h-4}" stroke="#4A4C58" stroke-width="3"/><path class="bd" d="M${-w/2+5} ${-h/2+7}h${w-10}M${-w/2+5} ${h/2-7}h${w-10}" stroke="#777" stroke-width="5"/>`;
const mir=d=>`<path d="${d}"/><path d="${d}" transform="scale(1-1)"/>`.replace(/1-1/,'1 -1');
const W4=[[235,-92,80,46],[235,92,80,46],[-255,-94,90,58],[-255,94,90,58]];
const car=`<g id="ps-sh" opacity=".22" fill="#1B1F3B"><path d="M-392-98H-334V-30L-215-62-150-88H60L150-36 346-14V-106H398V106H346V14L150 36 60 88H-150L-215 62-334 30V98H-392z"/></g>
<g id="ps-wh">${W4.map(([x,y,w,h],i)=>`<g id="ps-w${i}">${tyre(w,h)}</g>`).join('')}</g>
<g stroke="#1B1F3B" stroke-width="6" stroke-linecap="round" fill="none">${mir('M262 74L205 20M205 74L176 26M-232 68L-196 34M-280 68L-300 20')}</g>
<g stroke="#1B1F3B" stroke-width="2.500">
<g fill="#1B1F3B"><rect x="-392" y="-98" width="58" height="196" rx="5"/></g><rect x="-384" y="-88" width="18" height="176" fill="${C.r}" stroke="none"/><rect x="-360" y="-88" width="16" height="176" fill="${C.y}" stroke="none"/>
<path d="M150-34L60-88H-150L-215-62-330-26V26L-215 62-150 88H60L150 34z" fill="#1B1F3B"/>
<g id="ps-fw"><path d="M338-20C350-60 350-90 346-106H398C404-60 404 60 398 106H346C350 90 350 60 338 20z" fill="#fff"/><g class="nw"><path d="M338-20C350-60 350-90 346-106H398C404-60 404 60 398 106H346C350 90 350 60 338 20z" fill="${C.r}"/><path d="M380-104Q388 0 380 104" stroke="#fff" stroke-width="5" fill="none"/></g></g>
<path d="M372-10Q386 0 372 10L150 32C95 40 85 78 30 80H-110C-190 78-230 28-345 16V-16C-230-28-190-78-110-80H30C85-78 95-40 150-32z" fill="${C.y}"/>
<path d="M372-10Q386 0 372 10L300 17.500V-17.500z" fill="${C.r}"/>
<g stroke="none">${mir('M34-74C76-70 88-46 104-36L78-30C62-44 40-54 10-56z').replace(/<path/g,`<path fill="${C.r}"`)}</g>
<path d="M-248-24Q-256 0-248 24L-196 37H-28Q-14 37-14 24V-24Q-14-37-28-37H-196z" fill="#fff"/></g>
<image href="${logo.src}" x="-216" y="-29" width="194" height="58"/>
<text x="258" y="11" style="font:700 34px 'Gemunu Libre','Arial Narrow',sans-serif;text-anchor:middle">10</text>
<path d="M112 0Q104-29 58-29H28Q8-29 8 0T28 29H58Q104 29 112 0z" fill="#1B1F3B"/>
<circle cx="46" r="19" fill="#fff" stroke="#1B1F3B" stroke-width="2"/><path d="M27 0h26" stroke="${C.b}" stroke-width="8"/><path d="M57-14A19 19 0 0 1 57 14Q51 0 57-14z" fill="#1B1F3B"/>
<path id="ps-gl" d="M60-22l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" opacity="0"/>
<path d="M112 0H86M86 0Q82-30 30-32M86 0Q82 30 30 32" fill="none" stroke="#1B1F3B" stroke-width="7" stroke-linecap="round"/><path d="M112 0H86M86 0Q82-30 30-32M86 0Q82 30 30 32" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;
const ground=`<rect x="-2600" y="-900" width="5200" height="1800" fill="#BDBBB5"/><rect x="-2600" y="-152" width="5200" height="304" fill="#A9A7A1"/>
<path d="M-2600-152H2600M-2600 152H2600" stroke="#fff" stroke-width="6"/>
<path d="M-2600-92h2350M-2600 92h2350" stroke="#6E6C68" stroke-width="30" opacity=".28"/><path d="M-250-92h1300M-250 92h1300" stroke="#6E6C68" stroke-width="22" opacity=".18"/>
<path d="M-420-126H424V126H-420z" fill="none" stroke="${C.y}" stroke-width="9"/><path d="M424-126v252" stroke="#fff" stroke-width="14"/>
${W4.map(([x,y])=>`<path d="M${x-58} ${y*1.0-40}v80M${x+58} ${y-40}v80" stroke="${C.y}" stroke-width="5"/>`).join('')}`;
svg.innerHTML=`<g id="ps-world">${ground}<g id="ps-sp" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0"><path d="M-430-90h-210M-450-34h-330M-440 30h-250M-430 92h-300"/></g><path id="ps-hose" fill="none" stroke="#1B1F3B" stroke-width="11" stroke-linecap="round"/><path id="ps-flow" fill="none" stroke="${C.y}" stroke-width="4" stroke-dasharray="14 16" stroke-linecap="round"/><g id="ps-car">${car}</g><path id="ps-jk" stroke="#1B1F3B" stroke-width="12" stroke-linecap="round"/><g id="ps-rad" fill="none" stroke="${C.b}" stroke-width="6" stroke-linecap="round"><path d="M46 38a30 30 0 0 0 36 0"/><path d="M36 52a46 46 0 0 0 56 0"/><path d="M26 66a62 62 0 0 0 76 0"/></g></g>`+
J.map((j,i)=>`<g class="crew" id="ps-c${i}" role="button" tabindex="0"><rect class="hit" rx="14"/><circle class="gh" r="30" fill="none" stroke="#1B1F3B" stroke-width="3" stroke-dasharray="8 8"/><g class="f">${j.k==='wipe'?'<path class="tl" d="M0 30V62M-16 64H16" stroke="#1B1F3B" stroke-width="7" stroke-linecap="round"/>':j.k==='tyre'?'<path class="tl" d="M0 26V46" stroke="#D9D9DE" stroke-width="12"/>':j.k==='fuel'?'<path class="tl" d="M0 26V50" stroke="#1B1F3B" stroke-width="14"/>':''}${fig(C[j.c])}</g><g class="t"><text font-size="23"><tspan class="a">${j.l[0]}</tspan><tspan class="b">${j.l[1]}</tspan></text></g></g>`).join('')+
`<g id="ps-bd"><path id="ps-po" stroke="#1B1F3B" stroke-width="7"/><g id="ps-di"><circle r="37" fill="#fff" stroke="#1B1F3B" stroke-width="2"/><circle id="ps-dc" r="31"/><text id="ps-dt" y="8" font-size="22" style="fill:#fff"></text></g></g>`;
const E=J.map((j,i)=>{const g=$('ps-c'+i);return{g,f:g.querySelector('.f'),t:g.querySelector('.t'),a:g.querySelector('.a'),b:g.querySelector('.b'),h:g.querySelector('.hit'),gh:g.querySelector('.gh'),ft:g.querySelectorAll('.ft ellipse'),tl:g.querySelector('.tl'),pu:0,pv:0,out:0,walk:0}});
// ---- layout: car drives right on wide screens and up on phones
let V=false,S=1,HO=74;const map=(u,v)=>V?[v,-u]:[u,v];
const IDLE=196,PARK=1.9;
const lab=j=>V?[j.side*IDLE,-j.u+58]:[j.u,j.side<0?-272:262];
function size(){const w=svg.clientWidth,h=svg.clientHeight;if(!w||!h)return;V=w<720;S=V?Math.min(w/600,.95,h/1165):Math.min(w/1220,1.15,h/625);HO=V?62:74;const H=h/S,W=w/S;svg.setAttribute('viewBox',`${-W/2} ${-H/2} ${W} ${H}`);$('ps-world').setAttribute('transform',V?'rotate(-90)':'');
J.forEach((j,i)=>{const e=E[i],[x,y]=lab(j);e.a.setAttribute('x',x);e.b.setAttribute('x',x);e.a.setAttribute('y',y);e.b.setAttribute('y',y+(V?27:25));const wide=V&&W>860,tx=wide?j.side*(IDLE+50):x;if(wide){e.a.setAttribute('x',tx);e.b.setAttribute('x',tx);e.a.setAttribute('y',-j.u-4);e.b.setAttribute('y',-j.u+27)}e.t.style.textAnchor=wide?(j.side<0?'end':'start'):'middle';const [ix,iy]=map(j.u,j.side*IDLE),fs=V?Math.max(24,Math.min(36,14.500/S)):Math.max(23,Math.min(30,15.500/S));e.t.firstChild.setAttribute('font-size',fs);
const hw=V?92:74;e.h.setAttribute('x',ix-hw);e.h.setAttribute('width',hw*2);const y0=wide?iy-48:Math.min(iy-38,y-26),y1=wide?iy+48:Math.max(iy+38,y+36);if(wide){e.h.setAttribute('x',j.side<0?-W/2+8:IDLE-46);e.h.setAttribute('width',W/2-8-IDLE+46)}e.h.setAttribute('y',y0);e.h.setAttribute('height',y1-y0);e.gh.setAttribute('cx',ix);e.gh.setAttribute('cy',iy)});draw(.001)}

let t=0,goal=0,K=0,hush=false;const gone=new Set(),when=J.map(j=>PARK+j.s);
const goAt=()=>Math.max(...J.map((j,i)=>when[i]+j.d))+.45;
const isDone=(i,T)=>{const j=J[i];if(gone.has(i))return false;if(j.k==='board')return gone.size===0&&T>=goAt();return T>=when[i]+j.d*.82};
function draw(dt){const T=t,G=goAt(),wait=gone.size>0,ex=wait?0:cl((T-G-.35)/1.25);
 const cu=T<PARK-.2?-1500*Math.pow(1-cl(T/(PARK-.2)),2.4):ex*ex*1700,jk=J.length-1;
 const up=gone.has(jk)?0:sm((T-when[jk]-.45)/.3)*(1-sm((T-G+.35)/.25));
 $('ps-car').setAttribute('transform',`translate(${cu.toFixed(1)}) scale(${(1+up*.035).toFixed(4)})`);$('ps-sh').setAttribute('transform',`translate(${5+up*9} ${7+up*12})`);
 $('ps-sp').setAttribute('transform',`translate(${cu})`);$('ps-sp').setAttribute('opacity',T<PARK-.2?cl(1-T/1.1)*.8:cl(ex*3)*.85);
 let n=0;
 J.forEach((j,i)=>{const e=E[i],p=j.d?cl((T-when[i])/j.d):0,near=sm(p/.16)*(1-sm((p-.84)/.16)),off=gone.has(i);if(isDone(i,T))n++;
  let u=j.u,v=j.side*IDLE,rot=j.side<0?0:180,tool=0;
  if(j.k==='tyre'){const [x,y,w,h]=W4[j.w],pull=off?0:sm((p-.26)/.16)*(1-sm((p-.54)/.2))*62,wy=y+j.side*pull,sp=off?0:(p>.18&&p<.26||p>.74&&p<.83)?1:0,wg=$('ps-w'+j.w);wg.setAttribute('transform',`translate(${x} ${wy})`);wg.querySelector('.bd').setAttribute('stroke',!off&&p>.48?C.y:'#8b8b8b');
   v=lp(v,j.side*(Math.abs(y)+h/2+(sp?40:32)),near)+j.side*pull*(near>.5?1:near*2);v+=sp*Math.sin(K*70)*1.6}
  if(j.k==='wing'){v=lp(v,-146,near);u=lp(u,374,near)+Math.sin(K*16)*3*(p>.2&&p<.8);const q=off?0:sm((p-.3)/.4),nw=document.querySelector('#ps-fw .nw');nw.setAttribute('transform',`translate(0 ${-106*(1-q)}) scale(1 ${Math.max(q,.001)})`);nw.setAttribute('opacity',q>0?1:0)}
  if(j.k==='wipe'){v=lp(v,-104,near);u=lp(u,54,near)+Math.sin(K*13)*11*(p>.18&&p<.82);$('ps-gl').setAttribute('opacity',!off&&p>.6?.5+.5*Math.sin(K*8):0)}
  if(j.k==='radio'){v=lp(v,128,near);const on=!off&&p>.16&&p<.84;[...$('ps-rad').children].forEach((c,q)=>c.setAttribute('opacity',on&&Math.floor(K*6)%4>q?1:0))}
  if(j.k==='fuel'){v=lp(v,-134,near)}
  if(j.k==='jack'){const q=sm((T-when[i])/.4)*(1-sm((T-G+.1)/.4));u=lp(j.u,-470,q);v=lp(v,0,q);rot=lp(180,270,q);tool=q}
  if(j.k==='board'){const q=sm((T-PARK+.7)/.5)*(1-sm((T-G+.05)/.4));u=lp(j.u,530,q);v=lp(v,0,wait&&off?0:q);rot=lp(180,90,q)}
  e.out+=((off?1:0)-e.out)*(dt?1-Math.exp(-dt*6):1);v+=j.side*e.out*190;
  const mv=dt?Math.hypot(u-e.pu,v-e.pv)/dt:0;e.pu=u;e.pv=v;e.walk+=(cl((mv-20)/90)-e.walk)*.3;const k=Math.sin(K*22)*9*e.walk;e.ft[0].setAttribute('cy',2+k);e.ft[1].setAttribute('cy',2-k);
  const [x,y]=map(u,v);e.f.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(rot-(V?90:0)).toFixed(1)}) scale(1.08)`);e.f.setAttribute('opacity',cl(1-e.out*1.25));e.gh.setAttribute('opacity',e.out);if(e.tl)e.tl.setAttribute('opacity',near);
  const d=isDone(i,T);e.b.textContent=j.l[1]+(d?' ✓':'');e.t.setAttribute('opacity',off?.75:1);e.t.firstChild.setAttribute('text-decoration',off?'line-through':'none');
  if(j.k==='jack'){const a=tool>.6&&!off;$('ps-jk').setAttribute('d',`M${u+38} ${v}H-392`);$('ps-jk').setAttribute('opacity',a?1:0)}
  if(j.k==='fuel'){const d1=`M${u} ${v}C${u+20} ${v-50} ${u+HO} ${v-20} ${u+HO} -300V-900`,on=e.out<.5;$('ps-hose').setAttribute('d',d1);$('ps-flow').setAttribute('d',d1);$('ps-hose').setAttribute('opacity',on?near:0);$('ps-flow').setAttribute('opacity',on&&near>.95?1:0);$('ps-flow').setAttribute('stroke-dashoffset',-K*120)}
  if(j.k==='board'){const go=!wait&&T>=G-.1,q=sm((T-PARK+.7)/.5)*(1-sm((T-G+.05)/.4)),[hx,hy]=map(lp(u,u-36,q),lp(v-36,v,q)),[dx,dy]=map(lp(u,u-76,q),lp(v-76,v,q));$('ps-po').setAttribute('d',`M${hx} ${hy}L${dx} ${dy}`);$('ps-di').setAttribute('transform',`translate(${dx} ${dy})`);$('ps-dc').setAttribute('fill',go?C.g:C.r);$('ps-dt').textContent=go?'GO':'STOP';$('ps-bd').setAttribute('opacity',cl(1-e.out*1.5))}
 });
 $('ps-n').textContent=n+'/10';
 const msg=wait||hush?'':T>=G?'Go! All ten jobs were done together.':T<PARK?'Here comes your campaign.':'All ten work at the same time.';if(!wait&&msg!==say.cur)say(msg)}
function say(a,b){say.cur=b?null:a;const m=$('ps-m');m.replaceChildren();const s=document.createElement('b');s.textContent=a;m.append(s);if(b)m.append(b)}
const low=n=>n.startsWith('SEO')?n:n[0].toLowerCase()+n.slice(1);
function sync(){const l=[...gone].pop();$('ps-back').hidden=l===undefined;
 if(l!==undefined){say(`No ${gone.size>1?[...gone].map(i=>low(J[i].n)).join(', no '):low(J[l].n)}, so the car stays here.`,J[l].miss);$('ps-back').textContent=gone.size>1?'Bring them all back':'Bring them back'}
 J.forEach((j,i)=>{E[i].g.setAttribute('aria-label',(gone.has(i)?'Bring back the ':'Take away the ')+low(j.n));E[i].g.setAttribute('aria-pressed',gone.has(i))})}

const END=goAt()+1.7;
export const setP=p=>{goal=.15+p*(END-.15)};
export const jump=v=>{t=goal=v};
export function away(i){gone.has(i)?gone.delete(i):gone.add(i);if(t<PARK)goal=t=PARK+.1;if(gone.size&&t>goAt()-.3)t=goAt()-.3;say.cur=null;sync()}
export const tick=dt=>{K+=dt;const G=gone.size?Math.min(goal,goAt()-.3):goal;t+=(G-t)*(1-Math.exp(-dt*7));draw(dt)};
export const resize=size;
export function init(){J.forEach((j,i)=>{E[i].g.addEventListener('click',()=>away(i));E[i].g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();away(i)}})});$('ps-back').onclick=()=>{gone.clear();say.cur=null;sync()};sync();size()}
export const state=()=>({t,gone:[...gone],n:$('ps-n').textContent,msg:$('ps-m').textContent,car:$('ps-car').getAttribute('transform'),go:goAt()});
