import {mascot} from '../../characters/peacock.js';
import {put} from '../../characters/cast.js';
import {R,SAMPLE,fmt,full} from './score-data.js';
// Cricket scoreboard: every shot adds a result, the crowd fills up, and the floodlights come on for the final score.
const $=i=>document.getElementById(i),svg=$('sc-s'),C={y:'#F9BC15',b:'#2A3990',r:'#C9301F',g:'#1F7F3A',p:'#8E278F',k:'#1B1F3B'};
const cl=x=>Math.min(1,Math.max(0,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},lp=(a,b,x)=>a+(b-a)*x;
const F='font-family="Gemunu Libre,Arial Narrow,sans-serif" font-weight="700"',G='font-family="Figtree,Arial,sans-serif" font-weight="600"';
const A0=.05,SEG=.17,END=A0+SEG*R.length; // each shot takes 17% of the scroll
let W=0,H=0,u=1,gy=0,goal=0,t=0,K=0,cells=[],fans=[],groups=[],shown=-1,bx=0,by=0,hop=0,hopX=0,said='',E={};
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};

// one result on the board: label on the left, number plates on the right
function cell(i,x,y,w,h,z){const r=R[i],s=fmt(r.val,r.dec),pw=z*.68,fs=z,sf=z*.62;let q='',cx=x+w-14;
 if(r.suf){q+=`<text x="${cx}" y="${y+h/2+sf*.34}" ${G} font-size="${sf}" text-anchor="end" fill="#fff">${r.suf}</text>`;cx-=r.suf.length*sf*.45+9}
 const ds=[];for(let j=s.length-1;j>=0;j--){if(/\d/.test(s[j])){cx-=pw;ds.unshift({x:cx+pw/2,py:y+h/2,j});q+=`<rect ${i===R.length-1&&j===s.length-1?'id="zt-sc" ':''}x="${cx+1}" y="${y+h/2-z*.62}" width="${pw-2}" height="${z*1.24}" rx="3" fill="#0B0D24"/><g id="sc-${i}-${j}"><text x="0" y="${fs*.35}" ${F} font-size="${fs}" text-anchor="middle" fill="${i===R.length-1?C.y:'#fff'}"></text></g><path d="M${cx+1} ${y+h/2}h${pw-2}" stroke="#262B5C" stroke-width="1.5"/>`}
  else{cx-=z*.26;q+=`<text x="${cx+z*.13}" y="${y+h/2+fs*.35}" ${F} font-size="${fs}" text-anchor="middle" fill="#fff">${s[j]}</text>`}}
 if(r.pre)q+=`<text x="${cx-7}" y="${y+h/2+sf*.34}" ${G} font-size="${sf}" text-anchor="end" fill="#fff">${r.pre}</text>`;
 const ls=i===R.length-1&&w>500?30:18;
 return{q:`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#1D4A35"/><rect id="sc-h${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="${C.y}" stroke-width="3" opacity="0"/><text x="${x+14}" y="${y+h/2+ls*.35}" ${G} font-size="${ls}" fill="#fff">${r.label}</text>${q}`,ds,s,r}}

const batter=`<ellipse cx="4" cy="2" rx="44" ry="7" fill="#0B3B1D" opacity=".45"/><g stroke="#1B1F3B" stroke-width="2"><path d="M-16 0V-46H-2V0zM10 0V-46H24V0z" fill="#fff"/><path d="M-16-14h14M-16-30h14M10-14h14M10-30h14" /><path d="M-20-2H0V6H-20zM8-2H30V6H8z" fill="#fff"/></g><path d="M-17-44L-14-66H20L25-44H9L4-52-1-44z" fill="${C.b}"/><path d="M-16-62L-14-98Q-12-106-2-106H8Q18-106 20-98L22-62z" fill="${C.y}"/><rect x="-3" y="-114" width="12" height="12" fill="#8A5A3C"/><circle cx="4" cy="-124" r="14" fill="#8A5A3C"/><path d="M-12-122A16 16 0 0 1 19-128L26-125V-121H-11z" fill="${C.b}"/><path d="M20-120v12M25-120v9M14-109h12" stroke="${C.k}" stroke-width="2" fill="none"/>
<g id="sc-bat"><path d="M0 0L22 22" stroke="${C.k}" stroke-width="5" stroke-linecap="round"/><path d="M27 27L62 62" stroke="#1B1F3B" stroke-width="17" stroke-linecap="round"/><path d="M27 27L62 62" stroke="#E8C48A" stroke-width="13" stroke-linecap="round"/><path d="M-10-4L20 20M2-4L22 21" stroke="${C.y}" stroke-width="11" stroke-linecap="round"/><circle cx="21" cy="20" r="7" fill="#fff" stroke="${C.k}" stroke-width="1.5"/></g>`;

