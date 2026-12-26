// The header of the call centre page. The phone rings, somebody picks up, the caller speaks and our agent answers. It goes round the calls once; after that, press the phone for another
export function callshero(gsap,calm){
 const h=document.querySelector('.ch-hero'),$=s=>h.querySelector(s),$$=s=>[...h.querySelectorAll(s)],C=JSON.parse($('#ch-d').textContent),name=$('.wb-name'),hs=$('.ch-hs'),cord=$('.ch-cord'),[a,b]=$$('.ch-say'),ring=$('.ch-ring'),pick=$('.ch-pick'),o={y:0,r:0};
 let i=-1,tl,seen=true,ringing=false,rounds=0;
 // the curly cord hangs between the phone and the handset
 const wire=()=>{const x=150+o.r*2.4,y=500+o.y,ex=150,ey=742,mx=-10-o.y*.1,my=(y+ey)/2+90;let d='';for(let k=0;k<=150;k++){const t=k/150,q=1-t,px=q*q*x+2*q*t*mx+t*t*ex,py=q*q*y+2*q*t*my+t*t*ey,s=Math.min(1,t*8,(1-t)*8),w=t*Math.PI*2*15;d+=(k?'L':'M')+(px+Math.cos(w)*15*s).toFixed(1)+' '+(py+Math.sin(w)*13*s).toFixed(1)}cord.setAttribute('d',d)};
 const pose=()=>{hs.setAttribute('transform',`translate(0 ${o.y}) rotate(${o.r} 400 440)`);wire()},UP={y:-150,r:-9};
 const put=k=>{a.textContent=C[k].caller;b.textContent=C[k].reply};
 if(calm){h.classList.add('go');name.remove();Object.assign(o,UP);pose();ring.style.display='none';i=0;pick.setAttribute('aria-label','Hear another call');pick.addEventListener('click',()=>{i=(i+1)%C.length;put(i)});return}
 h.classList.add('run');gsap.set([a,b],{scale:0});gsap.set(ring,{opacity:0});pose();
 const lift=()=>{ringing=false;tl?.kill();pick.setAttribute('aria-label','Take the next call');gsap.killTweensOf(ring);gsap.set(ring,{opacity:0});
  tl=gsap.timeline().to(o,{...UP,duration:.45,ease:'back.out(1.8)',onUpdate:pose}).to(a,{scale:1,duration:.35,ease:'back.out(2)'},.3).to('.ch-v',{y:-20,duration:.15,ease:'power2.out'},1.35).to('.ch-v',{y:0,duration:.3,ease:'bounce.out'}).to(b,{scale:1,duration:.35,ease:'back.out(2)'},1.45).add(()=>{if(++rounds<C.length)call()},4.6)};
 const call=()=>{tl?.kill();i=(i+1)%C.length;tl=gsap.timeline().to([a,b],{scale:0,duration:.18}).to(o,{y:0,r:0,duration:.3,ease:'power2.in',onUpdate:pose},'<').add(()=>{put(i);ringing=true;pick.setAttribute('aria-label','Pick up the phone')});
  for(let k=0;k<2;k++)tl.set(ring,{opacity:1}).to(o,{keyframes:[{r:-4,y:-10},{r:4,y:-16},{r:-4,y:-10},{r:4,y:-16},{r:-3,y:-8},{r:0,y:0}],duration:.62,ease:'none',onUpdate:pose}).set(ring,{opacity:0}).to({},{duration:.34});tl.add(lift);if(!seen||document.hidden)tl.pause()};
 pick.addEventListener('click',()=>{if(i<0)return;ringing?lift():call()});
 const wake=()=>{h.classList.toggle('hush',!seen);if(seen&&!document.hidden)tl?.resume();else tl?.pause()};new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;wake()}).observe(h);document.addEventListener('visibilitychange',wake);
 const go=()=>{const pill=$('.pill'),n=name.getBoundingClientRect(),p=pill.getBoundingClientRect();h.classList.add('go');const t=gsap.timeline();
  t.set(pill,{opacity:0},0).to(name,{x:p.left+p.width/2-n.left-n.width/2,y:p.top+p.height/2-n.top-n.height/2,scale:p.width/n.width*.86,rotation:-3,duration:.5,ease:'power3.inOut'},.12).to(pill,{opacity:1,duration:.12},.52).to(name,{opacity:0,duration:.12},.54).add(()=>name.remove(),.7);
  t.from($$('h1 span'),{y:90,opacity:0,duration:.5,stagger:.09,ease:'back.out(1.5)'},.46).from('.wb-tx .cta',{y:40,opacity:0,duration:.4,ease:'power3.out'},.95);
  t.from('.ch-road',{yPercent:100,duration:.45,ease:'power3.out'},.35).from('.ch-stage',{y:()=>innerHeight*.9,duration:.7,ease:'back.out(1)'},.45).add(call,1.35)};
 Promise.race([document.fonts.load('700 100px "Gemunu Libre"','calls'),new Promise(r=>setTimeout(r,800))]).catch(()=>{}).then(go)}
