import {arrive,calm,gsap,$,$$} from './arrive.js';
// THE WALL. Sort it, pick one group, step back or step closer. Pictures are fetched only as they come into view, in the size they are shown
const HUES=[['#F9BC15','#1B1F3B'],['#C9301F','#fff'],['#2A3990','#fff'],['#1F7F3A','#fff'],['#8E278F','#fff'],['#1B1F3B','#fff']];
const grid=$('#grid'),chips=$('#chips'),posts=$$('.wl-p',grid),zoom=$('#zoom'),man=$('#stroll'),said=$('#said'),view=$('#view');let by='brand',only='',z=1,order=posts;
const small=()=>innerWidth<700,H=()=>(small()?[58,122,300]:[92,190,400])[z];
const fit=()=>{const h=H();grid.dataset.z=z;grid.style.setProperty('--h',h+'px');for(const p of posts)p.firstChild.sizes=Math.round(h*1.12*p.style.getPropertyValue('--r'))+'px'};
const groups=()=>{const m=new Map();for(const p of posts){const k=p.dataset[by];if(k){if(!m.has(k))m.set(k,[]);m.get(k).push(p)}}return [...m].sort((a,b)=>b[1].length-a[1].length)};
// the picture you are looking at stays where it is while everything round it changes
const near=()=>{const y=innerHeight/2,x=innerWidth/2;let b=null,d=1e9;for(const p of order){const r=p.getBoundingClientRect(),q=Math.hypot(r.left+r.width/2-x,r.top+r.height/2-y);if(q<d){d=q;b=p}}return d<innerHeight?b:null};
const change=(fn,hold)=>{const was=new Map();for(const p of [...grid.children]){const r=p.getBoundingClientRect();if(r.width&&r.bottom>-200&&r.top<innerHeight+200)was.set(p,r)}const a=hold&&near(),y=a?.getBoundingClientRect().top;fn();
 if(a&&a.isConnected){const d=a.getBoundingClientRect().top-y;scrollBy({top:d,behavior:'instant'})}else if(grid.getBoundingClientRect().top<0)scrollTo({top:scrollY+$('#wall').getBoundingClientRect().top-$('#hd').offsetHeight,behavior:'instant'});
 if(calm)return;let n=0;for(const p of [...grid.children]){const r=p.getBoundingClientRect();if(!r.width||r.bottom<-50||r.top>innerHeight+50||n++>170)continue;const o=was.get(p);p.getAnimations().forEach(q=>q.cancel());
  if(o)p.animate({transform:[`translate(${o.left-r.left}px,${o.top-r.top}px) scale(${o.width/r.width})`,'none']},{duration:480,easing:'cubic-bezier(.3,.9,.3,1)'});else p.animate({opacity:[0,1],transform:['scale(.7)','none']},{duration:300,delay:120,easing:'ease-out',fill:'backwards'})}};
const lay=()=>{const G=groups(),f=document.createDocumentFragment();order=[];$$('.wl-l',grid).forEach(l=>l.remove());
 G.forEach(([k,L],i)=>{if(only&&only!==k)return;const [c,t]=HUES[i%6],l=document.createElement('button');l.className='wl-l';l.style.cssText=`--r:1.5;--c:${c};--t:${t}`;l.innerHTML='<b></b><span></span>';l.firstChild.textContent=k;l.lastChild.textContent=L.length;l.dataset.only=only?'':k;l.setAttribute('aria-label',only?`${k}. Show the whole wall again`:`Show only ${k}, ${L.length} posts`);f.append(l,...L);order.push(...L)});
 const on=new Set(order);posts.forEach(p=>{p.hidden=!on.has(p);if(p.hidden)f.append(p)});grid.append(f)};
