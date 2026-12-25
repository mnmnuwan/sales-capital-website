// The header of the content page. One big thing lands on the stage at a time, and more people stop to watch. Pick one yourself and it stays there
const WHO=['eye','social','social','guide','numbers'];
export function contenthero(gsap,calm){
 const h=document.querySelector('.ct-hero'),$=s=>h.querySelector(s),$$=s=>[...h.querySelectorAll(s)],btn=$$('.ct-btns button'),th=$$('.ct-t'),nm=$('.ct-name'),say=$('.ct-say'),name=$('.wb-name'),man=k=>$(`.ct-p[data-k="${k}"]`),left=k=>k==='eye'||k==='guide';
 let at=0,t,held=calm,seen=true,ready=calm;const here=new Set(calm?['eye','social','guide','numbers']:[]);
 const show=i=>{at=i;btn.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));th.forEach((f,k)=>f.classList.toggle('on',k===i));nm.textContent=btn[i].dataset.n;say.textContent=btn[i].dataset.q;say.dataset.k=WHO[i];say.classList.toggle('r',!left(WHO[i]))};
 if(calm){h.classList.add('go');name.remove();show(0);btn.forEach((b,i)=>b.addEventListener('click',()=>show(i)));return}
 // walk in from the side, stop, and jump a little
 const come=(k,d=1.5)=>{if(here.has(k))return 0;here.add(k);const m=man(k);gsap.set(m,{visibility:'visible'});gsap.timeline().fromTo(m,{x:left(k)?-420:420},{x:0,duration:d,ease:'none',onStart:()=>m.classList.add('walk'),onComplete:()=>m.classList.remove('walk')}).to(m,{y:-22,duration:.16,ease:'power2.out'}).to(m,{y:0,duration:.3,ease:'bounce.out'});return d};
 const talk=()=>gsap.fromTo(say,{scale:0,opacity:1},{scale:1,duration:.4,ease:'back.out(2)',overwrite:true});
 // the old one goes up, the new one drops in, and everyone watching jumps a little
 const drop=i=>{gsap.killTweensOf(th);gsap.set(th,{y:0,scaleY:1,transformOrigin:'50% 100%'});gsap.timeline().from(th[i],{y:-900,duration:.5,ease:'power2.in'}).to(th[i],{scaleY:.92,duration:.09}).to(th[i],{scaleY:1,duration:.5,ease:'elastic.out(1,.45)'}).add(()=>here.forEach(k=>{const m=man(k);if(!m.classList.contains('walk'))gsap.timeline().to(m,{y:-18,duration:.14,ease:'power2.out'}).to(m,{y:0,duration:.3,ease:'bounce.out'})}),.52)};
 const play=(i,first)=>{clearTimeout(t);const wait=come(WHO[i],1);gsap.killTweensOf([say,...th]);gsap.set(say,{scale:0});const land=()=>{show(i);drop(i)};if(first||at===i)land();else{const o=th[at];at=i;gsap.to(o,{y:-900,duration:.32,ease:'power2.in',onComplete:()=>at===i&&land()})}gsap.delayedCall(Math.max(wait,1)+.15,()=>at===i&&talk());if(!held){if(i===1)come('guide');if(i===2)come('numbers');t=setTimeout(next,3900)}};
 const next=()=>{if(!held&&seen&&ready&&!document.hidden)play((at+1)%5)};
 btn.forEach((b,i)=>b.addEventListener('click',()=>{held=true;if(!ready){at=i;return}play(i);come('guide');come('numbers')}));
 const wake=()=>{h.classList.toggle('hush',!seen);clearTimeout(t);if(seen&&!document.hidden&&ready&&!held)t=setTimeout(next,1600)};
 new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;wake()}).observe(h);document.addEventListener('visibilitychange',wake);
 h.classList.add('run');gsap.set($$('.ct-p'),{visibility:'hidden'});gsap.set(say,{scale:0});h.classList.add('empty');
 const go=()=>{const pill=$('.pill'),n=name.getBoundingClientRect(),p=pill.getBoundingClientRect();h.classList.add('go');const a=gsap.timeline();
  a.set(pill,{opacity:0},0).to(name,{x:p.left+p.width/2-n.left-n.width/2,y:p.top+p.height/2-n.top-n.height/2,scale:p.width/n.width*.86,rotation:-3,duration:.5,ease:'power3.inOut'},.12).to(pill,{opacity:1,duration:.12},.52).to(name,{opacity:0,duration:.12},.54).add(()=>name.remove(),.7);
  a.from($$('h1 span'),{y:90,opacity:0,duration:.5,stagger:.09,ease:'back.out(1.5)'},.46).from('.wb-tx .cta',{y:40,opacity:0,duration:.4,ease:'power3.out'},.95);
  a.from('.ct-road',{yPercent:100,duration:.45,ease:'power3.out'},.35).from('.ct-stage',{y:()=>innerHeight*.9,duration:.7,ease:'back.out(1)'},.45).add(()=>{come('eye');come('social')},.7);
  a.from(btn,{opacity:0,duration:.3},1.5).add(()=>{h.classList.remove('empty');ready=true;play(at,true)},1.6)};
 Promise.race([document.fonts.load('700 100px "Gemunu Libre"','content'),new Promise(r=>setTimeout(r,800))]).catch(()=>{}).then(go)}
