// The opening: the logo pieces lock together around the visitor's shop, then scrolling goes through the ring into the street.
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
const $=s=>document.querySelector(s),root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export function name(){ // the sign in the ring and the box above the street hold the same name
 const a=$('#h-b'),b=$('#st-b'),cv=document.createElement('canvas').getContext('2d');
 const fit=()=>{const w=a.clientWidth,base=$('#ring').offsetWidth*.054;cv.font='700 100px "Gemunu Libre"';const t=cv.measureText(a.value||a.placeholder).width/100;a.style.fontSize=Math.max(9,Math.min(base,w*.94/t))+'px';$('.lb').style.display=a.value?'none':''};
 a.value=b.value;fit();document.fonts.ready.then(fit);new ResizeObserver(fit).observe($('#ring'));
 a.addEventListener('input',()=>{b.value=a.value;b.dispatchEvent(new Event('input'));fit()});b.addEventListener('input',()=>{if(b.value!==a.value){a.value=b.value;fit()}});
 a.addEventListener('pointerdown',()=>{if(matchMedia('(pointer:coarse)').matches)a.style.fontSize='16px'}); // stops iPhones zooming in
 a.addEventListener('blur',fit);a.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();a.blur();document.dispatchEvent(new Event('to-street'))}});
}
export function assemble(){
 const show=()=>root.classList.remove('pre');
 if(calm||!root.classList.contains('pre')){show();$('.off').style.opacity=0;return}
 document.fonts.ready.then(()=>{
  const from=innerWidth<900?[[-430,60],[-430,-60],[430,-60],[430,140],[-60,480]]:[[-60,580],[-110,-500],[380,-420],[430,360],[150,560]],pc=gsap.utils.toArray('.pc');
  const tl=gsap.timeline({onStart:show}).from(pc,{x:i=>from[i][0],y:i=>from[i][1],rotation:i=>[-70,55,-60,65,-50][i],transformOrigin:'50% 50%',duration:1.15,ease:'power4.inOut',stagger:.07},0)
   .fromTo('.dsc',{scale:.55,transformOrigin:'50% 50%'},{scale:1,duration:1,ease:'power3.out'},.15)
   .to(pc,{scale:1.045,svgOrigin:'0 0',duration:.12,ease:'power2.out',yoyo:true,repeat:1},1.4)
   .to('.off',{opacity:0,duration:.35,ease:'power1.out'},1.45).from('.lb,#h-b',{opacity:0,duration:.35},1.5).from('.air',{scale:.7,opacity:0,transformOrigin:'50% 50%',duration:.7,ease:'power3.out'},1.25).from('.wk',{y:150,duration:.6,ease:'back.out(1.5)',stagger:.08},1.35);
  addEventListener('scroll',()=>tl.timeScale(3),{once:true,passive:true})});
}
export function dive(wide){
 root.classList.add('dive');
 const h=$('.hero'),q=$('#ring'),mid=()=>{let x=q.offsetWidth/2,y=q.offsetHeight/2,e=q;while(e&&e!==h){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return[x,y]};
 const W=()=>h.offsetWidth,H=()=>h.offsetHeight;
 return gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:h,start:'top top',end:()=>'+='+innerHeight*(wide?1.5:.9),...(wide?{}:{snap:{snapTo:(v,t)=>t.direction>0?(v>.06?1:0):(v<.94?0:1),inertia:false,delay:.04,duration:{min:.3,max:.8},ease:'power2.out'}}),pin:true,anticipatePin:1,scrub:true,invalidateOnRefresh:true,onUpdate:x=>{if(x.progress>.3&&document.activeElement===$('#h-b'))$('#h-b').blur()}}})
  .to('.hero .tx',{x:()=>wide?-W()*.12:0,y:()=>wide?0:-60,autoAlpha:0,duration:.24},.02).to('.hero .br',{yPercent:110,duration:.24},.02)
  .to(q,{x:()=>W()/2-mid()[0],y:()=>H()/2-mid()[1],duration:.62,ease:'power1.inOut'},0)
  .to(q,{scale:()=>1.08*Math.hypot(W(),H())/2/(q.offsetWidth*.2517),duration:.8,ease:'power2.in',force3D:false},0)
  .to('.shp',{opacity:0,duration:.22},.52).fromTo('#ring .sg',{opacity:1},{opacity:0,duration:.22},.52).to(h,{autoAlpha:0,duration:.18},.82);
}
