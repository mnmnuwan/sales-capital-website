import gsap from 'gsap';
import {nav} from './nav.js';import {soon} from './soon.js';import {leave} from './leave.js';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||location.search==='?calm';if(calm)document.documentElement.classList.add('calm');
nav(gsap,calm);soon();leave(gsap,calm);