function size(){const w=svg.clientWidth,h=svg.clientHeight;if(!w||!h)return;W=w;H=h;u=Math.min(1.35,Math.max(.62,H/560));gy=H-138*u;
 const wide=W>=760,bw=wide?760:384,bh=wide?232:258,sh=92*u,ph=20*u,top=gy-ph-sh,sb=Math.min((W-20)/bw,(top-34)/bh,1.7),X=(W-bw*sb)/2,Y=Math.max(SAMPLE?17*sb+4:8,(top-bh*sb)*.5);
 cells=[];const n=R.length-1;if(wide){cells[n]=cell(n,12,12,736,92,60);for(let i=0;i<n;i++)cells[i]=cell(i,12+(i%2)*372,112+(i>>1)*56,364,48,32)}else{cells[n]=cell(n,10,10,364,58,34);for(let i=0;i<n;i++)cells[i]=cell(i,10,74+i*45,364,40,27)}
 const board=`<g transform="translate(${X} ${Y}) scale(${sb})"><path d="M${bw*.16} ${bh}V${bh+400}M${bw*.84} ${bh}V${bh+400}" stroke="#12153A" stroke-width="14"/><rect width="${bw}" height="${bh}" rx="8" fill="#12351F" stroke="#0B0D24" stroke-width="5"/>${cells.map(c=>c.q).join('')}${SAMPLE?`<g transform="translate(${bw/2} -2)"><rect x="-76" y="-13" width="152" height="26" rx="4" fill="${C.r}"/><text y="6" ${G} font-size="16" text-anchor="middle" fill="#fff">Sample numbers</text></g>`:''}</g>`;
 // stands and crowd
 const rows=4,gap=19*u,cols=Math.ceil(W/gap)+1,ng=Math.max(5,Math.round(W/110)),gs=Array.from({length:ng},()=>''),cs=[C.y,C.r,'#fff',C.g,'#5C6BD6',C.p,C.y],sk=['#8A5A3C','#A46F4A','#6E432B','#B98458'];let id=0;fans=[];
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){id++;const x=c*gap+(r%2?gap/2:0)-4,y=top+(r+1)*sh/rows+2;const k=Math.floor(rnd(id)*7);gs[Math.min(ng-1,Math.max(0,Math.floor(x/W*ng)))]+=`<g class="fan" data-o="${rnd(id+900).toFixed(3)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${u})" opacity="0"><path d="M-7 0V-8Q-7-14 0-14T7-8V0z" fill="${cs[k]}"/>${id%5===0?`<path d="M-6-9L-10-22M6-9L10-22" stroke="${cs[k]}" stroke-width="4" stroke-linecap="round"/>`:''}<circle cy="-18" r="5.500" fill="${sk[id%4]}"/>${id%11===0?`<path d="M9-10V-34" stroke="#ddd" stroke-width="1.500"/><path d="M9-34H25L21-29 25-24H9z" fill="${C.y}"/>`:''}</g>`}
 const seats=Array.from({length:rows},(_,r)=>`<rect y="${top+r*sh/rows}" width="${W}" height="${sh/rows}" fill="${r%2?'#343B7D':'#2D3370'}"/>`).join('');
 const lamp=x=>`<g transform="translate(${x} ${Math.max(16,Y*.7)}) scale(${u})"><path d="M0 0V900" stroke="#12153A" stroke-width="9"/><rect x="-44" y="-10" width="88" height="50" rx="4" fill="#12153A"/>${[0,1,2,3].map(i=>[0,1].map(j=>`<circle cx="${-31+i*21}" cy="${4+j*22}" r="8" fill="#6A70A8"/>`).join('')).join('')}<g class="lampon" opacity="0">${[0,1,2,3].map(i=>[0,1].map(j=>`<circle cx="${-31+i*21}" cy="${4+j*22}" r="8.500" fill="#FFF6D6"/>`).join('')).join('')}<circle cy="15" r="170" fill="url(#sc-gw)"/></g></g>`;
 const room=X>90*u;
 bx=wide?W*.30:W*.24;by=gy+88*u;
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 svg.innerHTML=`<defs><linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3990"/><stop offset=".55" stop-color="#7A4A92"/><stop offset="1" stop-color="#F0A24E"/></linearGradient><radialGradient id="sc-gw"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".6"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${gy}" fill="url(#sc-sky)"/><rect id="sc-nt" width="${W}" height="${gy}" fill="#161A40" opacity="0"/>${room?lamp(X*.42)+lamp(W-X*.42):''}
 ${board}<g>${seats}${gs.map((g,i)=>`<g class="gr" id="sc-g${i}">${g}</g>`).join('')}</g>
 <rect y="${gy-ph}" width="${W}" height="${ph}" fill="#fff"/>${Array.from({length:Math.ceil(W/(190*u))+1},(_,i)=>`<rect x="${i*190*u}" y="${gy-ph}" width="${95*u}" height="${ph}" fill="${[C.y,C.r,C.g,C.p][i%4]}"/><text x="${(i*190+142)*u}" y="${gy-ph*.27}" ${F} font-size="${15*u}" text-anchor="middle" fill="${C.b}">Sales Capital</text>`).join('')}
 <rect y="${gy}" width="${W}" height="${H-gy}" fill="#2E8B47"/>${[0,2,4].map(i=>`<rect y="${gy+(H-gy)*i/6}" width="${W}" height="${(H-gy)/6}" fill="#349650"/>`).join('')}<path d="M0 ${gy+7*u}H${W}" stroke="#fff" stroke-width="${3*u}"/>
 <path d="M${bx-70*u} ${by+16*u}L${bx-46*u} ${by-20*u}H${W+10}V${by+16*u}z" fill="#D9B47A"/><path d="M${bx+42*u} ${by+14*u}L${bx+58*u} ${by-18*u}" stroke="#fff" stroke-width="${3*u}"/>
 <rect id="sc-gl" y="${gy}" width="${W}" height="${H-gy}" fill="#FFF6D6" opacity="0"/>
 <g transform="translate(${bx-44*u} ${by-2*u}) scale(${u})"><path d="M-9 0V-58M0 0V-58M9 0V-58" stroke="#F3E2C0" stroke-width="5"/><path d="M-11-60H11" stroke="#F3E2C0" stroke-width="4"/></g>
 ${wide?`<g transform="translate(${W*.86} ${gy+26*u})">${put('loud',140*u,undefined,true)}</g>`:''}<g id="sc-pk" transform="translate(${W*(wide?.68:.74)} ${gy+34*u})">${mascot((wide?172:150)*u)}</g><g transform="translate(${bx} ${by}) scale(${u*1.04})">${batter}</g><circle id="sc-ball" r="${6.5*u}" fill="${C.r}" stroke="#fff" stroke-width="${1.5*u}" opacity="0"/>
 <g id="sc-pop" opacity="0"><rect x="${-52*u}" y="${-22*u}" width="${104*u}" height="${40*u}" rx="${5*u}" fill="${C.y}"/><text id="sc-px" y="${8*u}" ${F} font-size="${30*u}" text-anchor="middle" fill="${C.k}"></text></g>`;
 fans=[...svg.querySelectorAll('.fan')].map(e=>({e,o:+e.dataset.o,on:false}));groups=[...svg.querySelectorAll('.gr')];
 cells.forEach((c,i)=>c.ds.forEach(d=>{d.g=$(`sc-${i}-${d.j}`);d.t=d.g.firstElementChild;d.c=null;d.f=0}));
 E={bat:$('sc-bat'),ball:$('sc-ball'),pop:$('sc-pop'),px:$('sc-px'),nt:$('sc-nt'),gl:$('sc-gl'),lamps:[...svg.querySelectorAll('.lampon')],hl:R.map((_,i)=>$('sc-h'+i))};draw(1)}

