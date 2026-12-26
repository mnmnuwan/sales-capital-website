import gsap from 'gsap';
import {nav} from './nav.js';import {soon} from './soon.js';import {leave} from './leave.js';import {callshero} from './callshero.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],press=(L,b)=>L.forEach(x=>x.setAttribute('aria-pressed',x===b)),only=(L,i)=>L.forEach((x,k)=>x.classList.toggle('on',k===i));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
nav(gsap,calm);soon();leave(gsap,calm);callshero(gsap,calm);$$('.tail').forEach(e=>e.classList.remove('hush'));
const once=(el,f,o)=>{const io=new IntersectionObserver(e=>{if(e.at(-1).isIntersecting){io.disconnect();f()}},o);io.observe(el)};
{// QUALIFY. Each question gets its answer, then the lead is sorted
 const B=$$('.cc-leads button'),C=$$('.cc-call');let T=[],mine=false;
 const call=i=>{T.forEach(clearTimeout);T=[];press(B,B[i]);only(C,i);const L=$$('li',C[i]),v=$('.cc-ver',C[i]),end=()=>{v.classList.add('show');B[i].classList.add('done')};
  if(calm){L.forEach(l=>l.classList.add('show','ans'));end();return}
  L.forEach(l=>l.classList.remove('show','ans'));v.classList.remove('show');L.forEach((l,k)=>{T.push(setTimeout(()=>l.classList.add('show'),200+k*950),setTimeout(()=>l.classList.add('ans'),700+k*950))});T.push(setTimeout(end,4300))};
 B.forEach((b,i)=>b.addEventListener('click',()=>{mine=true;call(i)}));if(calm)call(0);else once($('.cc-calls'),()=>{if(!mine)call(0)},{threshold:.35})}
{// THE KEYPAD
 const B=$$('.cc-keys button'),K=$$('.cc-k'),load=i=>{const m=$('img',K[i]);if(m&&!m.getAttribute('src')){m.sizes='(max-width:1000px) 92vw, 640px';m.srcset=m.dataset.set;m.src=m.dataset.src}};
 const show=i=>{load(i);press(B,B[i]);only(K,i)};B.forEach((b,i)=>{b.addEventListener('click',()=>show(i));b.addEventListener('pointerenter',()=>load(i))});
 // the number keys work too while the keypad has the focus
 $('.cc-keys').addEventListener('keydown',e=>{const n=+e.key;if(n>=1&&n<=B.length){show(n-1);B[n-1].focus()}})}
{// OUR FLOOR, a few silent seconds. Fetched only when it is about to be seen
 const v=$('.cc-film video'),b=$('.cc-stop');let on=!calm,near=false;const run=()=>{b.setAttribute('aria-label',on?'Pause the video':'Play the video');b.parentNode.classList.toggle('held',!on);if(on&&near&&!document.hidden){if(!v.getAttribute('src'))v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()};
 b.addEventListener('click',()=>{on=!on;run()});document.addEventListener('visibilitychange',run);new IntersectionObserver(e=>{near=e.at(-1).isIntersecting;run()},{rootMargin:'100px'}).observe(v);run()}
{// THE CRACK. Without a CRM the notes slide into it one by one. With one it closes and every note has a next step
 const W=$('.cc-x'),F=$('.cc-fl'),L=$$('.cc-notes li'),[off,on]=$$('.cc-sw button'),say=$('.cc-count');let T=[],safe=false;const n=L.length;
 const fall=l=>{const d=F.offsetHeight-l.offsetTop+20;l.style.setProperty('--d',d+'px');l.classList.add('lost')};
 const set=v=>{safe=v;T.forEach(clearTimeout);T=[];press([off,on],v?on:off);W.classList.toggle('safe',v);L.forEach(l=>l.classList.remove('lost'));
  if(v){say.textContent=`${n} of ${n} have a next step.`;return}
  const order=[5,2,7,0,4,1,6].filter(i=>i<n);let k=0;say.textContent=`${n} leads came in.`;const tick=()=>{fall(L[order[k]]);k++;say.textContent=`${k} of ${n} forgotten.`;if(k<order.length)T.push(setTimeout(tick,calm?0:520))};if(calm)while(k<order.length){fall(L[order[k]]);k++;say.textContent=`${k} of ${n} forgotten.`}else T.push(setTimeout(tick,800))};
 off.addEventListener('click',()=>set(false));on.addEventListener('click',()=>set(true));say.textContent=`${n} leads came in.`;if(calm)set(false);else once(F,()=>{if(!safe&&!T.length)set(false)},{threshold:.55});
 let w=innerWidth;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;L.forEach(l=>{if(l.classList.contains('lost'))fall(l)})})}
{// DILINI. The messages up to the chosen day
 const B=$$('.cc-days button'),M=$$('.cc-m'),u=$('.cc-warm u'),box=$('.cc-th');let T=[],mine=false;
 const show=i=>{B.forEach((b,k)=>{b.setAttribute('aria-pressed',k===i);b.classList.toggle('past',k<i)});M.forEach((m,k)=>m.classList.toggle('on',k<=i));u.style.width=M[i].dataset.w+'%';box.scrollTo({top:M[i].offsetTop+M[i].offsetHeight-box.clientHeight+12,behavior:calm?'instant':'smooth'})};
 B.forEach((b,i)=>b.addEventListener('click',()=>{mine=true;T.forEach(clearTimeout);show(i)}));show(0);
 if(!calm)once($('.cc-chat'),()=>{if(!mine)T=B.slice(1).map((_,i)=>setTimeout(()=>show(i+1),1500*(i+1)))},{threshold:.5})}
{// SAME LEADS, MORE CUSTOMERS. Sample numbers: 8 buy by themselves, and 8 more when all 100 get a follow-up
 const r=$('#fu'),D=$$('.cc-dots i'),out=$('.cc-rng output'),bar=$('.cc-cost u'),c=f=>Math.round(8+.08*f),base=c(20);let mine=false;
 // spread them over the board, so it does not fill like a bar
 const spot=D.map((_,i)=>D[i*37%100]);
 const set=f=>{const k=c(f),less=Math.round((1-base/k)*100);out.textContent=f;$('#g1').textContent=k;$('#g2').textContent=f-k;$('#g3').textContent=100-f;spot.forEach((d,i)=>d.className=i<k?'k1':i<f?'k2':'k3');bar.style.width=base/k*100+'%';$('#g4').textContent=less?`${less}% less`:'Your starting point';r.style.setProperty('--v',(f-20)/80*100+'%')};
 r.addEventListener('input',()=>{mine=true;set(+r.value)});set(20);
 if(!calm)once($('.cc-board'),()=>{const o={v:20};gsap.to(o,{v:70,duration:1.8,delay:.5,ease:'power2.inOut',onUpdate:()=>{if(mine)return;const v=Math.round(o.v/5)*5;if(+r.value!==v){r.value=v;set(v)}}})},{threshold:.5})}
