import {mascot} from '../../characters/peacock.js';
import {C,person,UP,FO,SK,TUK} from './ride-art.js';
// Guarantee ride: scrolling drives the three-wheeler through 3 months, then to the result.
const $=i=>document.getElementById(i),svg=$('rd-s');let K=0,hit=0,was=false;
// ---- the road
const END3=2700,ENDB=4050,H=500,GY=440;
let sc=1,W=1200,y0=0,way='b';
const palm=(x,s=1,y=GY-62)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round"><path d="M0 0Q14-80 4-170" stroke="#8A6A4A" stroke-width="12"/><path d="M4-170Q-40-204-82-168M4-170Q-30-172-64-128M4-170Q44-206 88-172M4-170Q38-172 66-126M4-170Q0-214-30-226M4-170Q14-212 44-224" stroke="#2A8A50" stroke-width="13"/></g>`;
const shop=(x,w,h,c,a)=>{const y=GY-62;return`<g transform="translate(${x} ${y})"><rect y="${-h}" width="${w}" height="${h}" fill="${c}"/><rect x="-6" y="${-h-10}" width="${w+12}" height="12" fill="#fff"/>${h>150?Array.from({length:Math.floor(w/52)},(_,i)=>`<rect x="${16+i*52}" y="${-h+22}" width="28" height="34" fill="#fff" opacity=".75"/>`).join(''):''}<rect x="14" y="-66" width="${w*.5}" height="42" fill="#DDF1FA"/><rect x="${w-46}" y="-72" width="32" height="72" fill="#1B1F3B" opacity=".75"/><path d="M4-92H${w-4}L${w+6}-72H-6z" fill="${a}"/></g>`};
const sign=(x,t)=>`<g transform="translate(${x} ${GY-52})"><path d="M0 0V-140" stroke="#5A5F80" stroke-width="9"/><rect x="-62" y="-196" width="124" height="60" rx="6" fill="#1F7F3A" stroke="#fff" stroke-width="4"/><text y="-154" font-size="${t.length>7?30:36}" fill="#fff">${t}</text></g>`;
const tea=(x,w)=>{let s='';for(let r=0;r<4;r++)for(let i=0;i<w/46;i++)s+=`<ellipse cx="${x+i*46+(r%2)*23}" cy="${GY-128+r*20}" rx="25" ry="14" fill="${r%2?'#2F8B4C':'#3A9C59'}"/>`;return s};
const boat=(x,y,c)=>`<path d="M${x} ${y}h90l-14 17h-62z" fill="${c}"/><path d="M${x+42} ${y}V${y-66}L${x+86} ${y-9}H${x+42}" fill="#fff" stroke="#8A6A4A" stroke-width="3"/>`;
const ARCH=`<g transform="scale(1 .92)"><rect id="zt-rd" x="-139" y="-318" width="278" height="318" fill="none"/><path d="M-150-6V-330M150-6V-330" stroke="${C.b}" stroke-width="22"/><path d="M-176-398H176V-318H-176z" fill="${C.r}" stroke="#fff" stroke-width="5"/><text y="-341" font-size="58" fill="#fff">Your result</text>${Array.from({length:9},(_,i)=>`<path d="M${-162+i*36}-316h36l-18 26z" fill="${[C.y,C.g,C.p,C.b][i%4]}"/>`).join('')}<path d="M-150-398V-440L-104-425L-150-410M150-398V-440L196-425L150-410" fill="${C.y}" stroke="${C.k}" stroke-width="3"/><g class="rd-pk far" transform="translate(372 6) scale(1 1.087)">${mascot(250)}</g><g class="rd-pk near" transform="translate(0 -399) scale(1 1.087)">${mascot(168)}</g></g>`;
svg.innerHTML=`<circle id="rd-sun" cy="92" r="40" fill="${C.y}"/><g id="rd-cl" fill="#fff" opacity=".85">${[200,760,1350,1900,2500].map((x,i)=>`<path d="M${x} ${90+i%3*34}q4-26 30-24q14-26 42-14q26-8 32 16q24 2 22 22z"/>`).join('')}</g>
<g id="rd-hl"><path d="M-900 ${GY-60}${Array.from({length:12},(_,i)=>`Q${-750+i*340} ${GY-260-(i*67)%80} ${-560+i*340} ${GY-120-(i*31)%30}`).join('')}V${GY-60}z" fill="#9CCDB0"/><path d="M-900 ${GY-60}${Array.from({length:14},(_,i)=>`Q${-790+i*290} ${GY-190-(i*53)%60} ${-640+i*290} ${GY-96}`).join('')}V${GY-60}z" fill="#74B78D"/></g>
<g id="rd-w"><path d="M-1400 ${GY-150}H900V${GY-50}H-1400z" fill="#B7D9C4"/><path d="M900 ${GY-142}H2010V${GY-60}H900z" fill="#3F86BF"/><path d="M940 ${GY-116}h80M1180 ${GY-104}h110M1420 ${GY-122}h70M1660 ${GY-108}h100M1860 ${GY-124}h60" stroke="#8CC0E4" stroke-width="5" stroke-linecap="round"/><path d="M900 ${GY-78}H2010V${GY-50}H900z" fill="#F2DDA6"/>${boat(1090,GY-128,C.r)}${boat(1560,GY-134,C.p)}
<path d="M2010 ${GY-146}H6200V${GY-50}H2010z" fill="#2A7F46"/>${tea(2040,3600)}
${[[-1180,150,210,'#E58F6B',C.b],[-1010,190,150,'#F4D58A',C.r],[-800,140,240,'#8FA6DC',C.g],[-640,180,170,'#E7A7C0',C.b],[-430,150,220,'#F4D58A',C.p],[-250,170,160,'#8CCBB9',C.r],[-50,150,230,'#E58F6B',C.b],[230,190,160,'#8FA6DC',C.r],[450,140,210,'#F4D58A',C.g],[620,190,150,'#E7A7C0',C.p],[2200,170,130,'#F4D58A',C.r],[3180,150,130,'#8FA6DC',C.g]].map(a=>shop(...a)).join('')}
${palm(130,1)}${palm(870,1.15)}${palm(1000,.9)}${palm(1340,1.1)}${palm(1500,.85)}${palm(1800,1.15)}${palm(1950,.95)}${palm(2480,1)}${palm(3000,.95)}${palm(3440,1.1)}${palm(3700,.9)}
<rect x="-1400" y="${GY-62}" width="8000" height="26" fill="#D3D7E2"/><rect x="-1400" y="${GY-38}" width="8000" height="110" fill="#666B87"/><path d="M-1400 ${GY-36}H6600" stroke="#F0F1F6" stroke-width="4"/><path d="M-1400 ${GY+32}H6600" stroke="#fff" stroke-width="6" stroke-dasharray="60 44"/>
${sign(330,'Month 1')}${sign(1230,'Month 2')}${sign(2070,'Month 3')}<path id="rd-ln" d="M${END3+176} ${GY-36}V${H}" stroke="${C.y}" stroke-width="14"/><g id="rd-e3">${sign(END3+190,'3 months')}</g><g id="rd-ar">${ARCH}</g>
<g id="rd-f">${FO.map((o,i)=>`<g class="fo"><g class="n">${person({...o,sk:SK[i%4]})}</g><g class="u">${person({...o,sk:SK[i%4],arm:UP})}</g></g>`).join('')}</g><g id="rd-k">${TUK}</g><g id="rd-cf">${Array.from({length:34},(_,i)=>`<rect width="13" height="8" fill="${[C.y,C.r,C.g,C.p,C.b][i%5]}"/>`).join('')}</g></g>`;
const pk=svg.querySelectorAll('.rd-pk');
const fo=[...svg.querySelectorAll('.fo')].map(g=>({g,n:g.querySelector('.n'),u:g.querySelector('.u'),lg:[...g.querySelectorAll('.lg')]})),wh=svg.querySelectorAll('.wh'),bd=svg.querySelector('.bd'),cf=[...$('rd-cf').children];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=u=>{u=cl(u);const k=.12,v=1/(1-k);return u<k?v*u*u/2/k:u>1-k?1-v*(1-u)*(1-u)/2/k:v*(u-k/2)};
const T0=1.2,T3=12.2,TS=15.4,TB=21;
const end=()=>way==='a'?T3:TB,total=()=>end()+5.5;
const pos=t=>t<T3?END3*ease((t-T0)/(T3-T0)):way==='a'?END3:END3+(ENDB-END3)*ease((t-TS)/(TB-TS));
let said='';
function say(a,b=''){if(said===a+b)return;said=a+b;const s=document.createElement('b');s.textContent=a;$('rd-t').replaceChildren(s,b)}
function draw(t){const x=pos(t),v=(pos(t+.05)-pos(t-.05))/.1,done=t>=end(),free=way==='b'&&t>T3+.5,goal=way==='a'?END3:ENDB,a=cl((t-end())/1.4),A=a*a*(3-2*a);
 const cam=x-W*(W<800?.56:.6)+A*W*(W<800?.0:.1);$('rd-w').setAttribute('transform',`translate(${(-cam).toFixed(1)} 0)`);$('rd-hl').setAttribute('transform',`translate(${(-cam*.2).toFixed(1)} 0)`);$('rd-cl').setAttribute('transform',`translate(${(-cam*.1-K*4).toFixed(1)} ${(y0*.55).toFixed(1)})`);
 $('rd-k').setAttribute('transform',`translate(${x.toFixed(1)} ${GY+14})`);bd.setAttribute('transform',`translate(0 ${(done||v<5?Math.sin(K*26)*.5:Math.sin(K*15)*1.7).toFixed(2)})`);wh.forEach(w=>w.setAttribute('transform',`rotate(${(x/26*57.3%360).toFixed(1)})`));
 $('rd-ar').setAttribute('transform',`translate(${goal+(W<800?20:60)} ${GY-30})`);$('rd-e3').style.display=$('rd-ln').style.display=way==='a'?'none':'';
 const gap=W<800?40:52;fo.forEach((f,i)=>{const p=way==='a'?430+i*225:i<7?430+i*310:END3+260+(i-7)*330,off=235+i*gap,fx=x-off;let X=Math.max(p,fx),w=fx>p?v:0;
  if(done){const side=i%2?1:-1,gx=goal+(W<800?side*(i<2?205:225+(i-2)*9)-(side>0?0:0):side>0?215+(i>>1)*48:-225-(i>>1)*48),n=X+(gx-X)*A;w=a<1?(gx-X)*.7:0;X=n}
  const m=Math.abs(w)>8,sw=m?Math.sin(t*10+i*1.7)*24:0,up=done&&a>=1,j=up?Math.abs(Math.sin(K*6+i))*12:m?Math.abs(Math.sin(t*10+i*1.7))*3:0;
  f.g.setAttribute('transform',`translate(${X.toFixed(1)} ${(GY-44+cl((fx-p)/70)*30+(i*7)%22*cl((fx-p)/70)-j).toFixed(1)}) scale(${w<-8?-1.08:1.08} 1.08)`);f.n.style.display=up?'none':'';f.u.style.display=up?'':'none';f.lg.forEach((l,k)=>l.setAttribute('transform',`rotate(${(k%2?-sw:sw).toFixed(1)} 0 -46)`))});
 pk.forEach((g,i)=>{g.style.display=(i===1)===(W<800)?'':'none';g.classList.toggle('pk-on',done)});if(done&&!was)hit=K;was=done;const ct=done?K-hit:0;$('rd-cf').style.display=ct>0&&ct<4?'':'none';if(ct>0)cf.forEach((c,i)=>{const q=ct-(i%6)*.12;c.setAttribute('transform',`translate(${(goal+Math.sin(i*2.4)*(90+i*7)*cl(q*1.6)+20).toFixed(1)} ${(GY-330-Math.abs(Math.cos(i*1.7))*90*Math.sin(cl(q*1.2)*3.14)+Math.max(0,q-.4)*Math.max(0,q-.4)*60+q*40).toFixed(1)}) rotate(${(i*47+K*190).toFixed(0)})`)});
 const mo=Math.min(3,1+Math.floor(3*x/END3-.0001)||1),lab=done&&way==='a'?'Arrived':free?'Free':'Month '+Math.max(1,mo);
 if($('rd-m').textContent!==lab){$('rd-m').textContent=lab;$('rd-rf').textContent=lab;$('rd-rf').setAttribute('fill',free||lab==='Arrived'?'#6FE08F':C.y);$('rd-l').classList.toggle('f',free||lab==='Arrived')}
 $('rd-p').style.transform=`scaleX(${cl(way==='a'?x/END3:x<=END3?.7*x/END3:.7+.3*(x-END3)/(ENDB-END3)).toFixed(3)})`;
 if(done)way==='a'?say('We’ve arrived.','This is the result we agreed before we set off.'):say('We’ve arrived.','The extra time was free.');
 else if(way==='b'&&t>TS-.4)say('From here, our work is free.','You only cover the ad budget.');
 else if(way==='b'&&t>T3)say('3 months are up and we’re not there yet.','The meter stops. We don’t.');
 else if(t<T0+2)say('Your campaign goes live.','You set off alone, and the 3 months begin.');
 else if(mo<2)say('Month 1','People start to notice you.');else if(mo<3)say('Month 2','We put more behind what’s working.');else say('Month 3','More customers are following you.')}

