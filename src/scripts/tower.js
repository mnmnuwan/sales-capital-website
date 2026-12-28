// The full stack: pull any piece out and it goes back on top. The matching character speaks up.
export function tower(gsap,calm,head){
 const t=document.querySelector('#tower'),pk=document.querySelector('#pk'),P=[...t.querySelectorAll('.pc')],C=[],pb=document.querySelector('#pk-b'),say=document.querySelector('#t-say');
 document.querySelectorAll('#crew>div').forEach(c=>C[+c.dataset.i]=c);const N=P.length,ro=[-1.4,1.2,-1,1.5,-1.2,1],dx=[-7,9,-4,8,-6,5];let order=P.map((_,i)=>N-1-i),tl,tk;// bottom to top
 P.forEach((p,i)=>{p.style.setProperty('--ro',ro[i]+'deg');p.style.setProperty('--dx',dx[i]+'px')});const put=()=>order.forEach((i,n)=>P[i].style.setProperty('--n',n));put();
 const bh=()=>P[0].offsetHeight/.96;
 const talk=i=>{pb.classList.remove('hint');pk.classList.remove('talk');C.forEach((c,j)=>c.classList.toggle('talk',i===j));clearTimeout(tk);say.textContent=P[i].dataset.say;const who=C[i];who.classList.add('talk');tk=setTimeout(()=>who.classList.remove('talk'),2800);if(!calm)gsap.fromTo(C[i].children[1],{y:0},{y:-26,duration:.2,yoyo:true,repeat:3,ease:'power2.out',overwrite:true})};
 const show=v=>pk.classList.toggle('pk-on',v);
 if(calm)show(true);else{const h=innerHeight;tl=gsap.timeline({onComplete:()=>show(true)});
  // the opening: the words, buttons and characters come in together, once; the services are set down one by one, then the peacock
  tl.from(['.hero .tx','#crew'],{y:28,opacity:0,duration:.7,ease:'power2.out',clearProps:'transform,opacity'},0);
  order.forEach((i,n)=>tl.from(P[i],{y:-h,duration:.85,ease:'power3.out'},.4+n*.3));tl.from(pk,{y:-h,duration:.9,ease:'power3.out'},.4+N*.3)}
 const pull=i=>{if(tl)tl.progress(1);t.classList.add('used');talk(i);const n=order.indexOf(i);if(calm){order.splice(n,1);order.push(i);put();return}
  const b=bh(),p=P[i],up=order.slice(n+1);show(false);p.style.zIndex=2;head.sag();
  tl=gsap.timeline({onComplete:()=>{p.style.zIndex='';show(true)}});
  tl.to(p,{x:innerWidth<900?'24%':'30%',rotation:12,duration:.26,ease:'power2.in'}).to(p,{y:-b*.4,duration:.2});
  tl.to([...up.map(j=>P[j]),pk],{y:b,duration:.45,ease:'bounce.out',stagger:.03},.24);
  tl.add(()=>{order.splice(n,1);order.push(i);put();gsap.set(up.map(j=>P[j]),{y:0});gsap.set(p,{y:(N-1-n)*b-b*.4})},.8);
  tl.to(pk,{y:-b*.9,duration:.26,ease:'power2.out'},.82).to(p,{y:-b*.35,duration:.3,ease:'power2.out'},.82).to(p,{x:0,rotation:0,duration:.24},1).to(p,{y:0,duration:.3,ease:'bounce.out'},1.14).to(pk,{y:0,duration:.42,ease:'bounce.out'},1.18).add(head.rise,1.36)};
 P.forEach((p,i)=>p.addEventListener('click',()=>pull(i)));C.forEach((c,i)=>c.addEventListener('click',()=>pull(i)));
}
