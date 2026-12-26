import {arrive,calm,$,$$,player,stop} from './arrive.js';
// THE TELEVISION picks the video, and it plays large, over the whole screen. A video is fetched only when someone presses play
const D=JSON.parse($('#tv-d').textContent),tv=$('#tv'),sc=$('#screen'),go=$('#go'),img=$('img',go),now=$('#now'),view=$('#view'),box=$('#film-in'),chs=$$('[data-ch]'),cards=$$('.guide button');let c=0,v=0,t;
const mark=()=>{chs.forEach((b,i)=>b.setAttribute('aria-pressed',i===c));cards.forEach(b=>b.classList.toggle('on',+b.dataset.c===c&&+b.dataset.v===v))};
// the large view: the video grows out of the picture that was pressed. The rest of the channel is one press away
const play=from=>{const k=D[c][v],L=D[c],was=from?.getBoundingClientRect();stop(box);const p=player({...k,t:k.t+', '+k.b});p.style.setProperty('--r',k.r);p.style.aspectRatio=k.r;view.classList.toggle('wide',k.r>1.2);view.style.setProperty('--r0',k.r);
 $('h2',view).textContent=k.t;$('.la-b',view).textContent=k.b+(k.l?', '+k.l:'');$('.tv-vm',view).hidden=L.length<2;$('.tv-vm p',view).textContent='More on this channel';
 $('.tv-vm ul',view).replaceChildren(...L.map((x,i)=>{const li=document.createElement('li'),b=document.createElement('button'),m=document.createElement('img');b.style.setProperty('--r',x.r);b.setAttribute('aria-label',x.t+', '+x.b);if(i===v)b.setAttribute('aria-current','true');m.alt='';m.src=x.img||'';b.append(m);b.addEventListener('click',()=>{if(i!==v)tune(c,i,true)});li.append(b);return li}));
 box.append(p);if(!view.open){view.showModal();document.documentElement.style.overflow='hidden'}p.focus?.({preventScroll:true});p.addEventListener('error',()=>{$('.la-b',view).textContent='This video could not load. Try the next one.'});
 if(!calm){const q=p.getBoundingClientRect();p.animate(was?.width?{transform:[`translate(${was.left+was.width/2-q.left-q.width/2}px,${was.top+was.height/2-q.top-q.height/2}px) scale(${was.width/q.width})`,'none']}:{opacity:[.2,1]},{duration:was?380:220,easing:'cubic-bezier(.2,.9,.3,1)'})}};
const tune=(a,b,start,from)=>{c=a;v=b;const k=D[c][v];clearTimeout(t);
 if(!calm){sc.classList.remove('fuzz');void sc.offsetWidth;sc.classList.add('fuzz');t=setTimeout(()=>sc.classList.remove('fuzz'),460)}
 tv.style.setProperty('--r',k.r);tv.classList.toggle('wide',k.r>1.2);img.style.visibility=k.img?'visible':'hidden';if(k.img)img.src=k.img;go.setAttribute('aria-label',`Play ${k.t}, ${k.b}`);now.innerHTML='<b></b><span></span>';now.firstChild.textContent=k.t;now.lastChild.textContent=k.b+(k.l?', '+k.l:'');mark();if(start)play(from)};
const by=(n,start)=>{let a=c,b=v+n;if(b>=D[a].length){a=(a+1)%D.length;b=0}else if(b<0){a=(a-1+D.length)%D.length;b=D[a].length-1}tune(a,b,start)};
chs.forEach((b,i)=>b.addEventListener('click',()=>tune(i,0)));go.addEventListener('click',()=>play(sc));$('#prev').addEventListener('click',()=>by(-1));$('#next').addEventListener('click',()=>by(1));
cards.forEach(b=>b.addEventListener('click',()=>tune(+b.dataset.c,+b.dataset.v,true,$('.gd-p',b))));
$$('[data-go]',view).forEach(b=>b.addEventListener('click',()=>by(+b.dataset.go,true)));
view.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&e.target.tagName!=='VIDEO'){e.preventDefault();by(d,true)}});
view.addEventListener('close',()=>{stop(box);document.documentElement.style.overflow=''});
mark();
arrive(tl=>{tl.from('.ow-fl',{yPercent:110,duration:.45,ease:'power3.out'},.4).from('.tv-bx,.tv-lg',{y:innerHeight,rotation:-8,duration:.7,ease:'back.out(1.1)'},.5).fromTo('.tv-ch button',{x:-80,opacity:0},{x:0,opacity:1,duration:.4,stagger:.05,ease:'back.out(1.6)',clearProps:'transform,opacity'},.7).from('.tv-her',{x:420,duration:.8,ease:'none',onStart:()=>$('.tv-her').classList.add('walk'),onComplete:()=>$('.tv-her').classList.remove('walk')},.6)});
