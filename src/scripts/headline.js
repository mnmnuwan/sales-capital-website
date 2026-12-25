// The growing headline. Three plain lines land in a pile, then the four bars of "grow" shoot up and push the top lines into place.
// Pull a service out of the stack and the bars sink; put it back and they grow again.
export function headline(gsap,calm){
 const svg=document.querySelector('#look'),[a,b,c]=['a','b','c'].map(k=>svg.querySelector(`[data-l=${k}]`));
 const bars=[...svg.querySelectorAll('.bar')].map((el,i)=>({el,full:+el.dataset.h,h:+el.dataset.h,x:i*253+120.5,box:el.children[0],letter:el.children[1]}));
 if(calm)return{sag(){},rise(){}};
 const fall={a:0,b:0,c:0},put=(el,y)=>el.setAttribute('transform',`translate(0 ${y.toFixed(1)})`);
 const draw=()=>{
  bars.forEach(({h,x,box,letter})=>{const v=Math.max(h,0),k=Math.min(1,v/150);box.setAttribute('height',v.toFixed(1));box.setAttribute('y',(500-v).toFixed(1));letter.setAttribute('transform',`translate(${x} ${(500-v).toFixed(1)}) scale(${k.toFixed(3)})`)});
  // "stacked to" rides on the first three bars; the top line rides on that, and on the last bar
  const low=bars[2].full-Math.max(bars[0].h,bars[1].h,bars[2].h),top=Math.min(low,bars[3].full-bars[3].h);
  put(b,low+fall.b);put(a,top+fall.a);put(c,fall.c)};
 const grow=(tl,at,gap)=>bars.forEach((o,i)=>tl.to(o,{h:o.full,duration:.5,ease:'back.out(1.7)'},at+i*gap));
 bars.forEach(o=>o.h=0);fall.a=fall.b=fall.c=-1100;draw();
 let tl=gsap.timeline({onUpdate:draw});
 ['c','b','a'].forEach((k,i)=>tl.to(fall,{[k]:0,duration:.6,ease:'bounce.out'},.1+i*.17));
 grow(tl,1.1,.17);
 const run=make=>{tl.progress(1).kill();tl=gsap.timeline({onUpdate:draw});make(tl)};
 bars.forEach((o,i)=>o.el.addEventListener('pointerenter',()=>{if(!tl.isActive())run(t=>t.to(o,{h:o.full+30,duration:.16,ease:'power2.out'}).to(o,{h:o.full,duration:.45,ease:'bounce.out'}))}));
 return{sag:()=>run(t=>bars.forEach((o,i)=>t.to(o,{h:o.full*.45,duration:.35,ease:'power2.in'},(3-i)*.04))),rise:()=>run(t=>grow(t,0,.08))}}
