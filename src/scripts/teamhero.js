// The header of the team page: everyone runs in front of the camera, squeezes up, and the flash goes. "Take another" does it again in a new order
export function teamhero(gsap,calm){
 const h=document.querySelector('.tp-hero'),$=s=>h.querySelector(s),$$=s=>[...h.querySelectorAll(s)],name=$('.wb-name'),pic=$('.tp-pic'),cap=$('.tp-cap'),btn=$('.tp-again'),fl=$('.tp-flash'),men=$$('.tp-m'),caps=JSON.parse(cap.dataset.all),X=men.map(m=>+m.dataset.x);let take=0,busy=!calm,order=men.map((_,i)=>i);
 const io=new IntersectionObserver(e=>h.classList.toggle('hush',!e.at(-1).isIntersecting));io.observe(h);
 const say=()=>{cap.textContent=caps[take%caps.length]};
 const flash=()=>{pic.classList.add('snap');if(!calm)gsap.set(pic,{rotation:2});if(!calm)gsap.fromTo(fl,{opacity:1},{opacity:0,duration:.6,ease:'power2.out'});say()};
 const mix=()=>{const o=[...order];do o.sort(()=>Math.random()-.5);while(o.some((v,i)=>v===order[i]));order=o};
 const place=(m,i,o)=>{const to=X[order.indexOf(i)]-X[i];return to};
 btn.addEventListener('click',()=>{if(busy)return;take++;mix();if(calm){men.forEach((m,i)=>m.setAttribute('transform',`translate(${place(m,i)} 0)`));say();return}
  busy=true;pic.classList.remove('snap');gsap.set(pic,{rotation:0});const jump=men[take%men.length];
  gsap.timeline({onComplete:()=>{busy=false}}).add(()=>men.forEach(m=>m.classList.add('walk')))
   .to(men,{x:i=>place(men[i],i),duration:1,ease:'power1.inOut'}).add(()=>men.forEach(m=>m.classList.remove('walk')))
   .to(jump,{y:-90,duration:.26,ease:'power2.out'},'+=.25').add(flash).to(jump,{y:0,duration:.4,ease:'bounce.out'},'+=.45')});
 if(calm){h.classList.add('go');name.remove();pic.classList.add('snap');say();return}
 h.classList.add('run');gsap.set(men,{x:1100});cap.textContent='';
 const go=()=>{const pill=$('.pill'),n=name.getBoundingClientRect(),p=pill.getBoundingClientRect(),a=gsap.timeline();h.classList.add('go');
  a.set(pill,{opacity:0},0).to(name,{x:p.left+p.width/2-n.left-n.width/2,y:p.top+p.height/2-n.top-n.height/2,scale:p.width/n.width*.86,rotation:-3,duration:.5,ease:'power3.inOut'},.12).to(pill,{opacity:1,duration:.12},.52).to(name,{opacity:0,duration:.12},.54).add(()=>name.remove(),.7)
   .from($$('h1 span'),{y:90,opacity:0,duration:.5,stagger:.09,ease:'back.out(1.5)'},.46).from('.wb-tx .cta',{y:40,opacity:0,duration:.4,ease:'power3.out'},.8).from(pic,{y:()=>innerHeight*.9,duration:.6,ease:'power3.out'},.3);
  // they run in from the right, the farthest spot first
  [0,1,2,3,4,5].forEach((i,k)=>{const m=men[i],t=.75+k*.17;a.add(()=>m.classList.add('walk'),t).to(m,{x:0,duration:.95,ease:'none'},t).add(()=>m.classList.remove('walk'),t+.95).to(m,{y:-20,duration:.12,ease:'power2.out'},t+.95).to(m,{y:0,duration:.26,ease:'bounce.out'},t+1.07)});
  a.add(()=>{flash();busy=false},2.95).from(btn,{opacity:0,duration:.35},3.3)};
 Promise.race([document.fonts.load('700 100px "Gemunu Libre"','team'),new Promise(r=>setTimeout(r,800))]).catch(()=>{}).then(go)}
