import {arrive,calm,gsap,$,$$,player,stop} from './arrive.js';
// THE BANNER: a pencil draws the peacock in a few long lines, the colour washes in, and he hops off the page to stand on top of it. Plays once; press it to see it again
const big=$('#big'),pk=$('#pk'),pen=$('#pen'),L=$$('#sk path').map(p=>({p,n:p.getTotalLength()}));
const FEET={xPercent:-17,yPercent:-118.500,scale:.54};
const put=(l,t)=>{l.p.style.strokeDashoffset=l.n*(1-t);const q=l.p.getPointAtLength(l.n*t);gsap.set(pen,{x:q.x,y:q.y})};
L.forEach(l=>{l.p.style.strokeDasharray=l.n+' '+(l.n+9)});
const ready=()=>{pk.classList.remove('pk-on');big.classList.remove('done');L.forEach(l=>{l.p.style.strokeDashoffset=l.n+4});gsap.set('#sk path:not(.gr)',{opacity:1});gsap.set(pk,{xPercent:0,yPercent:0,scaleX:1,scaleY:1,opacity:1,clipPath:'inset(-20% 100% 0% 0%)'});gsap.set(pen,{x:640,y:200,opacity:0})};
const make=()=>{const tl=gsap.timeline({paused:true});tl.to(pen,{opacity:1,duration:.2},0);let at=0;
 L.forEach(l=>{const s=l.p.getPointAtLength(0),hop=l.p.dataset.on?.1:.2,long=Math.max(.11,Math.min(1.35,l.n/1100)),o={t:0};tl.to(pen,{x:s.x,y:s.y,duration:hop,ease:'sine.inOut'},at);at+=hop;tl.to(o,{t:1,duration:long,ease:'sine.inOut',onUpdate:()=>put(l,o.t)},at);at+=long});
 return tl.to(pen,{x:700,y:120,opacity:0,duration:.5,ease:'power2.in'},at)
  .to(pk,{clipPath:'inset(-20% 0% 0% 0%)',duration:.8,ease:'sine.inOut'},at+.1).set(pk,{clipPath:'none'},at+.95)
  .to('#sk path:not(.gr)',{opacity:0,duration:.6},at+.35).to('#sk path:not(.gr)',{opacity:.28,duration:.3},at+1.5)
  .to(pk,{scaleY:.88,scaleX:1.05,duration:.24,ease:'sine.inOut'},at+1.15)
  .to(pk,{xPercent:FEET.xPercent,duration:.85,ease:'none'},at+1.4).to(pk,{scaleX:FEET.scale,scaleY:FEET.scale,duration:.85,ease:'sine.inOut'},at+1.4)
  .to(pk,{yPercent:-130,duration:.52,ease:'sine.out'},at+1.4).to(pk,{yPercent:FEET.yPercent,duration:.33,ease:'sine.in'},at+1.92)
  .to(pk,{scaleY:FEET.scale*.88,duration:.1,ease:'sine.out'},at+2.25).to(pk,{scaleY:FEET.scale,duration:.25,ease:'sine.out'},at+2.35)
  .add(()=>{pk.classList.add('pk-on');big.classList.add('done')},at+2.45)};
