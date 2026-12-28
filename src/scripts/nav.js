// A yellow highlight slides to the word you point at. On Services and Our work the menu opens and the highlight stays on that word. Move away and it all folds back.
import {late as stills} from './late.js';import {ahead} from './ahead.js';
export function nav(gsap,calm){
 stills();ahead();
 const $=s=>document.querySelector(s),hd=$('#hd'),sheet=$('#menu'),mb=$('#mb'),sel=$('#sel'),big=$('#big-pk').firstElementChild,links=[...hd.querySelectorAll('.navbar nav>a')],menus=links.filter(a=>a.dataset.menu),small=()=>innerWidth<900;
 let open=null,late,tail,step,home=links.find(a=>[a.dataset.menu,a.dataset.sec].includes(document.body.dataset.at||(location.pathname.startsWith('/services/')?'svc':'-'))),y0=0;const base=home;
 // the highlight: on a word (yellow), or back on the page or part you are on (pale), or gone if that is none of them
 const put=(a,cls)=>{const from=sel.classList.contains('lit')||sel.classList.contains('here');sel.classList.remove('lit','here');if(!a||small())return;
  // coming from nothing it appears in place instead of sliding in from the last word
  if(!from){sel.classList.add('cut');sel.offsetWidth}sel.style.width=a.offsetWidth+'px';sel.style.transform=`translateX(${a.offsetLeft}px)`;if(!from){sel.offsetWidth;sel.classList.remove('cut')}sel.classList.add(cls)};
 const light=a=>put(a,'lit'),rest=()=>open?light(menus.find(a=>a.dataset.menu===open)):put(home,'here');
 const set=m=>{clearTimeout(late);if(m===open)return;const was=open;open=m;hd.classList.toggle('on',!!m);sheet.inert=!m;
  menus.forEach(a=>a.setAttribute('aria-expanded',a.dataset.menu===m));mb.setAttribute('aria-expanded',!!m);mb.setAttribute('aria-label',m?'Close the menu':'Menu');
  document.documentElement.style.overflow=m&&small()?'hidden':'';clearTimeout(tail);clearTimeout(step);
  if(m){sheet.dataset.m=m;y0=scrollY;tail=setTimeout(()=>big.classList.add('pk-on'),calm||was?0:330);
   if(was&&!calm&&!small()){gsap.set(big,{scaleX:m==='work'?-1:1,transformOrigin:'58% 100%'});big.classList.add('step');step=setTimeout(()=>{big.classList.remove('step');gsap.set(big,{clearProps:'transform'})},500)}}
  else{big.classList.remove('pk-on','step');gsap.set(big,{clearProps:'transform'})}
  rest()};
 const shut=(ms=0)=>{clearTimeout(late);late=setTimeout(()=>{set(null);rest()},ms)};
 // mouse: hover opens, leaving folds it away. The short wait forgives a hand that slips for a moment
 links.forEach(a=>{let t;a.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(late);clearTimeout(t);light(a);
   if(a.dataset.menu)t=setTimeout(()=>set(a.dataset.menu),open?90:60);else if(open)t=setTimeout(()=>{set(null);light(a)},90)});a.addEventListener('pointerleave',()=>clearTimeout(t))});
 [hd.querySelector('.navbar nav'),sheet].forEach(el=>{el.addEventListener('pointerenter',()=>clearTimeout(late));el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!small())shut(220)})});
 sheet.addEventListener('pointerenter',rest);
 // the Tab key moves the highlight too
 links.forEach(a=>{a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))light(a)});a.addEventListener('blur',()=>rest())});
 // finger or keyboard: the word opens and closes its menu. A mouse click goes to that part of the page
 let touch=false;hd.addEventListener('pointerdown',e=>touch=e.pointerType!=='mouse');
 menus.forEach(a=>a.addEventListener('click',e=>{const key=e.detail===0;if(!key&&!touch){set(null);return}e.preventDefault();const m=a.dataset.menu,go=open===m?null:m;set(go);if(key&&go)setTimeout(()=>sheet.querySelector(`.m-${go} a`).focus(),calm?0:340)}));
 mb.addEventListener('click',()=>set(open?null:'svc'));sheet.addEventListener('click',e=>{if(e.target.closest('a'))set(null)});
 addEventListener('pointerdown',e=>{if(open&&!hd.contains(e.target)||e.target.className==='dim')set(null)});
 hd.addEventListener('keydown',e=>{if(e.key==='Escape'&&open){const a=small()?mb:menus.find(x=>x.dataset.menu===open);set(null);a.focus()}});
 hd.addEventListener('focusout',e=>{if(open&&!small()&&e.relatedTarget&&!hd.contains(e.relatedTarget))set(null)});
 addEventListener('scroll',()=>{if(open&&!small()&&Math.abs(scrollY-y0)>60)set(null)},{passive:true});
 let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;set(null);rest()}});
 // at rest it marks the part of the page you are reading
 const seen=new Map(),io=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target.id,e.isIntersecting));const a=links.find(l=>l.dataset.sec&&seen.get(l.dataset.sec))||base;if(a!==home){home=a;if(!open&&!sel.classList.contains('lit'))rest()}},{rootMargin:'-45% 0px -50% 0px'});
 links.forEach(a=>{const s=a.dataset.sec&&document.getElementById(a.dataset.sec);if(s)io.observe(s)});
 document.fonts.ready.then(rest);rest()}
