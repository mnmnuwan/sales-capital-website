import {arrive,gsap} from './arrive.js';
// The towers rise from the ground, the peacock lands on the roof, and the sold apartments light up. It plays once
arrive(tl=>{const w=gsap.utils.shuffle(gsap.utils.toArray('.lit'));
 tl.from('#rise',{y:610,duration:1,ease:'power3.out'},.5).from('.cs-hero .lead,.cs-hero .cta',{opacity:0,y:24,duration:.45,stagger:.1},.8).from(w,{opacity:0,duration:.35,ease:'none',stagger:{amount:1.9}},1.6)});
