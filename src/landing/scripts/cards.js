// On phones the long lists become rows of cards. This adds the "1 of 10" line and the arrow buttons under each row.
export function cards(){document.querySelectorAll('[data-cards]').forEach(row=>{
 const n=row.children.length,bar=document.createElement('div');bar.className='cbar';
 bar.innerHTML=`<span></span><button type="button" aria-label="Previous card"><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg></button><button type="button" aria-label="Next card"><svg viewBox="0 0 24 24"><path d="m9 4 8 8-8 8"/></svg></button>`;row.after(bar);
 const [t,b,f]=bar.children;let at=-1;
 const step=()=>row.children[1].offsetLeft-row.children[0].offsetLeft;
 const show=()=>{const end=row.scrollLeft+row.clientWidth>=row.scrollWidth-4,i=end&&row.scrollLeft>4?n-1:Math.min(n-1,Math.round(row.scrollLeft/(step()||1)));if(i===at)return;at=i;t.textContent=`${i+1} of ${n}`;b.disabled=!i;f.disabled=i===n-1};
 const move=d=>row.scrollTo({left:Math.max(0,at+d)*step(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 b.onclick=()=>move(-1);f.onclick=()=>move(1);row.addEventListener('scroll',show,{passive:true});new ResizeObserver(()=>{at=-1;show()}).observe(row)})}
