// Brand characters: they walk in when their section has opened, and rest whenever they are off screen or the page is zooming.
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export function crew(gsap){
 const tails=[...document.querySelectorAll('.tail')];if(calm)return tails.forEach(e=>e.classList.add('pk-on'));
 const seen=(e,m=0)=>{const r=e.getBoundingClientRect();return r.height&&r.bottom>m&&r.top<innerHeight-m};
 const lead=[...document.querySelectorAll('.lc')].map(e=>({e,w:e.querySelector('.lw'),box:e.closest('.inner')})),live=[...document.querySelectorAll('.lv')].map(e=>({e}));
 lead.forEach(o=>o.e.classList.add('wait'));
 const put=(e,c,v)=>{if(e.classList.contains(c)!==v)e.classList.toggle(c,v)};
 const enter=o=>{o.done=1;o.e.classList.add('run','walk');o.e.classList.remove('wait');setTimeout(()=>o.e.classList.remove('walk'),2050)};
 let n=0;gsap.ticker.add(()=>{if(n++%10)return;
  lead.forEach(o=>{const open=o.box?.style.pointerEvents!=='none',s=open&&seen(o.e,o.done?0:innerHeight*.12);if(s&&!o.done)enter(o);if(o.done)put(o.e,'hush',!s)});
  live.forEach(({e})=>{const top=e.closest('.hero'),s=seen(e)&&!(top&&scrollY>12);if(s)put(e,'run',true);if(s&&e.classList.contains('tail')&&seen(e,90))put(e,'pk-on',true);put(e,'hush',!s)})})}

