import {arrive,calm,$,$$,player,stop} from './arrive.js';
// THE TELEVISION. It turns upright for phone videos and lies flat for wide ones. A video is fetched only when someone presses play
const D=JSON.parse($('#tv-d').textContent),tv=$('#tv'),sc=$('#screen'),go=$('#go'),img=$('img',go),now=$('#now'),chs=$$('[data-ch]'),cards=$$('.guide button');let c=0,v=0,t;
const mark=()=>{chs.forEach((b,i)=>b.setAttribute('aria-pressed',i===c));cards.forEach(b=>b.classList.toggle('on',+b.dataset.c===c&&+b.dataset.v===v))};
const play=()=>{const k=D[c][v];stop(sc);const p=player({...k,t:k.t+', '+k.b});sc.prepend(p);tv.classList.add('live');p.focus?.({preventScroll:true});p.addEventListener('ended',()=>{const L=D[c];tune(c,(v+1)%L.length)});p.addEventListener('error',()=>{now.firstChild.textContent='This video could not load. Try the next one.'})};
const tune=(a,b,start)=>{c=a;v=b;const k=D[c][v];stop(sc);tv.classList.remove('live');clearTimeout(t);
 if(!calm){sc.classList.remove('fuzz');void sc.offsetWidth;sc.classList.add('fuzz');t=setTimeout(()=>sc.classList.remove('fuzz'),460)}
 tv.style.setProperty('--r',k.r);tv.classList.toggle('wide',k.r>1.2);img.style.visibility=k.img?'visible':'hidden';if(k.img)img.src=k.img;go.setAttribute('aria-label',`Play ${k.t}, ${k.b}`);now.innerHTML='<b></b><span></span>';now.firstChild.textContent=k.t;now.lastChild.textContent=k.b+(k.l?', '+k.l:'');mark();if(start)play()};
const by=n=>{let a=c,b=v+n;if(b>=D[a].length){a=(a+1)%D.length;b=0}else if(b<0){a=(a-1+D.length)%D.length;b=D[a].length-1}tune(a,b)};
chs.forEach((b,i)=>b.addEventListener('click',()=>tune(i,0)));go.addEventListener('click',play);$('#prev').addEventListener('click',()=>by(-1));$('#next').addEventListener('click',()=>by(1));
cards.forEach(b=>b.addEventListener('click',()=>{const r=tv.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)tv.scrollIntoView({block:innerWidth<900?'start':'center',behavior:calm?'auto':'smooth'});tune(+b.dataset.c,+b.dataset.v,true)}));
// a playing video stops when you scroll well past it
new IntersectionObserver(e=>{if(!e.at(-1).isIntersecting)$('video',sc)?.pause()}).observe(tv);
mark();
arrive(tl=>{tl.from('.ow-fl',{yPercent:110,duration:.45,ease:'power3.out'},.4).from('.tv-bx,.tv-lg',{y:innerHeight,rotation:-8,duration:.7,ease:'back.out(1.1)'},.5).fromTo('.tv-ch button',{x:-80,opacity:0},{x:0,opacity:1,duration:.4,stagger:.05,ease:'back.out(1.6)',clearProps:'transform,opacity'},.7).from('.tv-her',{x:420,duration:.8,ease:'none',onStart:()=>$('.tv-her').classList.add('walk'),onComplete:()=>$('.tv-her').classList.remove('walk')},.6)});
