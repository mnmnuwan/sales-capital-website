import gsap from 'gsap';
import {nav} from './nav.js';
import {soon} from './soon.js';import {week} from './week.js';import {leave} from './leave.js';
import {feed,one,work} from '../post.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
nav(gsap,calm);soon();leave(gsap,calm);week(gsap,calm);$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
$$('.tail').forEach(e=>e.classList.remove('hush'));
const {J,C}=JSON.parse($('#sm-d').textContent);
// THE CALENDAR: pick a day to read about the job, or pick a kind of job to see where it falls in the month
const cal=$('#cal'),days=$$('.sm-days button'),kinds=$$('.sm-gs button'),note=$('#note'),press=(L,b)=>L.forEach(x=>x.setAttribute('aria-pressed',x===b));
const tell=(t,d)=>{note.innerHTML='<b></b><span></span>';note.firstChild.textContent=t;note.lastChild.textContent=d};
days.forEach(b=>b.addEventListener('click',()=>{const j=J[b.dataset.j];press(days,b);press(kinds,null);delete cal.dataset.g;days.forEach(x=>x.classList.remove('off'));tell(`Day ${b.dataset.d}: ${j.n}`,j.d+'.')}));
kinds.forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true',g=b.dataset.g;press(kinds,on?b:null);press(days,null);days.forEach(x=>x.classList.toggle('off',on&&x.dataset.g!==g));
 if(on)tell($('b',b).textContent,J.filter(j=>j.gi==g).map(j=>j.d).join('. ')+'.');else tell('Pick a day','See what we do for your page that day.')}));
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){cal.classList.add('go');o.disconnect()}},{threshold:.25}).observe(cal);
// INFLUENCERS: the ticks and the answer arrive once, when the section is on screen
if(!calm){const t=$('#if-talk');t.classList.add('wait');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){t.classList.replace('wait','go');o.disconnect()}},{threshold:innerWidth<900?.25:.5}).observe(t)}
// THE BRANDS: one phone stays still and changes as each brand goes past. On a small screen every brand has its own phone
const arts=$$('.sm-list article'),phone=$('#phone [data-screen]'),at=C.map(()=>0);let was='';
const paint=(el,h)=>{el.innerHTML=h;el.scrollTop=0;const v=$('video',el);if(v){v.muted=true;if(!calm&&el.offsetParent)v.play().catch(()=>{})}if(!calm)el.animate({opacity:[.5,1],transform:['translateY(18px)','none']},{duration:280,easing:'ease-out'})};
const sync=()=>{const m=innerHeight*.55,a=arts.find(x=>x.getBoundingClientRect().bottom>m)||arts.at(-1),b=+a.dataset.b,w=$('.sm-w',a).getBoundingClientRect().top<m,k=b+(w?'w'+at[b]:'a');if(k===was)return;was=k;paint(phone,w?one(C[b],at[b]):feed(C[b]))};
const pick=(b,i,go)=>{at[b]=i;const a=arts[b],w=$('.sm-w',a);w.innerHTML=work(C[b],i);paint($('.sm-in [data-screen]',a),one(C[b],i));if(go)w.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});sync()};
let tick;addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;sync()})},{passive:true});addEventListener('resize',sync);sync();
$('.sm-run').addEventListener('click',e=>{const q=e.target.closest('button,li');if(!q)return;const a=q.closest('article'),big=!a,b=big?+was[0]:+a.dataset.b;
 if(q.dataset.s){const v=$('.sm-big video',a),go=()=>{v.currentTime=+q.dataset.s;v.play().catch(()=>{})};if(v.readyState)go();else{v.addEventListener('loadedmetadata',go,{once:true});v.load()}}
 else if(q.dataset.x){const w=$('.sm-w',a);$$('[data-x]',w).forEach(x=>x.classList.toggle('on',x.dataset.x===q.dataset.x))}
 else if('feed' in q.dataset){if(big)arts[b].scrollIntoView({behavior:calm?'auto':'smooth'});else paint(q.closest('[data-screen]'),feed(C[b]))}
 else if(q.dataset.p){pick(b,+q.dataset.p,big);if(!big&&q.closest('.sm-w'))$(`.sm-th [data-p="${q.dataset.p}"]`,a)?.focus({preventScroll:true})}});
