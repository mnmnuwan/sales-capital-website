// Phones: each scene plays by itself when it arrives, and one swipe zooms through it into the next part.
import {ScrollTrigger} from 'gsap/ScrollTrigger';
const cl=x=>Math.min(1,Math.max(0,x));
// in screens: HOLD = room to stop on the scene, ZOOM = the swipe that goes through it. REST is where the scene settles.
const HOLD=.3,ZOOM=.7,REST=HOLD*.4;
// a scene that opens into nothing only has the HOLD part, so its stops are measured on that
const hold=s=>s.next?HOLD:1,rest=s=>s.next?REST:.4;
// every new swipe, wheel movement or key press gets its own number, so the swipe that brings a scene in never skips it
let swipe=0,lastWheel=0,flick=-2,finger=false,link=-1;
addEventListener('touchstart',()=>{flick=++swipe;finger=true},{passive:true,capture:true});for(const n of['touchend','touchcancel'])addEventListener(n,e=>{finger=e.touches?.length>0},{passive:true,capture:true});addEventListener('keydown',()=>swipe++,true);
addEventListener('wheel',()=>{const n=performance.now();if(n-lastWheel>250)swipe++;lastWheel=n},{passive:true,capture:true});
// a link is on its way somewhere: let it through
export const pass=()=>{link=swipe};
export const restY=s=>s.st.start+(s.st.end-s.st.start)*rest(s);
// straight to the end of the animation
export const finish=s=>{s.clock=1;s.calm=1;s.m.setP(1);for(let i=0;i<7;i++)s.m.tick(.7)};
export function add(s){
 s.clock??=0;s.calm=0;s.zz=0;s.was=null;s.came=-1;
 s.cue=document.createElement('div');s.cue.className='cue';s.cue.setAttribute('aria-hidden','true');s.cue.innerHTML='Swipe up<svg viewBox="0 0 20 12"><path d="M2 10 10 2l8 8"/></svg>';s.el.querySelector('.sv').append(s.cue);
 const snapTo=(v,t)=>{
  if(s.clock<1&&s.came===swipe)return Math.min(v,rest(s));
  if(!s.next)return v;
  if(t.direction<0)return v>HOLD?REST:v;
  return v>(s.came===swipe?HOLD:REST+.02)?1:v};
 s.st=ScrollTrigger.create({trigger:s.el,start:'top top',end:()=>'+='+innerHeight*(s.next?HOLD+ZOOM:HOLD),pin:true,anticipatePin:1,snap:{snapTo,inertia:false,delay:.04,duration:{min:.3,max:.75},ease:'power2.out'}});
 // the scene after it follows straight away, so a swipe goes all the way there (or back) and never stops between the two
 if(!s.next)ScrollTrigger.create({start:()=>s.st.end,end:()=>s.st.end+innerHeight,snap:{snapTo:(v,t)=>t.direction<0?(v<.97?0:1):v>.03?1:0,inertia:false,delay:.04,duration:{min:.3,max:.75},ease:'power2.out'}})}
export function remove(s){s.cue?.remove();s.cue=null}
export function tick(s,dt){
 let y=scrollY,p;const {start:a,end:e}=s.st;p=(y-a)/(e-a);
 if(p>0&&(s.was===null||s.was<=0))s.came=swipe;
 // a hard flick must not carry you past a scene you haven't seen: stop on it (the next swipe always goes through)
 if(p>hold(s)&&s.clock<1&&s.came===swipe&&flick===swipe&&link!==swipe&&!finger){y=restY(s);p=rest(s);scrollTo({top:y,behavior:'instant'})}
 s.was=p;
 if(p>=1&&s.clock<1)finish(s);
 if(s.clock<1&&s.on&&a-y<innerHeight*.35){s.clock=Math.min(1,s.clock+dt/s.secs);s.m.setP(s.clock)}
 const held=s.clock<1&&s.came===swipe,to=!s.next?0:p>=1?1:held?0:cl((p-HOLD)/ZOOM);
 if(to>0&&s.clock<1)finish(s);
 // the picture follows the finger closely, but never jumps
 s.zz+=(to-s.zz)*(1-Math.exp(-dt*13));if(Math.abs(to-s.zz)<.003||p>2||p<-1)s.zz=to;
 // the scene stands still during the zoom, once it has settled
 if(s.clock>=1)s.calm=Math.min(1,s.calm+dt*1.4);const still=s.zz>0&&s.calm>=1;
 if(s.on&&s.zz<1&&!still)s.m.tick(dt);
 s.z.draw(s.zz,0,y>e?y-e:y<a?y-a:0,still);
 s.cue.classList.toggle('on',s.clock>=1&&s.zz===0&&p>=0)}
