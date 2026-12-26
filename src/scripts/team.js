// Our team: a box turns over when the mouse is on it, or when it is tapped or chosen with the keyboard. One at a time. A video is fetched only then
export function team(){
 const all=[...document.querySelectorAll('.tm')];
 const turn=(m,on)=>{if(on)all.forEach(o=>o!==m&&turn(o,false));if(m.classList.contains('on')===on)return;m.classList.toggle('on',on);m.querySelector('button').setAttribute('aria-expanded',on);const v=m.querySelector('video');if(!v)return;if(on){if(!v.src)v.src=v.dataset.src;v.currentTime=0;v.play().catch(()=>{})}else v.pause()};
 all.forEach(m=>{let mouse=false;m.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){mouse=true;turn(m,true)}});m.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){mouse=false;turn(m,false)}});
  const b=m.querySelector('button');b.addEventListener('click',()=>{if(!mouse)turn(m,!m.classList.contains('on'))});b.addEventListener('blur',()=>{if(!mouse)turn(m,false)});b.addEventListener('keydown',e=>{if(e.key==='Escape')turn(m,false)})});
 new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)all.forEach(m=>turn(m,false))})).observe(document.querySelector('.tm-l'))}
