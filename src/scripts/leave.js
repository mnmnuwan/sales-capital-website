import {TEAMS,WORKS,TEAMPAGE,TALKPAGE} from '../data.js';
// Going to a service page: the thing you clicked grows until its colour fills the screen under the menu bar.
// The service page opens on that same colour with the same name in the middle (.goname), so the two pages feel like one
export function leave(gsap,calm){
 const hd=document.querySelector('#hd'),ready=document.body.dataset.ready.split(' ');let box;
 const clean=()=>{box?.remove();box=null};addEventListener('pageshow',e=>{if(e.persisted)clean()});
 document.addEventListener('click',e=>{const a=e.target.closest('a[data-svc]');if(!a||calm||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!ready.includes(a.dataset.svc))return;
  const raw=a.getAttribute('href');let T=a.dataset.svc==='team'?TEAMPAGE:a.dataset.svc==='talk'?TALKPAGE:TEAMS.find(t=>t.page+'-page'===a.dataset.svc||t.s.some(s=>s[1]===a.dataset.svc))||WORKS.filter(w=>'work-'+w[1]===a.dataset.svc).map(w=>({role:w[0],c:w[3],t:w[4]}))[0];if(!T||raw[0]==='#'||a.origin!==location.origin&&location.protocol!=='file:')return;
  e.preventDefault();if(box)return;const r=a.getBoundingClientRect(),w=document.documentElement.clientWidth,h=innerHeight,top=hd.offsetHeight;
  box=document.createElement('div');box.className='gone';if(T.bg)T={...T,c:T.bg};const to=`inset(${top}px 0px 0px 0px round 0px)`,from=`inset(${Math.max(r.top,top)}px ${Math.max(w-r.right,0)}px ${Math.max(h-r.bottom,0)}px ${Math.max(r.left,0)}px round 32px)`;
  const others=['#1F7F3A','#C9301F','#8E278F','#F9BC15'].filter(c=>c!==T.c).slice(-3);[...others,T.c].forEach((c,i)=>{const l=document.createElement('i');l.style.background=c;l.style.clipPath=from;box.append(l);if(i<others.length)l.style.visibility='hidden';
   l.animate({clipPath:[from,to],visibility:['visible','visible']},{duration:520,delay:i*75,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'})});
  const n=document.createElement('b');n.className='goname';n.textContent=T.role;n.style.color=T.t;box.append(n);hd.append(box);const b=n.getBoundingClientRect(),dx=r.left+r.width/2-b.left-b.width/2,dy=r.top+r.height/2-b.top-b.height/2;
  n.animate({transform:[`translate(${dx}px,${dy}px) scale(${Math.min(.4,r.width/b.width)})`,'none']},{duration:540,delay:200,easing:'cubic-bezier(.5,0,.2,1)',fill:'both'});
  setTimeout(()=>{location.href=a.href;setTimeout(clean,4000)},750)})}
