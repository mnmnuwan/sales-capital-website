// The header of the paid media page. A coin goes into each pot, then a second one into the pot that sells. After that, press a pot to feed it yourself
export function adshero(gsap,calm){
 const h=document.querySelector('.ph-hero'),$=s=>h.querySelector(s),$$=s=>[...h.querySelectorAll(s)],name=$('.wb-name'),X=[150,440,730],P=$$('.ph-grow'),M=$$('.ph-more'),B=$$('.ph-pot'),hand=$('.ph-hand'),held=$('.ph-held'),drop=$('.ph-drop'),say=$('.ph-say'),size=[0,0,0];let tl,seen=true,busy=false;
 const S=[0,.95,1.5];
 if(calm){h.classList.add('go');name.remove();size.fill(1);const show=()=>P.forEach((p,i)=>{gsap.set(p,{scale:S[size[i]],transformOrigin:'50% 100%',svgOrigin:'0 0'});gsap.set(M[i],{scale:size[i]>1?1:0,svgOrigin:'0 -115'})});size[1]=2;show();gsap.set(hand,{x:440,y:250});drop.style.display='none';held.style.display='none';hand.style.display='none';B.forEach((b,i)=>b.addEventListener('click',()=>{size.fill(1);size[i]=2;show()}));return}
 h.classList.add('run');gsap.set(P,{scale:0,svgOrigin:'0 0'});gsap.set(M,{scale:0,svgOrigin:'0 -115'});gsap.set(say,{scale:0});gsap.set(hand,{x:X[0],y:-440,opacity:0});gsap.set(drop,{x:X[0],y:0,opacity:0});
 // one coin into pot i. n = how big its plant gets
 const feed=(t,i,n,slow)=>{const top=size[i]?200:330;
  t.set(held,{opacity:1}).to(hand,{x:X[i],y:top,duration:slow?.5:.42,ease:'power2.inOut'}).set(held,{opacity:0}).set(drop,{x:X[i],y:top,opacity:1}).to(drop,{y:size[i]?370:650,duration:.26,ease:'power2.in'}).set(drop,{opacity:0});
  t.add(()=>{size[i]=n}).to(hand,{y:-440,duration:.4,ease:'power2.in'},'<').to(P[i],{scale:S[n],duration:.75,ease:'elastic.out(1,.6)'},'<').to(M[i],{scale:n>1?1:0,duration:.5,ease:'back.out(1.8)'},'<.12');return t};
 const start=()=>{busy=true;gsap.set(hand,{opacity:1});tl=gsap.timeline({onComplete:()=>{busy=false}});[0,1,2].forEach(i=>{feed(tl,i,1);tl.addLabel('n'+i,'-=.45')});tl.to(say,{scale:1,duration:.35,ease:'back.out(2)'},'+=.1').to('.ph-num',{y:-18,duration:.14,yoyo:true,repeat:1},'<').to({},{duration:.7});size[1]=1;feed(tl,1,2,true);size[1]=0};
 B.forEach((b,i)=>b.addEventListener('click',()=>{if(busy)return;busy=true;const o=[0,1,2].filter(k=>k!==i&&size[k]>1);tl=gsap.timeline({onComplete:()=>{busy=false}});tl.to(say,{scale:0,duration:.15});o.forEach(k=>{size[k]=1;tl.to(P[k],{scale:S[1],duration:.4,ease:'power2.inOut'},0).to(M[k],{scale:0,duration:.3},0)});feed(tl,i,2)}));
 const wake=()=>{h.classList.toggle('hush',!seen);if(seen&&!document.hidden)tl?.resume();else tl?.pause()};new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;wake()}).observe(h);document.addEventListener('visibilitychange',wake);
 const go=()=>{const pill=$('.pill'),n=name.getBoundingClientRect(),p=pill.getBoundingClientRect();h.classList.add('go');const t=gsap.timeline();
  t.set(pill,{opacity:0},0).to(name,{x:p.left+p.width/2-n.left-n.width/2,y:p.top+p.height/2-n.top-n.height/2,scale:p.width/n.width*.86,rotation:-3,duration:.5,ease:'power3.inOut'},.12).to(pill,{opacity:1,duration:.12},.52).to(name,{opacity:0,duration:.12},.54).add(()=>name.remove(),.7);
  t.from($$('h1 span'),{y:90,opacity:0,duration:.5,stagger:.09,ease:'back.out(1.5)'},.46).from('.wb-tx .cta',{y:40,opacity:0,duration:.4,ease:'power3.out'},.95);
  t.from('.ph-road',{yPercent:100,duration:.45,ease:'power3.out'},.35).from('.ph-stage',{y:()=>innerHeight*.9,duration:.7,ease:'back.out(1)'},.45).add(start,1.2)};
 Promise.race([document.fonts.load('700 100px "Gemunu Libre"','ads'),new Promise(r=>setTimeout(r,800))]).catch(()=>{}).then(go)}