const label=()=>{const G=groups();chips.replaceChildren(...[['','Everything'],...G.map(([k])=>[k,k])].map(([k,n],i)=>{const b=document.createElement('button');b.dataset.only=k;b.textContent=n;b.setAttribute('aria-pressed',only===k);const [c,t]=i?HUES[(i-1)%6]:['#1B1F3B','#fff'];b.style.cssText=`--c:${c};--t:${t}`;return b}))};
const pick=k=>{only=k;$$('button',chips).forEach(b=>{const on=b.dataset.only===k;b.setAttribute('aria-pressed',on);if(on)chips.scrollTo({left:b.offsetLeft-chips.clientWidth/2+b.offsetWidth/2,behavior:calm?'auto':'smooth'})});change(lay);said.textContent=`${order.length} posts${k?', '+k:''}`};
// the person on the slider walks to where you are
const stroll=()=>{const x=z/2,now=+gsap.getProperty(man,'--at')||0;if(calm){man.style.setProperty('--at',x);return}man.classList.add('run','walk');gsap.to(man,{'--at':x,scaleX:x<now?-1:1,duration:.55,ease:'none',overwrite:true,onComplete:()=>{man.classList.remove('walk');gsap.set(man,{scaleX:1})}})};
const step=n=>{n=Math.max(0,Math.min(2,n));if(n===z)return;change(()=>{z=n;fit()},true);zoom.value=z;stroll();ends();said.textContent=['Far away','A few steps away','Up close'][z]};
const ends=()=>$$('[data-step]').forEach(b=>b.disabled=z+ +b.dataset.step<0||z+ +b.dataset.step>2);
man.style.setProperty('--at',.5);fit();label();lay();ends();
$$('[data-by]').forEach(b=>b.addEventListener('click',()=>{if(by===b.dataset.by)return;by=b.dataset.by;only='';$$('[data-by]').forEach(x=>x.setAttribute('aria-pressed',x===b));label();chips.scrollLeft=0;change(lay);said.textContent=`Sorted by ${by}, ${order.length} posts`}));
chips.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(b.dataset.only)});
zoom.addEventListener('input',()=>step(+zoom.value));$$('[data-step]').forEach(b=>b.addEventListener('click',()=>step(z+ +b.dataset.step)));
new IntersectionObserver(e=>$('.wl-z').classList.toggle('off',!e.at(-1).isIntersecting),{rootMargin:'0px 0px -220px 0px'}).observe(grid);
let wd=innerWidth;addEventListener('resize',()=>{if(innerWidth!==wd){wd=innerWidth;fit()}});
// two fingers do the same
let far=0;const gap=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
grid.addEventListener('touchstart',e=>{far=e.touches.length===2?gap(e):0},{passive:true});grid.addEventListener('touchmove',e=>{if(!far||e.touches.length!==2)return;e.preventDefault();const q=gap(e)/far;if(q>1.35||q<.74){step(z+(q>1?1:-1));far=gap(e)}},{passive:false});
// A CLOSER LOOK
const im=$('img',view);let at=0,list=order;
const show=(i,dir)=>{at=(i+list.length)%list.length;const p=list[at],s=p.firstChild,d=p.dataset,w=s.width||s.naturalWidth,W=+s.getAttribute('width');im.src=s.currentSrc||s.src;im.alt=s.alt;im.style.aspectRatio=p.style.getPropertyValue('--r');im.style.setProperty('--r',p.style.getPropertyValue('--r'));im.style.setProperty('--m',Math.round(W*1.25)+'px');
 const big=new Image();big.src=s.srcset.split(', ').at(-1).split(' ')[0];big.onload=()=>{if(list[at]===p)im.src=big.src};
 $('h2',view).textContent=d.t;$('.la-b',view).textContent=d.brand;$('.la-k',view).textContent=[d.kind,d.occasion].filter(Boolean).join(', ');if(dir&&!calm)im.animate({opacity:[.2,1],transform:[`translateX(${dir*60}px)`,'none']},{duration:240,easing:'ease-out'})};
const open=(p,from,L)=>{list=L;show(L.indexOf(p));const r=from.getBoundingClientRect();view.showModal();document.documentElement.style.overflow='hidden';if(!calm){const q=im.getBoundingClientRect();im.animate({transform:[`translate(${r.left+r.width/2-q.left-q.width/2}px,${r.top+r.height/2-q.top-q.height/2}px) scale(${r.width/q.width})`,'none']},{duration:380,easing:'cubic-bezier(.2,.9,.3,1)'})}};
grid.addEventListener('click',e=>{const l=e.target.closest('.wl-l'),p=e.target.closest('.wl-p');if(l)pick(l.dataset.only);else if(p)open(p,p,order)});
$$('[data-post]').forEach(b=>b.addEventListener('click',()=>open(posts[b.dataset.post],b,posts)));
$$('[data-go]',view).forEach(b=>b.addEventListener('click',()=>show(at+ +b.dataset.go,+b.dataset.go)));
view.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();show(at+d,d)}});let x0=null;view.addEventListener('touchstart',e=>x0=e.touches.length===1?e.touches[0].clientX:null,{passive:true});view.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(at+(d<0?1:-1),d<0?1:-1);x0=null});
view.addEventListener('close',()=>{document.documentElement.style.overflow='';const p=list[at];if(list===order&&p&&!p.hidden){const r=p.getBoundingClientRect();if(r.top<80||r.bottom>innerHeight)p.scrollIntoView({block:'center',behavior:'instant'});p.focus({preventScroll:true})}});
arrive((tl)=>{tl.from('.ow-fl',{yPercent:110,duration:.45,ease:'power3.out'},.4).from('.ph-bd button',{scale:1.9,opacity:0,rotation:()=>gsap.utils.random(-30,30),duration:.32,stagger:.1,ease:'power3.in'},.55).from('.ph-her',{x:420,duration:.8,ease:'none',onStart:()=>$('.ph-her').classList.add('walk'),onComplete:()=>$('.ph-her').classList.remove('walk')},.5).fromTo('.ow-tx .cta',{y:40,opacity:0},{y:0,opacity:1,duration:.4,ease:'power3.out',clearProps:'transform,opacity'},.95)});