function say(){let a,b;if(t<A0+.03){a='Every score starts at zero.';b='Scroll to bat.'}else if(t>END+.03){a='And we’re still batting.';b='The next score could be yours.'}else{const r=R[Math.min(R.length-1,Math.max(0,Math.floor((t-A0-.03)/SEG)))];a=full(r)+' '+r.what;b=r.line}
 if(said!==a){said=a;$('sc-m').innerHTML='<b></b><span></span>';$('sc-m').children[0].textContent=a;$('sc-m').children[1].textContent=b}}

function draw(dt){if(!W)return;
 // numbers
 cells.forEach((c,i)=>{const p=sm((t-A0-SEG*i-.035)/(SEG*.66)),s=fmt(c.r.val*p,c.r.dec).padStart(c.s.length,' ');
  for(const d of c.ds){const ch=s[d.j]===' '?'':s[d.j];d.f=Math.max(0,d.f-dt*13);if(d.c!==ch&&d.f<=0){d.c=ch;d.f=d.c===null?0:1}if(d.f<=.5&&d.v!==d.c){d.v=d.c;d.t.textContent=d.c||'0';d.t.setAttribute('opacity',d.c?1:.25)}
   const y=Math.max(.06,Math.abs(2*d.f-1));if(d.y!==y){d.y=y;d.g.setAttribute('transform',`translate(${d.x} ${d.py}) scale(1 ${y.toFixed(2)})`)}}
  const on=t>A0+SEG*i&&t<A0+SEG*(i+1);if(c.on!==on){c.on=on;E.hl[i].setAttribute('opacity',on?1:0)}});
 // the shot being played
 const k=Math.floor((t-A0)/SEG),q=(t-A0-SEG*k)/SEG,live=k>=0&&k<R.length;let ang=-150+Math.sin(K*2.2)*4,bo=0,px=0,py=0,po=0;
 if(live){const six=R[k].shot===6,hx=bx+46*u,hy=by-30*u,tx=[.70,.86,.60,.92,.52][k%5]*W,ty=six?gy-66*u:gy+2*u;
  ang=q<.14?ang:q<.24?lp(-150,20,sm((q-.14)/.1)):q<.6?lp(20,-60,sm((q-.24)/.12)):lp(-60,-150,sm((q-.6)/.25));
  if(q<.2){const a=q/.2;px=lp(W+20,hx,a);py=lp(by-70*u,hy,a)-Math.abs(Math.sin(a*Math.PI*1.4))*18*u;bo=1}
  else if(q<.62){const a=(q-.2)/.42;px=lp(hx,tx,a);py=lp(hy,ty,a)-Math.sin(a*Math.PI)*(six?gy*.5:26*u);bo=1}
  else{po=Math.min(1,(q-.62)/.05)*(1-cl((q-.9)/.1));if(hopX!==tx||hop<0){hopX=tx}hop=1}
  if(po>0){E.px.textContent=six?'Six!':'Four!';E.pop.setAttribute('transform',`translate(${Math.min(W-60*u,Math.max(60*u,tx))} ${gy-(six?86:38)*u-12*u*sm((q-.62)/.2)})`)}}
 if(q<.62||!live)hop=Math.max(0,hop-dt*2);
 E.bat.setAttribute('transform',`translate(4 -92) rotate(${ang.toFixed(1)})`);
 E.ball.setAttribute('opacity',bo);if(bo){E.ball.setAttribute('cx',px.toFixed(1));E.ball.setAttribute('cy',py.toFixed(1))}E.pop.setAttribute('opacity',po.toFixed(2));
 // crowd: fills as the results come in, jumps where the ball lands, and all along the stand at the end
 const fill=.1+.9*sm((t-A0)/(END-A0)),nf=Math.round(fill*200);if(nf!==shown){shown=nf;for(const f of fans){const on=f.o<fill;if(on!==f.on){f.on=on;f.e.setAttribute('opacity',on?1:0)}}}
 $('sc-pk').classList.toggle('pk-on',t>=END-.02);const end=sm((t-END)/(1-END)*1.6);groups.forEach((g,i)=>{const near=hop*Math.max(0,1-Math.abs((i+.5)/groups.length*W-hopX)/(W*.22+60)),a=Math.max(near*7,end*5)*u;const y=a<.1?'0':(-Math.abs(Math.sin(K*(near>end?7:4)-i*.7))*a).toFixed(1);if(g._y!==y){g._y=y;g.setAttribute('transform',`translate(0 ${y})`)}});
 const nt=Math.round(sm((t-.3)/.55)*30)/30*.72;if(E.last!==nt){E.last=nt;E.nt.setAttribute('opacity',nt.toFixed(3));$('results').style.backgroundColor=`rgb(${[[42,22],[57,26],[144,64]].map(([a,b])=>Math.round(lp(a,b,nt))).join()})`}const en=end.toFixed(2);if(E.end!==en){E.end=en;E.gl.setAttribute('opacity',(end*.16).toFixed(3));E.lamps.forEach(l=>l.setAttribute('opacity',en))}say()}
export const setP=p=>{goal=p};
export const tick=dt=>{K+=dt;t+=(goal-t)*(1-Math.exp(-dt*7));if(Math.abs(goal-t)<1e-4)t=goal;draw(dt)};
export const resize=()=>{shown=-1;size()};
export function init(){size()}
export const state=()=>({t:+t.toFixed(3),board:cells.map(c=>c.ds.map(d=>d.v||'0').join('')).join(' '),msg:$('sc-m').textContent,fans:fans.filter(f=>f.on).length+'/'+fans.length});
