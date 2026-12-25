// The opening of the social media page, then the week plays on the phone, one day at a time. Pick a day and it stays there
export function week(gsap,calm){
 const h=document.querySelector('.wk-hero'),$=s=>h.querySelector(s),$$=s=>[...h.querySelectorAll(s)],days=$$('.wk-days button'),posts=$$('.wk-post'),say=$('#wk-say'),body=$('.wk-body'),pk=$('.wk-pk'),name=$('.wk-name');
 let at=0,t,held=calm,seen=true,ready=calm;
 const hearts=()=>{for(let i=0;i<4;i++){const s=$('.wk-heart').cloneNode(true);s.setAttribute('class','wk-fly');s.style.fill=['#C9301F','#8E278F','#F9BC15','#2A3990'][i];body.append(s);gsap.fromTo(s,{x:0,y:0,scale:.4},{x:30+i*24-(i%2)*30,y:-150-i*48,rotation:i%2?22:-18,scale:1.1,duration:1.3+i*.15,delay:i*.09,ease:'power1.out',onComplete:()=>s.remove()});gsap.to(s,{opacity:0,duration:.4,delay:1+i*.15})}};
 const show=i=>{if(i===at)return;const a=posts[at],b=posts[i],dir=i>at||i===0&&at===6?1:-1;at=i;days.forEach((d,k)=>d.setAttribute('aria-pressed',k===i));say.textContent=b.dataset.q;
  posts.forEach(p=>{if(p!==a&&p!==b){p.classList.remove('on');gsap.set(p,{clearProps:'transform'})}});b.classList.add('on');
  if(calm){a.classList.remove('on');return}
  gsap.killTweensOf([a,b,say]);gsap.fromTo(b,{xPercent:100*dir},{xPercent:0,duration:.42,ease:'power3.out'});gsap.fromTo(a,{xPercent:0},{xPercent:-100*dir,duration:.42,ease:'power3.out',onComplete:()=>{if(posts[at]!==a)a.classList.remove('on')}});
  gsap.fromTo(b.firstElementChild,{y:70},{y:0,duration:.6,delay:.12,ease:'back.out(1.8)',overwrite:true});gsap.fromTo(say,{scale:.5,opacity:0},{scale:1,opacity:1,duration:.35,delay:.2,ease:'back.out(2)'});
  gsap.fromTo(days[i],{y:0},{y:-14,duration:.16,yoyo:true,repeat:1,ease:'power2.out',overwrite:true});hearts()};
 const loop=()=>{clearTimeout(t);if(!held&&seen&&ready)t=setTimeout(()=>{show((at+1)%7);loop()},3000)};
 days.forEach((d,i)=>d.addEventListener('click',()=>{held=true;clearTimeout(t);show(i)}));
 new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;h.classList.toggle('hush',!seen);loop()}).observe(h);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(t);else loop()});
 if(calm){h.classList.add('go');name.remove();pk.classList.add('pk-on');return}
 h.classList.add('run');
 // the big name the last page ended on shrinks into the label, and the scene builds itself
 const go=()=>{const pill=$('.pill'),n=name.getBoundingClientRect(),p=pill.getBoundingClientRect();h.classList.add('go');
  const tl=gsap.timeline({onComplete:()=>{ready=true;loop()}});
  tl.set(pill,{opacity:0},0).to(name,{x:p.left+p.width/2-n.left-n.width/2,y:p.top+p.height/2-n.top-n.height/2,scale:p.width/n.width*.86,rotation:-3,duration:.5,ease:'power3.inOut'},.12).to(pill,{opacity:1,duration:.12},.52).to(name,{opacity:0,duration:.12},.54).add(()=>name.remove(),.7);
  tl.from($$('h1 span'),{y:90,opacity:0,duration:.5,stagger:.09,ease:'back.out(1.5)'},.46);
  tl.from('.wk-hill',{yPercent:110,duration:.5,ease:'power3.out'},.4).from(body,{y:innerHeight,rotation:16,duration:.75,ease:'back.out(1.1)'},.5).from('.wk-her',{x:Math.min(innerWidth*.5,460),duration:.95,ease:'none',onStart:()=>$('.wk-her').classList.add('walk'),onComplete:()=>$('.wk-her').classList.remove('walk')},.6);
  tl.from(days,{y:60,scale:0,duration:.45,stagger:.06,ease:'back.out(2)'},.8).from('.wk-tx .cta',{y:40,opacity:0,duration:.4,ease:'power3.out'},1.05);
  tl.from(pk,{y:-innerHeight,duration:.7,ease:'bounce.out'},1.1).add(()=>pk.classList.add('pk-on'),1.75).fromTo(say,{scale:0},{scale:1,duration:.35,ease:'back.out(2)'},1.7)};
 Promise.race([document.fonts.load('700 100px "Gemunu Libre"','day'),new Promise(r=>setTimeout(r,800))]).catch(()=>{}).then(go)}
