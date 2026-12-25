// Work on the clothesline: drag it, and every piece swings from its pegs.
export function rail(gsap,calm){
 const r=document.querySelector('#rail'),B=[...r.querySelectorAll('button')],big=document.querySelector('#big');let last=r.scrollLeft,a=0,v=0,push=0,d=null,moved=0,py=scrollY,seen=false,glide=0;
 new IntersectionObserver(e=>seen=e[e.length-1].isIntersecting).observe(r);const rnd=B.map((_,i)=>[(i%3-1)*1.3,.8+(i*7%5)*.12]);
 if(!calm)gsap.ticker.add((t,ms)=>{if(!seen){py=scrollY;return}const k=Math.min(2,ms/16.7);if(glide&&!d){r.scrollLeft-=glide*k;glide*=Math.pow(.93,k);if(Math.abs(glide)<.4)glide=0}
  const x=r.scrollLeft,dx=x-last,dy=scrollY-py;last=x;py=scrollY;push=Math.max(-3,Math.min(3,dx*.045+dy*.018));v+=(push-a*.05)*k*.5;v*=Math.pow(.94,k);a=Math.max(-13,Math.min(13,a+v*k));B.forEach((b,i)=>{b.style.transform=`rotate(${(a*rnd[i][1]+rnd[i][0]).toFixed(2)}deg)`})});
 r.addEventListener('pointerdown',e=>{moved=0;glide=0;if(e.pointerType==='mouse'&&e.button===0)d={x:e.clientX,s:r.scrollLeft,l:e.clientX}});
 addEventListener('pointermove',e=>{if(!d)return;moved=Math.max(moved,Math.abs(e.clientX-d.x));if(moved>5)r.classList.add('drag');r.scrollLeft=d.s-(e.clientX-d.x);glide=e.clientX-d.l;d.l=e.clientX});
 const up=()=>{d=null;r.classList.remove('drag')};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 const go=n=>r.scrollBy({left:n*Math.min(innerWidth*.7,760),behavior:calm?'auto':'smooth'});document.querySelector('#w-l').addEventListener('click',()=>go(-1));document.querySelector('#w-r').addEventListener('click',()=>go(1));
 B.forEach(b=>b.addEventListener('click',e=>{if(moved>5){e.preventDefault();return}const i=big.querySelector('img');i.src=b.dataset.full;i.alt=b.dataset.cap;big.querySelector('p').textContent=b.dataset.cap;big.showModal()}));
}
