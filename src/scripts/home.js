import gsap from 'gsap';
import {line} from './line.js';
import {toys} from './toys.js';
import {tower} from './tower.js';
import {headline} from './headline.js';
import {rail} from './rail.js';
import {nav} from './nav.js';
import {soon} from './soon.js';
import {leave} from './leave.js';import {seen} from './ahead.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// add ?calm to the address to see the version for people who have animation turned off
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
// the opening waits for the headline font, but never longer than 0.8 seconds
Promise.race([document.fonts.load('700 100px "Gemunu Libre"','grow'),new Promise(r=>setTimeout(r,800))]).catch(()=>{}).then(seen).then(()=>{tower(gsap,calm,headline(gsap,calm));$('.hero').classList.add('go')});
nav(gsap,calm);toys(gsap,calm);rail(gsap,calm);
const draw=line(calm);
// characters move only while they are on screen
const io=new IntersectionObserver(es=>es.forEach(({target:t,isIntersecting:v})=>{t.classList.toggle('hush',!v);if(v&&!calm)t.classList.add('run')}));$$('.lv').forEach(e=>io.observe(e));
const once=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');e.target.classList.add('pk-on');once.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.tail').forEach(e=>once.observe(e));if(!calm)$$('[data-up]').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('wait');once.observe(e)}});
// the opening words fill in as you read
const words=$$('#fill i'),fill=$('#fill');
if(!calm)gsap.ticker.add(()=>{const r=fill.getBoundingClientRect();if(r.bottom<-200||r.top>innerHeight+200)return;const p=(innerHeight*.82-r.top)/(r.height+innerHeight*.22),n=Math.ceil(p*words.length);words.forEach((w,i)=>{const v=i<n;if(v!==w.v){w.v=v;w.classList.toggle('on',v)}})});
gsap.ticker.add(draw);
// the intro video opens out of whatever was clicked, and never plays until then
const film=$('#film'),vid=$('video',film);$$('[data-film]').forEach(b=>b.addEventListener('click',()=>{const r=b.getBoundingClientRect(),at=`${r.left+Math.min(r.width/2,24)}px ${r.top+r.height/2}px`;film.showModal();document.documentElement.style.overflow='hidden';if(!calm)film.animate({clipPath:[`circle(0px at ${at})`,`circle(150vmax at ${at})`]},{duration:650,easing:'cubic-bezier(.5,0,.2,1)'});vid.play().catch(()=>{})}));film.addEventListener('close',()=>{vid.pause();document.documentElement.style.overflow=''});
soon();leave(gsap,calm);
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