let t=0,goal=0,p=0;
export function resize(){const cw=svg.clientWidth,ch=svg.clientHeight;if(!cw||!ch)return;sc=Math.min(cw<760?cw/640:1.25,ch/(H-14));W=cw/sc;y0=H-ch/sc;svg.setAttribute('viewBox',`0 ${y0} ${W} ${ch/sc}`);$('rd-sun').setAttribute('cx',W*.84);$('rd-sun').setAttribute('cy',Math.max(y0+66,Math.min(92,y0*.6+92)));draw(t)}
const mark=()=>{$('rd-a').setAttribute('aria-pressed',way==='a');$('rd-b').setAttribute('aria-pressed',way==='b')};
const aim=()=>{goal=.4+p*(end()+1.5-.4)};
export const setP=v=>{p=v;aim()};
export const jump=v=>{t=goal=v};
function pick(w){const d=way!==w;way=w;mark();if(d&&t>T3-2)t=T3-2;aim()}
export const tick=dt=>{K+=dt;t+=(goal-t)*(1-Math.exp(-dt*6));if(goal-t<.004&&goal>t)t=goal;draw(t)};
export function init(){$('rd-a').onclick=()=>pick('a');$('rd-b').onclick=()=>pick('b');mark();resize()}
export const state=()=>({t,way,meter:$('rd-m').textContent,msg:$('rd-t').textContent});
