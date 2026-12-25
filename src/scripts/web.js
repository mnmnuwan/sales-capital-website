import gsap from 'gsap';
import {nav} from './nav.js';import {soon} from './soon.js';import {leave} from './leave.js';import {webhero} from './webhero.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],press=(L,b)=>L.forEach(x=>x.setAttribute('aria-pressed',x===b));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
nav(gsap,calm);soon();leave(gsap,calm);webhero(gsap,calm);$$('.tail').forEach(e=>e.classList.remove('hush'));
const make=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const frame=(src,host,u,set)=>{const w=make(u?'a':'div','wd-win'),b=make('span','wd-bar');b.append(make('i'),make('i'),make('i'),host);const i=make('img');if(set){i.sizes='(max-width:1000px) 90vw, 44vw';i.srcset=set}i.src=src;i.width=1440;i.height=900;i.alt='';w.append(b,i);if(u){w.href=u;w.target='_blank';w.rel='noopener';w.tabIndex=-1;w.setAttribute('aria-hidden','true')}return w};
// A CLOSER LOOK at one part of a website
const D=$('.wd-big');$$('.wd-fts button').forEach(b=>b.addEventListener('click',()=>{const q=b.dataset,f=make('div'),x=make('div'),a=make('a','btn','Visit the website'),c=make('button','btn alt','Close');x.append(make('h3','',q.t),make('p','',q.d));a.href=q.u;a.target='_blank';a.rel='noopener';c.addEventListener('click',()=>D.close());f.append(x,a,c);D.replaceChildren(frame(q.p,q.h),f);D.showModal()}));D.addEventListener('click',e=>{if(e.target===D)D.close()});
{// FLY THROUGH THE WEBSITES. Scrolling drives everything, one step per website
 const F=$('.wd-fly'),sky=$('.wd-sky'),tun=$('.wd-tun'),fin=$('.wd-fin'),h=$('.wd-say h2'),hint=$('.wd-say p'),o=$('.wd-o'),L=$$('.wd-site'),B=$$('.wd-bgs>div'),rail=$('.wd-rail'),R=$$('button',rail),G=1.35,C=i=>1.75+i*G,END=C(L.length-1)+.75,N=END+1.35+1;
 if(calm)F.classList.add('calm');else{F.style.setProperty('--n',N);
 const cl=(v,a,b)=>Math.min(1,Math.max(0,(v-a)/(b-a))),io=k=>k*k*(3-2*k);let H=1,W=1,ox=0,oy=0,or=1,far=1,cur=-1,p=-1,raf=0,phone=false;
 const measure=()=>{h.style.transform='';H=sky.offsetHeight;W=sky.offsetWidth;phone=innerWidth<=1000;const a=o.getBoundingClientRect(),b=sky.getBoundingClientRect(),q=h.getBoundingClientRect();ox=a.left+a.width/2-b.left;oy=a.top+a.height/2-b.top;or=o.clientWidth/2;far=Math.hypot(Math.max(ox,W-ox),Math.max(oy,H-oy))+4;h.style.transformOrigin=`${a.left+a.width/2-q.left}px ${a.top+a.height/2-q.top}px`;p=-1;kick()};
 const top=()=>parseFloat(getComputedStyle(sky).top),target=()=>Math.max(0,Math.min(N-1,(top()-F.getBoundingClientRect().top)/H));
 const draw=()=>{
  // through the O
  const z=cl(p,.08,1.05),s=Math.pow(far/or,Math.pow(z,1.25));h.style.transform=`scale(${s})`;hint.style.opacity=1-cl(p,0,.12);tun.style.clipPath=z>=1?'none':`circle(${or*s*1.06+1}px at ${ox}px ${oy}px)`;h.parentNode.style.visibility=z>=1?'hidden':'visible';
  // the photograph around you
  const f=Math.max(0,Math.min(L.length-1,(p-C(0))/G)),i0=Math.floor(f),k0=io(cl(f-i0,.36,.64));B.forEach((b,i)=>{const v=i===i0?1:i===i0+1?k0:0;b.style.opacity=v;b.style.visibility=v?'visible':'hidden';if(v)b.style.transform=`scale(${1.04+.07*cl((p-C(i))/G,-1,1)})`});
  const now=Math.round(f);if(now!==cur){cur=now;press(R,R[now])}rail.style.visibility=z>=1?'visible':'hidden';
  L.forEach((l,i)=>{const d=(p-C(i))/G,on=d>-.74&&d<.74,w=l.firstElementChild,q=l.lastElementChild;l.style.visibility=on?'visible':'hidden';if(!on){q.style.visibility='hidden';return}
   const side=i%2?-1:1,a=cl(d,-.74,-.25),e=cl(d,.27,.74),ez=1-(1-a)**2;
   // small and far, then full size, then past you
   const sc=.07*Math.pow(1/.07,ez)*Math.pow(3.2,e*e*.4+e*.6),cx=(phone?0:W/2-(w.offsetLeft+w.offsetWidth/2))*(1-ez),cy=phone?(H/2-(w.offsetTop+w.offsetHeight/2))*(1-ez):0,seen=cl(a,0,.25)*(1-cl(e,phone?.2:.4,phone?.7:.95));
   w.style.transform=`translate3d(${cx-side*e*e*W*.55}px,${cy+(phone?-e*H*.25:e*e*H*.12)}px,0) scale(${sc})`;w.style.opacity=seen;w.style.pointerEvents=Math.abs(d)<.3?'auto':'none';
   const v=cl(d,-.36,-.2)*(1-cl(d,.22,.34));q.style.opacity=v;q.style.visibility=v>.05?'visible':'hidden';q.style.transform=`translateY(${(1-cl(d,-.36,-.2))*50-cl(d,.22,.34)*50}px)`});
  // the way out
  const x=cl(p,END,END+.85);fin.style.visibility=x>0?'visible':'hidden';fin.style.clipPath=x>=1?'none':`circle(${io(x)*Math.hypot(W,H)/2}px at 50% 50%)`;fin.classList.toggle('pk-on',x>.75);fin.classList.toggle('hush',x<=0)};
 const tick=()=>{raf=0;const t=target();p=p<0||Math.abs(t-p)<.0008||Math.abs(t-p)>3?t:p+(t-p)*.16;draw();if(p!==t)raf=requestAnimationFrame(tick)},kick=()=>{raf||=requestAnimationFrame(tick)};
 addEventListener('scroll',kick,{passive:true});new ResizeObserver(measure).observe(sky);document.fonts.ready.then(measure);
 const to=(i,b)=>scrollTo({top:F.getBoundingClientRect().top+scrollY-top()+C(i)*H,behavior:b});
 R.forEach((b,i)=>b.addEventListener('click',()=>to(i,Math.abs(i-cur)>1?'instant':'smooth')))}
}
{// TRY IT: small working pieces
 const T=n=>$('.t'+n),opts=(r,f)=>{const L=$$('.wd-opts button',r);L.forEach((b,i)=>b.addEventListener('click',()=>{press(L,b);f(b,i)}))},say=(r,x)=>{$('[role=status]',r).textContent=x};
 // paint. The other colours start loading when the car comes near
 const S=$$('.wd-sw button'),car=$('.wd-car');new IntersectionObserver((e,ob)=>{if(e.some(x=>x.isIntersecting)){S.forEach(b=>{new Image().src=b.dataset.s});ob.disconnect()}},{rootMargin:'600px'}).observe(car);
 S.forEach(b=>b.addEventListener('click',()=>{press(S,b);car.src=b.dataset.s;say(T(1),b.getAttribute('aria-label'))}));
 // number plate. The same plate always finds the same pretend car
 const P=$('.wd-parts'),inp=$('#plate'),V=[['Small hatchback','Front shocks','Rear shocks','Mounting kit'],['Family SUV','Front struts','Rear shocks','Coil springs'],['Pickup truck','Heavy duty shocks','Steering damper','Leaf springs'],['Delivery van','Front struts','Heavy duty shocks','Mounting kit']];
 $('.wd-plate').addEventListener('submit',e=>{e.preventDefault();const v=inp.value.trim().toUpperCase();if(v.length<3){P.replaceChildren(make('p','','Three letters or numbers, at least.'));inp.focus();return}const c=V[[...v].reduce((a,x)=>a+x.charCodeAt(0),0)%4],u=make('ul');c.slice(1).forEach(x=>{const l=make('li','',x);l.append(make('b','','Fits'));u.append(l)});P.replaceChildren(make('p','',`Sample result for ${v}: ${c[0].toLowerCase()}`),u);inp.blur()});
 // charging map
 const N=$$('.wd-pin');opts(T(3),b=>{let n=0;N.forEach(p=>{const k=b.dataset.k,ok=!k||p.dataset[k]==='1';p.classList.toggle('no',!ok);n+=ok});say(T(3),`${n} sample stations`)});
 // floor plans, doors, cars
 const I=$$('.wd-plans img');opts(T(4),(b,i)=>{I.forEach((x,k)=>x.classList.toggle('on',k===i));say(T(4),b.dataset.x)});
 const O=$$('.wd-door');opts(T(5),b=>{const k=b.dataset.k;O.forEach((d,i)=>d.classList.toggle('open',k.includes(i)));say(T(5),`${k.length} of 4 sample events ${k.length>1?'are':'is'} open to you.`)});
 const Q=$$('.wd-cars figure');opts(T(6),b=>Q.forEach(c=>c.classList.toggle('no',!!b.dataset.k&&c.dataset.k!==b.dataset.k)))}
{// THE CHECKLIST. The button writes the WhatsApp message
 const {needs:A,wa}=JSON.parse($('#wd-d').textContent),P=$('.wd-proof'),H=P.parentNode,B=$$('.wd-ticks>button'),a=$('.wd-send a'),n=$('.wd-send span');
 const show=i=>{const s=A[i],l=make('a','lk','Visit the website');l.href=s.u;l.target='_blank';l.rel='noopener';P.replaceChildren(frame(s.s.big,s.h,s.u,s.s.set),make('h3','',`Yes. We did it for ${s.w}`),make('p','',s.t),l)};
 const sum=()=>{const L=B.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>A[b.dataset.n].m);n.textContent=L.length?`${L.length} ticked`:'Tick something first, or just say hello';a.textContent=L.length?'Send us this list':'Message us on WhatsApp';a.href=wa+encodeURIComponent(L.length?`Hello Sales Capital. I need a website that can ${L.length>1?L.slice(0,-1).join(', ')+' and '+L.at(-1):L[0]}.`:'Hello Sales Capital, I’d like to talk about a website.')};
 const small=()=>innerWidth<=1000;let last=B[0];const put=()=>{if(small())last.after(P);else if(P.parentNode!==H)H.prepend(P)};
 B.forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);if(on){last=b;const y=b.getBoundingClientRect().top;show(b.dataset.n);put();scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'})}sum()}));
 addEventListener('resize',put);show(0);put();sum()}
