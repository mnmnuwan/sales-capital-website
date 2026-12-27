import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ScrollSmoother} from 'gsap/ScrollSmoother';
import * as hero from './hero.js';
import * as street from '../scenes/street.js';
import * as pit from '../scenes/pit.js';
import * as ride from '../scenes/ride.js';
import * as score from '../scenes/score.js';
import {makeZoom} from './zoom.js';
import * as phone from './phone.js';
import {cards} from './cards.js';
import {crew} from './crew.js';
import {lead} from '../../scripts/lead.js';
gsap.registerPlugin(ScrollTrigger,ScrollSmoother);
ScrollTrigger.config({ignoreMobileResize:true});
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// far = how far you scroll through each scene on a computer, in screens. secs = how long it plays on a phone
const scenes=[{m:street,el:$('#services'),next:$('.ls'),door:'zt-st',far:2,secs:3.4},{m:pit,el:$('#team'),next:$('.crw'),door:'ps-dc',far:2,secs:3.8},{m:ride,el:$('#guarantee'),next:$('.how').parentNode,door:'zt-rd',far:2.3,secs:4.6},{m:score,el:$('#results'),next:$('.card'),door:'zt-sc',far:2.6,secs:4.4}];
scenes.forEach(s=>s.m.init());cards();hero.name();hero.assemble();crew(gsap);
let smoother=null,pinned=false;
const settle=s=>{for(let i=0;i<60;i++)s.m.tick(.2)};
const rest=s=>{s.m===pit?pit.jump(pit.state().go-.6):s.m.setP(1);settle(s)};
const mm=gsap.matchMedia();
mm.add({ok:'(prefers-reduced-motion:no-preference) and (min-height:540px)',wide:'(min-width:900px) and (pointer:fine)',calm:'(prefers-reduced-motion:reduce)'},c=>{
 const {ok,wide,calm}=c.conditions;pinned=ok;
 if(!ok){scenes.forEach(rest);const redo=e=>{const s=scenes.find(s=>s.el.contains(e.target));if(s)settle(s)};document.addEventListener('click',redo);if(calm)return()=>document.removeEventListener('click',redo)}
 if(ok&&wide)smoother=ScrollSmoother.create({smooth:1.1,effects:false});
 if(ok)hero.dive(wide);
 if(ok)document.documentElement.classList.add('zoom');
 if(ok)scenes.forEach(s=>{const far=s.far,ZL=1.35,DW=.12;s.part=far/(far+ZL);s.z=makeZoom(s,wide);s.phone=!wide;if(!wide)phone.add(s);else{
  // scroll = the scene, a short pause, then the zoom
  s.zp=p=>(p*(far+ZL)-far-DW)/(ZL-DW);const run=x=>s.m.setP(Math.min(1,x.progress/s.part));s.st=ScrollTrigger.create({trigger:s.el,start:'top top',end:()=>'+='+innerHeight*(far+ZL),pin:true,anticipatePin:1,onUpdate:run,onRefresh:run})}
  // phones show a strip below the scene when the address bar hides, so colour it to match
  const sp=s.el.parentNode;if(sp.classList.contains('pin-spacer'))sp.style.background=s.m===street?'#262B5C':'#1B1F3B'});
 return()=>{document.documentElement.classList.remove('dive','zoom');smoother=null;scenes.forEach(s=>{s.z?.clear();phone.remove(s);s.z=s.st=null})}});
// scenes only draw while they are on screen
scenes.forEach(s=>{new IntersectionObserver(e=>{s.on=e[e.length-1].isIntersecting}).observe(s.el);let a=0,b=0;const v=$('.sv svg',s.el);new ResizeObserver(()=>{if(v.clientWidth!==a||v.clientHeight!==b){a=v.clientWidth;b=v.clientHeight;s.m.resize();s.z?.redrawn();if(!pinned)settle(s)}}).observe(v)});
gsap.ticker.add((t,d)=>{if(pinned)for(const s of scenes)if(s.st&&s.phone)phone.tick(s,Math.min(.05,d/1000));else if(s.st){const z=s.zp(s.st.progress);if(s.on&&z<1)s.m.tick(Math.min(.05,d/1000));s.z.draw(z,(1-s.st.progress)*(s.st.end-s.st.start))}});
// links inside the page
// (ScrollSmoother re-centres anything that gets focus off screen, so focus is given only once the scroll has finished)
let trip=null;const stop=()=>{trip?.kill();trip=null};['wheel','touchstart','keydown'].forEach(n=>addEventListener(n,stop,{passive:true}));
const go=(y,fast,done)=>{stop();phone.pass();if(smoother&&!fast)trip=gsap.to(smoother,{scrollTop:y,duration:1.1,ease:'power3.inOut',onComplete:done});else{smoother?smoother.scrollTo(y,false):scrollTo({top:y,behavior:fast||!pinned?'instant':'smooth'});done?.()}};
const topOf=el=>{const s=scenes.find(s=>s.el===el);if(s?.st)return s.st.start+1;const y=el.getBoundingClientRect().top+(smoother?smoother.scrollTop():scrollY);return Math.max(0,y-(el.matches('.hero,.stage')?0:$('.hd').offsetHeight-1))};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){const el=$(a.getAttribute('href'));if(!el)return;e.preventDefault();el.setAttribute('tabindex','-1');go(topOf(el),false,()=>el.focus({preventScroll:true}));history.replaceState(null,'',a.getAttribute('href'))}
 const o=e.target.closest('[data-o]');if(o){const s=scenes[0];if(s.st&&s.phone)phone.finish(s);go(s.st?s.phone?phone.restY(s):s.st.start+(s.st.end-s.st.start)*s.part-4:topOf(s.el),true);street.setP(1);if(street.state().off.length)$('#st-back').click();street.flip(o.dataset.o);if(!pinned)settle(s)}});
// "See the pit stop without them"
document.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(!r)return;const s=scenes[1];if(s.st&&s.phone)phone.finish(s);go(s.st?s.phone?phone.restY(s):s.st.start+(s.st.end-s.st.start)*s.part*.82:topOf(s.el),true);if(pit.state().gone.length)$('#ps-back').click();pit.away(+r.dataset.r);if(!pinned)settle(s)});
document.fonts.ready.then(()=>ScrollTrigger.refresh());
// the one form of the website is on this page. Its buttons scroll with the page's own smooth scroll, so this answers before lead.js does
const box=$('#talk'),toForm=$('#form');
document.addEventListener('click',e=>{const b=e.target.closest('[data-lead]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const f=$('.lf',box);if(b.dataset.lead)f.elements.service.value=b.dataset.lead;go(innerWidth>=900&&innerHeight>=860?topOf(box):topOf(toForm)-22,false,()=>f.elements.name.focus({preventScroll:true}))},true);
lead();document.addEventListener('to-street',()=>go(topOf($('#services')),false));
new ResizeObserver(()=>ScrollTrigger.refresh()).observe($('.lf-w',box));
// the last heading says the visitor's own brand name, if they typed one
const own=$('.bn2');if(own){const say=e=>{own.textContent=e.value.trim()||'your brand'};for(const e of[$('#h-b'),$('#st-b')])e.addEventListener('input',()=>say(e));say($('#st-b'))}
if(location.hash&&/^#[\w-]+$/.test(location.hash)&&$(location.hash))addEventListener('load',()=>setTimeout(()=>go(topOf($(location.hash)),true),300));
window.page={street,pit,ride,score,scenes,get smoother(){return smoother}};
