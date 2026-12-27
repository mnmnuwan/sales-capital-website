// Brand characters: they walk in when their section has opened, and rest whenever they are off screen or the page is zooming.
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export function crew(gsap){
 const tails=[...document.querySelectorAll('.tail,.strut')];if(calm)return tails.forEach(e=>e.classList.add('pk-on'));
 const strut=walkOnWord(gsap);
 const seen=(e,m=0)=>{const r=e.getBoundingClientRect();return r.height&&r.bottom>m&&r.top<innerHeight-m};
 const lead=[...document.querySelectorAll('.lc')].map(e=>({e,w:e.querySelector('.lw'),box:e.closest('.inner')})),live=[...document.querySelectorAll('.lv')].map(e=>({e}));
 lead.forEach(o=>o.e.classList.add('wait'));
 const put=(e,c,v)=>{if(e.classList.contains(c)!==v)e.classList.toggle(c,v)};
 const enter=o=>{o.done=1;o.e.classList.add('run','walk');o.e.classList.remove('wait');setTimeout(()=>o.e.classList.remove('walk'),2050)};
 let n=0;gsap.ticker.add(()=>{if(n++%10)return;
  lead.forEach(o=>{const open=o.box?.style.pointerEvents!=='none',s=open&&seen(o.e,o.done?0:innerHeight*.12);if(s&&!o.done)enter(o);if(o.done)put(o.e,'hush',!s)});
  strut(scrollY<=12&&!document.hidden);live.forEach(({e})=>{const top=e.closest('.hero'),s=seen(e)&&!(top&&scrollY>12);if(s)put(e,'run',true);if(s&&e.classList.contains('tail')&&seen(e,90))put(e,'pk-on',true);put(e,'hush',!s)})})}

// The peacock walks along the top of "guaranteed", opens its tail near the end, turns round and walks back.
// Places are in letter sizes from the start of the word. It never goes left of L, where the line above would be in its way.
function walkOnWord(gsap){
 const e=document.querySelector('.strut'),b=e.firstElementChild,L=1.72,R=3.5,o={x:L,f:1};let tl;
 const sm=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)},step=x=>.125*Math.min(sm((x-2.28)/.2),sm((3.02-x)/.2)); // it steps over the taller t
 const draw=()=>{e.style.transform=`translate(${o.x.toFixed(3)}em,${(-step(o.x)).toFixed(3)}em)`;b.style.transform=`scaleX(${o.f.toFixed(3)})`};
 const cls=(c,v)=>()=>e.classList.toggle(c,v),walk=x=>{const d=Math.abs(x-o0)/.56;o0=x;tl.call(cls('step',true)).to(o,{x,duration:Math.max(.01,d),ease:'none',onUpdate:draw}).call(cls('step',false))};let o0=L;
 const go=()=>{tl?.kill();cls('pk-on',false)();o0=o.x;tl=gsap.timeline({onComplete:go});
  if(o.f<1)tl.to(o,{f:1,duration:.3,onUpdate:draw});if(o.x<R-.02)walk(R);
  tl.call(cls('pk-on',true),null,'+=.25').call(cls('pk-on',false),null,'+=3.6').to(o,{f:-1,duration:.35,ease:'power1.inOut',onUpdate:draw},'+=1.2');walk(L);tl.to(o,{f:1,duration:.35,ease:'power1.inOut',onUpdate:draw},'+=.6').to({},{duration:.5})};
 draw();gsap.delayedCall(.9,go);b.addEventListener('click',go);document.querySelector('#h-b').addEventListener('change',go); // a tap, or a brand name typed in the ring, makes it show its tail
 return on=>{if(tl&&tl.paused()===on)tl.paused(!on)}}