let show;
if(calm){gsap.set(pk,FEET);big.classList.add('done');gsap.set(pen,{opacity:0});gsap.set('#sk path:not(.gr)',{opacity:.28});L.forEach(l=>l.p.style.strokeDasharray='none')}
else{ready();show=make();big.addEventListener('click',()=>{if(show.isActive()||!big.classList.contains('done'))return;pk.classList.remove('pk-on');gsap.to(pk,{opacity:0,duration:.25,onComplete:()=>{ready();show.restart()}})})}
// THE BOOKS: 16 small pages each, fetched when the book is about to be seen. The film itself is fetched only when it is tapped
const A=JSON.parse($('#fb-d').textContent),books=$$('.book'),P=16;
const page=(b,i)=>{i=Math.max(0,Math.min(P-1,i));if(b.i===i)return;b.i=i;b.classList.add('open');$('.bo-f',b).style.backgroundPosition=`${i/(P-1)*100}% 0`;if(!calm)$('.bo-p',b).animate({transform:['rotateX(9deg)','none']},{duration:110,easing:'ease-out'})};
const flick=b=>{if(calm||!b.dataset.pages)return;clearInterval(b.t);let i=0;b.t=setInterval(()=>{page(b,i++);if(i>=P)clearInterval(b.t)},95)};
const load=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target;load.unobserve(b);if(b.dataset.pages)$('.bo-f',b).style.backgroundImage=`url("${b.dataset.pages}")`}),{rootMargin:'300px'});
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){see.unobserve(e.target);setTimeout(()=>flick(e.target),250+books.indexOf(e.target)%4*160)}}),{threshold:.75});
books.forEach(b=>{load.observe(b);see.observe(b);let s=null;
 const go=e=>{const r=b.getBoundingClientRect();clearInterval(b.t);page(b,Math.floor((e.clientX-r.left)/r.width*P))};
 b.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')go(e);else if(s){if(Math.abs(e.clientX-s.x)>8)s.d=1;if(s.d)go(e)}});b.addEventListener('pointerdown',e=>{s={x:e.clientX,d:0}});
 b.addEventListener('click',e=>{if(s?.d&&matchMedia('(pointer:coarse)').matches){s=null;return}s=null;open(+b.dataset.a,b)})});
const view=$('#view'),box=$('#film-in');
const open=(i,b)=>{const a=A[i];clearInterval(b.t);$('h2',view).textContent=a.t;$('.la-b',view).textContent=a.b;const p=player({...a,t:a.t+', '+a.b});p.style.setProperty('--r',a.r);p.style.aspectRatio=a.r;box.append(p);view.showModal();document.documentElement.style.overflow='hidden';if(p.tagName==='VIDEO')p.loop=a.s<12;
 if(!calm){const r=b.getBoundingClientRect(),q=p.getBoundingClientRect();p.animate({transform:[`translate(${r.left+r.width/2-q.left-q.width/2}px,${r.top+r.height/2-q.top-q.height/2}px) scale(${r.width/q.width})`,'none']},{duration:380,easing:'cubic-bezier(.2,.9,.3,1)'})}};
view.addEventListener('close',()=>{stop(box);document.documentElement.style.overflow=''});
const ks=$$('[data-k]');ks.forEach(k=>k.addEventListener('click',()=>{ks.forEach(x=>x.setAttribute('aria-pressed',x===k));const L=$$('.sf-l li'),was=new Map(L.filter(l=>!l.hidden).map(l=>[l,l.getBoundingClientRect()]));L.forEach(l=>l.hidden=!!k.dataset.k&&l.dataset.kind!==k.dataset.k);if(calm)return;L.forEach(l=>{if(l.hidden)return;const r=l.getBoundingClientRect(),o=was.get(l);l.animate(o?{transform:[`translate(${o.left-r.left}px,${o.top-r.top}px)`,'none']}:{opacity:[0,1],transform:['scale(.8)','none']},{duration:420,easing:'cubic-bezier(.3,.9,.3,1)'})})}));
arrive(tl=>{tl.from('.fb-st>.ow-fl',{yPercent:110,duration:.45,ease:'power3.out'},.4).from(big,{y:innerHeight,rotation:6,duration:.7,ease:'power3.out'},.5).from('.fb-her',{x:420,duration:.8,ease:'none',onStart:()=>$('.fb-her').classList.add('walk'),onComplete:()=>$('.fb-her').classList.remove('walk')},.6).fromTo('.ow-tx .cta',{y:40,opacity:0},{y:0,opacity:1,duration:.4,ease:'power3.out',clearProps:'transform,opacity'},.95).add(()=>show.play(),1.35)});
