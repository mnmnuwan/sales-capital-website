import gsap from 'gsap';
import {nav} from './nav.js';import {soon} from './soon.js';import {leave} from './leave.js';import {contenthero} from './contenthero.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],press=(L,b)=>L.forEach(x=>x.setAttribute('aria-pressed',x===b)),only=(L,i)=>L.forEach((x,k)=>x.classList.toggle('on',k===i));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
nav(gsap,calm);soon();leave(gsap,calm);contenthero(gsap,calm);$$('.tail').forEach(e=>e.classList.remove('hush'));
// THE SAMPLES are a few silent seconds each. One is fetched only when it is about to be seen
const load=v=>{if(!v.getAttribute('src'))v.src=v.dataset.src},run=(L,on)=>L.forEach(v=>{if(on&&!calm&&!document.hidden){load(v);v.play().catch(()=>{})}else v.pause()});
const watch=(el,f,o)=>new IntersectionObserver(e=>f(e.at(-1).isIntersecting),o).observe(el);
{// THE TIMELINE. The yellow line runs along it and the screen follows
 const S=$('.cn-cut'),K=$$('.cn-kind'),B=$$('.cn-track button'),head=$('.cn-head'),line=$('.cn-line'),stop=$('.cn-stop'),N=K.length,LONG=6.5;
 let cur=0,k=0,on=!calm,near=false;const vids=i=>$$('video',K[i]);
 const place=()=>{const b=B[cur];head.style.transform=`translateX(${b.offsetLeft+b.offsetWidth*k}px)`};
 const show=(i,move)=>{run(vids(cur),false);cur=i;k=0;only(K,i);press(B,B[i]);if(near)run(vids(i),on);place();if(line.scrollWidth>line.clientWidth+2&&move){const b=B[i];line.scrollTo({left:b.offsetLeft-(line.clientWidth-b.offsetWidth)/2,behavior:calm?'instant':'smooth'})}if(near&&on)vids((i+1)%N).forEach(v=>{v.preload='metadata';load(v)})};
 const set=v=>{on=v;S.classList.toggle('held',!on);stop.setAttribute('aria-label',on?'Pause the samples':'Play the samples');if(calm)vids(cur).forEach(x=>{if(on){load(x);x.play().catch(()=>{})}else x.pause()});else run(vids(cur),on&&near)};
 stop.addEventListener('click',()=>set(!on));B.forEach((b,i)=>b.addEventListener('click',()=>{show(i,true);if(calm&&on)set(true)}));
 gsap.ticker.add((t,dt)=>{if(!on||!near||document.hidden||calm)return;k+=dt/1000/LONG;if(k>=1)show((cur+1)%N,true);else place()});
 set(on);watch($('.cn-screen'),v=>{near=v;run(vids(cur),v&&on)},{rootMargin:'80px'});document.addEventListener('visibilitychange',()=>run(vids(cur),near&&on));addEventListener('resize',place);place()}
{// DRAWN, THEN FILMED
 const C=$('.cn-cmp'),L=$$('.cn-sc',C),B=$$('.cn-ftx button'),r=$('input',C);let cur=0,near=false,mine=false;const vid=()=>[$('video',L[cur])],x=v=>C.style.setProperty('--x',v+'%');
 r.addEventListener('input',()=>{mine=true;x(r.value)});
 B.forEach((b,i)=>b.addEventListener('click',()=>{run(vid(),false);cur=i;only(L,i);press(B,b);run(vid(),near)}));
 watch(C,v=>{near=v;run(vid(),v)},{rootMargin:'80px'});
 // it slides once by itself, so people see that it moves
 if(!calm){const o={v:88};const io=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;io.disconnect();gsap.to(o,{v:42,duration:1.5,ease:'power2.inOut',onUpdate:()=>{if(!mine){x(o.v);r.value=o.v}}})},{threshold:.5});x(88);io.observe(C)}}
{// POSTS. The top one goes to the back of the pile
 const P=$('.cn-pile'),L=$$('img',P);let busy=false;const lay=()=>L.forEach((p,i)=>{p.style.setProperty('--i',i);p.style.zIndex=20-i});lay();
 const next=()=>{if(busy)return;const t=L[0];if(calm){L.push(L.shift());lay();return}busy=true;gsap.to(t,{x:P.offsetWidth*.62,rotation:16,duration:.3,ease:'power2.in',onComplete:()=>{L.push(L.shift());lay();gsap.to(t,{x:0,rotation:0,duration:.35,ease:'power2.out',clearProps:'transform',onComplete:()=>{busy=false}})}})};
 $('.cn-next').addEventListener('click',next);P.addEventListener('click',next)}
{// WEB BANNERS, shown to the same scale
 const B=$$('.cn-ban button'),I=$$('.cn-spot img');B.forEach((b,i)=>b.addEventListener('click',()=>{press(B,b);only(I,i);$('.cn-page').dataset.k=i;$('.cn-px').textContent=`${I[i].getAttribute('width')} × ${I[i].getAttribute('height')}`}))}
{// STORIES
 const H=$('.cn-ph'),I=$$('img',H),D=$$('.cn-bars i',H);let n=0;$('button',H).addEventListener('click',()=>{n=(n+1)%I.length;only(I,n);D.forEach((d,i)=>d.classList.toggle('on',i<=n))})}
{const L=$$('.cn-move video');watch($('.cn-move'),v=>run(L,v),{rootMargin:'60px'})}
{const B=$$('.cn-lang button'),I=$$('.cn-lp img');B.forEach((b,i)=>b.addEventListener('click',()=>{press(B,b);only(I,i)}))}
{// THE HOARDING takes the shape of the design
 const B=$$('.cn-btx button'),H=$('.cn-hoard'),I=$$('.cn-face img');B.forEach((b,i)=>b.addEventListener('click',()=>{press(B,b);only(I,i);H.style.setProperty('--a',I[i].dataset.a);if(!calm)gsap.fromTo(I[i],{yPercent:-100},{yPercent:0,duration:.7,ease:'power3.out'})}))}
$('.cn-flip').addEventListener('click',e=>{const b=e.currentTarget;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')});
{// THE ORDER writes the WhatsApp message
 const [a,b]=$$('.cn-sen select'),g=$('#cn-go'),base=g.href.split('?')[0],w=()=>{g.href=base+'?text='+encodeURIComponent(`Hello Sales Capital. I need ${a.value} for ${b.value}.`)};a.addEventListener('change',w);b.addEventListener('change',w);w()}
