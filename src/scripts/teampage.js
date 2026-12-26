import gsap from 'gsap';
import {nav} from './nav.js';import {soon} from './soon.js';import {leave} from './leave.js';import {teamhero} from './teamhero.js';import {team} from './team.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
nav(gsap,calm);soon();leave(gsap,calm);teamhero(gsap,calm);team();$$('.tail').forEach(e=>e.classList.remove('hush'));
new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('hush',!e.isIntersecting);if(e.isIntersecting&&!calm)e.target.classList.add('run')})).observe($('.tp-row'));
new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('hush',!e.isIntersecting);if(e.isIntersecting&&!calm)e.target.classList.add('run')})).observe($('.tm-l'));
{// say what you need, and the teams for that job step forward
 const B=$$('.tp-need button'),R=$('.tp-row'),L=$$('.tp-row li'),say=$('.tp-says');
 B.forEach(b=>b.addEventListener('click',()=>{const w=b.dataset.w.split(' ');B.forEach(x=>x.setAttribute('aria-pressed',x===b));R.classList.toggle('some',w.length<6);let k=0;L.forEach(l=>{const on=w.includes(l.dataset.k);l.classList.toggle('in-job',on);if(on&&!calm){const f=l.querySelector('svg');gsap.killTweensOf(f);gsap.timeline({delay:k++*.09}).fromTo(f,{y:0},{y:-26,duration:.17,ease:'power2.out'}).to(f,{y:0,duration:.35,ease:'bounce.out'})}});say.textContent=b.dataset.s}))}
