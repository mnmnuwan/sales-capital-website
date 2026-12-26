// The header of the activations page. The wheel spins once by itself, then every press spins it again
import {opening} from './opening.js';
export function acthero(gsap,calm){
 const h=document.querySelector('.ah-hero'),$=s=>h.querySelector(s),$$=s=>[...h.querySelectorAll(s)],name=$('.wb-name'),wheel=$('.ah-wheel'),tick=$('.ah-tick'),btn=$('.ah-spin'),say=$('.ah-say'),L=JSON.parse(say.dataset.lines);let tl,seen=true,busy=false,rot=0,last=-1;
 gsap.set(tick,{svgOrigin:'380 -14'});
 // the next stop: never the same prize twice in a row. Prize i sits under the pointer when the wheel is turned by -45 x i
 const pick=first=>{let i;do i=first?1:Math.random()*8|0;while(i%4===last);last=i%4;const lean=first?6:Math.random()*28-14,now=((rot%360)+360)%360,to=((-45*i+lean)%360+360)%360;rot+=1440+((to-now+360)%360);return i%4};
 const show=i=>{say.textContent=L[i];h.dataset.prize=i};
 if(calm){h.classList.add('go');name.remove();const put=f=>{const i=pick(f);gsap.set(wheel,{rotation:rot,svgOrigin:'0 0'});show(i)};put(true);btn.addEventListener('click',()=>put());return}
 h.classList.add('run');gsap.set(say,{scale:0});gsap.set(wheel,{svgOrigin:'0 0'});
 const spin=first=>{if(busy)return;busy=true;const i=pick(first);let peg=Math.floor(gsap.getProperty(wheel,'rotation')/22.5);
  tl=gsap.timeline({onComplete:()=>{busy=false}});tl.to(say,{scale:0,duration:.12},0).to(btn,{scale:.88,duration:.09,yoyo:true,repeat:1},0);
  tl.to(wheel,{rotation:rot,duration:first?3.4:4,ease:'power3.out',onUpdate(){const p=Math.floor(gsap.getProperty(wheel,'rotation')/22.5);if(p!==peg){peg=p;gsap.fromTo(tick,{rotation:-17},{rotation:0,duration:.16,ease:'power2.out',overwrite:true})}}},.08);
  tl.add(()=>show(i),'-=.35').to(say,{scale:1,duration:.4,ease:'back.out(2)'},'-=.32').to('.ah-loud',{y:-26,duration:.15,yoyo:true,repeat:3,ease:'power1.out'},'<')};
 btn.addEventListener('click',()=>spin());
 const wake=()=>{h.classList.toggle('hush',!seen);if(seen&&!document.hidden)tl?.resume();else tl?.pause()};new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;wake()}).observe(h);document.addEventListener('visibilitychange',wake);
 const go=()=>{const pill=$('.pill'),n=name.getBoundingClientRect(),p=pill.getBoundingClientRect();h.classList.add('go');const t=gsap.timeline();
  t.to(name,{x:p.left+p.width/2-n.left-n.width/2,y:p.top+p.height/2-n.top-n.height/2,scale:p.width/n.width*.86,rotation:-3,duration:.5,ease:'power3.inOut'},.12).to(pill,{opacity:1,duration:.12},.52).to(name,{opacity:0,duration:.12},.54).add(()=>name.remove(),.7);
  t.from($$('h1 span'),{y:90,opacity:0,duration:.5,stagger:.09,ease:'back.out(1.5)'},.46).from('.wb-tx .cta',{y:40,opacity:0,duration:.4,ease:'power3.out'},.95);
  t.from('.ah-floor',{yPercent:100,duration:.45,ease:'power3.out'},.35).from('.ah-stage',{y:()=>innerHeight*.95,duration:.7,ease:'back.out(1)'},.45).add(()=>spin(true),1.1)};
 opening(gsap,go)}
