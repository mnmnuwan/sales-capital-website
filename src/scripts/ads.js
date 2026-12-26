import gsap from 'gsap';
import {nav} from './nav.js';import {soon} from './soon.js';import {leave} from './leave.js';import {adshero} from './adshero.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],press=(L,b)=>L.forEach(x=>x.setAttribute('aria-pressed',x===b)),only=(L,i)=>L.forEach((x,k)=>x.classList.toggle('on',k===i));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
nav(gsap,calm);soon();leave(gsap,calm);adshero(gsap,calm);$$('.tail').forEach(e=>e.classList.remove('hush'));
const once=(el,f,o)=>{const io=new IntersectionObserver(e=>{if(e.at(-1).isIntersecting){io.disconnect();f()}},o);io.observe(el)};
const play=v=>{if(!v.getAttribute('src'))v.src=v.dataset.src;v.play().catch(()=>{})};
{// THE LIGHTS. A post lights a few followers, an ad lights the people you chose
 const W=$('.pm-w'),B=$$('.pm-sw button',W),p=$('.pm-try p');let mine=false;const set=i=>{press(B,B[i]);W.classList.toggle('lit',!!i);p.textContent=i?p.dataset.on:p.dataset.off};
 B.forEach((b,i)=>b.addEventListener('click',()=>{mine=true;set(i)}));if(!calm)once($('.pm-town'),()=>setTimeout(()=>{if(!mine)set(1)},1700),{threshold:.6})}
{// META. The person you choose sees the ad that suits them
 const B=$$('.pm-ppl button'),A=$$('.pm-ad'),Y=$$('.pm-why ul'),load=i=>{const m=$('img',A[i]);if(!m.getAttribute('src')){m.sizes='420px';m.srcset=m.dataset.set;m.src=m.dataset.src}};
 B.forEach((b,i)=>{b.addEventListener('pointerenter',()=>load(i));b.addEventListener('click',()=>{load(i);press(B,b);only(A,i);only(Y,i)})})}
{// GOOGLE. Your brand moves from page two to the top
 const D=JSON.parse($('#pm-d').textContent),X=$('.pm-serp'),B=$$('.pm-sw button',X),me=$('.me',X),L=$$('.pm-res li',X),q=$('.pm-q b'),inp=$('#pm-b'),bn=$('.bn',me),tag=$('small',me);let at=0,mine=false,ty;
 const set=v=>{press(B,B[+v]);const was=L.map(l=>l.offsetTop);X.classList.toggle('pm-first',v);tag.textContent=v?tag.dataset.on:tag.dataset.off;if(!calm)L.forEach((l,i)=>{const d=was[i]-l.offsetTop;if(d)l.animate({transform:[`translateY(${d}px)`,'none']},{duration:560,easing:'cubic-bezier(.3,1.2,.4,1)'})})};
 const ask=i=>{at=i;clearInterval(ty);const t=D[i].search;$$('.ot',X).forEach(o=>o.textContent=D[i].other);$('p',me).textContent=D[i].line;if(calm){q.textContent=t;return}let n=0;q.textContent='';ty=setInterval(()=>{q.textContent=t.slice(0,++n);if(n>=t.length)clearInterval(ty)},38)};
 B.forEach((b,i)=>b.addEventListener('click',()=>{mine=true;set(!!i)}));$('.pm-nx').addEventListener('click',()=>ask((at+1)%D.length));inp.addEventListener('input',()=>{bn.textContent=inp.value.trim()||inp.placeholder});inp.addEventListener('keydown',e=>{if(e.key==='Enter'){mine=true;set(true);inp.blur()}});
 if(!calm)once($('.pm-res'),()=>{ask(0);setTimeout(()=>{if(!mine)set(true)},2300)},{threshold:.6})}
{// YOUTUBE sample, only while you can see it
 const v=$('.pm-tube video');if(!calm)new IntersectionObserver(e=>e.at(-1).isIntersecting?play(v):v.pause(),{rootMargin:'80px'}).observe(v)}
{// TIKTOK. The ring counts three seconds, then you stay or swipe
 const V=$$('.pm-v'),H=$$('.pm-hook>div'),I=$$('.pm-blur img'),R=$('.pm-ring'),n=$('b',R),stay=$('.stay'),next=$('.next'),box=$('.pm-vs');let at=0,near=false,T=[];
 const count=()=>{T.forEach(clearTimeout);T=[];R.classList.remove('go','kept');n.textContent='3';if(calm)return;void R.offsetWidth;R.classList.add('go');[2,1,0].forEach((k,i)=>T.push(setTimeout(()=>{n.textContent=k},1000*(i+1))))};
 const run=()=>{V.forEach((d,i)=>{const v=$('video',d);if(i===at&&near&&!document.hidden&&!calm)play(v);else v.pause()})};
 const go=()=>{const o=V[at],i=(at+1)%V.length,w=V[i];at=i;only(V,i);only(H,i);only(I,i);if(!calm){o.animate({transform:['none','translateY(-100%)'],visibility:['visible','visible']},{duration:340,easing:'cubic-bezier(.5,0,.2,1)'});w.animate({transform:['translateY(100%)','none']},{duration:340,easing:'cubic-bezier(.5,0,.2,1)'})}run();count()};
 next.addEventListener('click',go);stay.addEventListener('click',()=>{T.forEach(clearTimeout);R.classList.remove('go');R.classList.add('kept');n.textContent='♥';if(!calm)R.animate({transform:['scale(1)','scale(1.35)','scale(1)']},{duration:320});play($('video',V[at]))});
 let y=null;box.addEventListener('pointerdown',e=>{y=e.clientY});box.addEventListener('pointerup',e=>{if(y!==null&&y-e.clientY>40)go();y=null});box.addEventListener('pointercancel',()=>{y=null});
 let first=true;new IntersectionObserver(e=>{near=e.at(-1).isIntersecting;run();if(near&&first){first=false;count()}},{threshold:.35}).observe(box);document.addEventListener('visibilitychange',run)}
