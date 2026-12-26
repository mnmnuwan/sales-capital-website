// The Talk to us page. The header: ring the bell, the door opens, light comes out and somebody says hello. Every ring brings somebody else
import gsap from 'gsap';
import {nav} from './nav.js';import {soon} from './soon.js';import {leave} from './leave.js';import {opening} from './opening.js';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
nav(gsap,calm);soon();leave(gsap,calm);
const h=document.querySelector('.dr-hero'),$=s=>h.querySelector(s),name=$('.wb-name'),door=$('.dr-door'),room=$('.dr-room'),say=$('.dr-say'),bell=$('.dr-bell'),who=[...h.querySelectorAll('.dr-who')],lines=JSON.parse(say.dataset.lines);let n=0,busy=!calm;
new IntersectionObserver(e=>h.classList.toggle('hush',!e.at(-1).isIntersecting)).observe(h);
const show=()=>{who.forEach((w,i)=>w.toggleAttribute('data-on',i===n%who.length));say.textContent=lines[n%lines.length]};
const DIN={duration:.07,repeat:5,yoyo:true,ease:'none'};
// bell, door, light, person, hello
const open=(a,t)=>a.fromTo(bell,{rotation:-7},{rotation:7,...DIN},t).set(bell,{rotation:0},t+.45).add(show,t+.5).to(door,{rotationY:74,duration:.75,ease:'power2.inOut'},t+.55).to(h,{'--lit':1,duration:.55,ease:'power1.out'},t+.7)
 .fromTo(room,{y:0},{y:0,duration:.01},t+.5).fromTo(who,{xPercent:55},{xPercent:0,duration:.5,ease:'back.out(1.5)'},t+.85).fromTo(say,{scale:0,autoAlpha:0},{scale:1,autoAlpha:1,duration:.32,ease:'back.out(1.8)'},t+1.2).add(()=>{busy=false},t+1.45);
const ring=()=>{if(busy)return;n++;if(calm){show();return}busy=true;const a=gsap.timeline();a.to(say,{scale:0,autoAlpha:0,duration:.18,ease:'power2.in'},0).to(door,{rotationY:0,duration:.42,ease:'power2.in'},.08).to(h,{'--lit':0,duration:.36},.12);open(a,.6)};
bell.addEventListener('click',ring);$('.dr-ring').addEventListener('click',ring);
if(calm){h.classList.add('go');name.remove();show();gsap.set(door,{rotationY:74});h.style.setProperty('--lit',1)}
else{h.classList.add('run');gsap.set(say,{autoAlpha:0,scale:0});
 opening(gsap,()=>{const pill=$('.pill'),b=name.getBoundingClientRect(),p=pill.getBoundingClientRect(),a=gsap.timeline();h.classList.add('go');
  a.to(name,{x:p.left+p.width/2-b.left-b.width/2,y:p.top+p.height/2-b.top-b.height/2,scale:p.width/b.width*.86,rotation:-3,duration:.5,ease:'power3.inOut'},.12).to(pill,{opacity:1,duration:.12},.52).to(name,{opacity:0,duration:.12},.54).add(()=>name.remove(),.7)
   .from('.dr-floor',{yPercent:100,duration:.45,ease:'power3.out'},.2).from('.dr-way',{y:()=>innerHeight,duration:.6,ease:'power3.out'},.3).from('.dr-a',{x:-90,opacity:0,duration:.5,ease:'back.out(1.5)'},.7).from('.dr-b',{x:90,opacity:0,duration:.5,ease:'back.out(1.5)'},.78).from('.dr-bt',{y:40,opacity:0,duration:.4,ease:'power3.out'},.9);
  open(a,1.25)})}
