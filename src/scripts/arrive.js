import gsap from 'gsap';
import {nav} from './nav.js';import {soon} from './soon.js';import {leave} from './leave.js';import {opening} from './opening.js';
// What the three Our work pages share: the menu, and the opening, where the big name the last page ended on shrinks into the label
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export {gsap};
export function arrive(build){
 nav(gsap,calm);soon();leave(gsap,calm);$$('.tail').forEach(e=>e.classList.remove('hush'));$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
 const h=$('.ow-hero'),name=$('.goname',h);new IntersectionObserver(e=>h.classList.toggle('hush',!e.at(-1).isIntersecting)).observe(h);
 // someone who comes straight to a part further down (like #kotte) sees it at once, without the big name over it
 const part=location.hash.length>1&&document.getElementById(location.hash.slice(1));
 if(part&&part!==h){const to=()=>part.scrollIntoView({behavior:'instant',block:'start'});to();addEventListener('load',to,{once:true})}
 if(calm||part&&part!==h){h.classList.add('go');name.remove();$$('.ow-pk',h).forEach(p=>p.classList.add('pk-on'));return}
 h.classList.add('run');
 const go=()=>{const pill=$('.pill',h),n=name.getBoundingClientRect(),p=pill.getBoundingClientRect(),tl=gsap.timeline();h.classList.add('go');
  tl.to(name,{x:p.left+p.width/2-n.left-n.width/2,y:p.top+p.height/2-n.top-n.height/2,scale:p.width/n.width*.86,duration:.5,ease:'power3.inOut'},.12).to(pill,{opacity:1,duration:.12},.52).to(name,{opacity:0,duration:.12},.54).add(()=>name.remove(),.7)
   .from($$('h1 span',h),{y:90,opacity:0,duration:.5,stagger:.09,ease:'back.out(1.5)'},.46);build(tl,h);
  if(!$('.fb-big',h))tl.from('.ow-pk',{y:-innerHeight,duration:.7,ease:'bounce.out'},1).add(()=>$('.ow-pk').classList.add('pk-on'),1.65)};
 opening(gsap,go)}
// a film opens only when it is asked for: nothing is fetched before that
export const player=c=>{if(c.yt){const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${c.yt}?autoplay=1&rel=0`;f.allow='autoplay; fullscreen; encrypted-media';f.allowFullscreen=true;f.title=c.t;return f}
 const v=document.createElement('video');v.src=c.src;if(c.img)v.poster=c.img;v.controls=true;v.playsInline=true;v.preload='auto';v.setAttribute('aria-label',c.t);v.play().catch(()=>{});return v};
export const stop=el=>{const v=$('video',el);if(v){v.pause();v.removeAttribute('src');v.load()}$$('video,iframe',el).forEach(x=>x.remove())};
