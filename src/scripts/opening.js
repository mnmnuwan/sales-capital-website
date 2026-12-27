// How every inner page starts. The big name from the last page is already on screen; the header moves only once the page has finished its heavy work.
import {seen} from './ahead.js';
export function opening(gsap,go){
 // Without this GSAP waits one frame before it hides what is about to move in, and the finished header flashes for a moment
 gsap.defaults({lazy:false});
 // If the computer is busy, slow down for a moment. Never jump ahead
 gsap.ticker.lagSmoothing(50,17);
 let done=false;const start=()=>{if(done)return;done=true;const p=document.querySelector('.goname')?.parentElement.querySelector('.pill');if(p)gsap.set(p,{opacity:0});go()};
 // four smooth frames in a row means the page is ready
 const calmDown=()=>{let last=0,good=0;const f=n=>{if(done)return;good=last&&n-last<30?good+1:0;last=n;if(good>=4)start();else requestAnimationFrame(f)};requestAnimationFrame(f)};
 seen().then(()=>{document.fonts.load('700 100px "Gemunu Libre"','name').catch(()=>{}).then(calmDown);setTimeout(start,500)})}
