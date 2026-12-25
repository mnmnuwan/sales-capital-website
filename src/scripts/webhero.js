// The header of the web development page. The red arrow picks a tab, the window turns into that website, then the arrow uses it. Pick a tab yourself and it stays there
export function webhero(gsap,calm){
 const h=document.querySelector('.wb-hero'),$=s=>h.querySelector(s),$$=s=>[...h.querySelectorAll(s)],tabs=$$('.wb-tabs button'),sc=$$('.wb-sc'),say=$('#wb-say'),win=$('.wb-win'),cur=$('.wb-cur'),pk=$('.wb-pk'),name=$('.wb-name'),scr=$('.wb-scr');
 let at=0,t,tl,held=calm,seen=true,ready=calm;
 const turn=i=>{at=i;tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));sc.forEach((s,k)=>{s.classList.remove('hit');s.classList.toggle('on',k===i)})},use=()=>{sc[at].classList.add('hit');say.textContent=sc[at].dataset.q};
 if(calm){h.classList.add('go');name.remove();cur.remove();pk.classList.add('pk-on');use();tabs.forEach((b,i)=>b.addEventListener('click',()=>{turn(i);use()}));return}
 // where the tip of the arrow should be
 const tab=i=>{const a=win.getBoundingClientRect(),b=tabs[i].getBoundingClientRect();return {x:b.left-a.left+b.width*.55,y:b.top-a.top+b.height*.5}},spot=i=>{const s=sc[i];return {x:scr.offsetLeft+scr.clientLeft+scr.clientWidth*s.dataset.x/100,y:scr.offsetTop+scr.clientHeight*s.dataset.y/100}};
 const click=()=>{gsap.fromTo(cur,{scale:.78},{scale:1,duration:.28,ease:'back.out(3)'})};
 const play=(i,mine)=>{tl?.kill();clearTimeout(t);tl=gsap.timeline({onComplete:()=>{t=setTimeout(next,2400)}});
  if(mine)tl.add(()=>turn(i));else if(i!==at||sc[at].classList.contains('hit'))tl.to(cur,{...tab(i),duration:.6,ease:'power2.inOut'}).add(()=>{click();turn(i)});
  tl.add(()=>{},'+=.75').to(cur,{x:()=>spot(i).x,y:()=>spot(i).y,duration:.6,ease:'power2.inOut'}).add(()=>{click();use();gsap.fromTo(say,{scale:.4},{scale:1,duration:.4,ease:'back.out(2)'})},'+=.05')};
 const next=()=>{if(!held&&seen&&ready&&!document.hidden)play((at+1)%5)};
 tabs.forEach((b,i)=>b.addEventListener('click',()=>{held=true;ready=true;play(i,true)}));
 const wake=()=>{h.classList.toggle('hush',!seen);if(!seen||document.hidden){clearTimeout(t);tl?.pause()}else if(ready){if(tl&&tl.progress()<1)tl.resume();else{clearTimeout(t);t=setTimeout(next,1400)}}};
 new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;wake()}).observe(h);document.addEventListener('visibilitychange',wake);
 h.classList.add('run');
 const go=()=>{const pill=$('.pill'),n=name.getBoundingClientRect(),p=pill.getBoundingClientRect();h.classList.add('go');gsap.set(cur,{x:tab(0).x+40,y:scr.clientHeight});
  const a=gsap.timeline();
  a.set(pill,{opacity:0},0).to(name,{x:p.left+p.width/2-n.left-n.width/2,y:p.top+p.height/2-n.top-n.height/2,scale:p.width/n.width*.86,rotation:-3,duration:.5,ease:'power3.inOut'},.12).to(pill,{opacity:1,duration:.12},.52).to(name,{opacity:0,duration:.12},.54).add(()=>name.remove(),.7);
  a.from($$('h1 span'),{y:90,opacity:0,duration:.5,stagger:.09,ease:'back.out(1.5)'},.46).from('.wb-tx .cta',{y:40,opacity:0,duration:.4,ease:'power3.out'},.95);
  a.from('.wb-hill',{yPercent:110,duration:.5,ease:'power3.out'},.4).from(win,{y:innerHeight,rotation:-9,duration:.75,ease:'back.out(1.1)'},.5).from(tabs,{yPercent:110,duration:.35,stagger:.06,ease:'back.out(1.6)',clearProps:'transform'},1);
  a.from('.wb-her',{x:Math.min(innerWidth*.5,460),duration:.95,ease:'none',onStart:()=>$('.wb-her').classList.add('walk'),onComplete:()=>$('.wb-her').classList.remove('walk')},.6).from(say,{scale:0,duration:.35,ease:'back.out(2)'},1.6);
  a.from(pk,{y:-innerHeight,duration:.7,ease:'bounce.out'},1).add(()=>{pk.classList.add('pk-on');if(!held){ready=true;if(seen)play(0)}},1.75)};
 Promise.race([document.fonts.load('700 100px "Gemunu Libre"','web'),new Promise(r=>setTimeout(r,800))]).catch(()=>{}).then(go)}
