// THE YELLOW LINE. Each section draws its own part. Where one part leaves, the next one starts, so it reads as one line down the whole page.
const NS='http://www.w3.org/2000/svg',cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const round=(p,r)=>{let d=`M${p[0]}`;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],c=p[i+1];if(!c){d+=`L${b}`;break}const l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]),q=Math.min(r,l1/2,l2/2);if(q<1){d+=`L${b}`;continue}const u=[b[0]+(a[0]-b[0])/l1*q,b[1]+(a[1]-b[1])/l1*q],v=[b[0]+(c[0]-b[0])/l2*q,b[1]+(c[1]-b[1])/l2*q];d+=`L${u}Q${b} ${v}`}return d};
export function line(calm){
 const secs=[...document.querySelectorAll('[data-line]')].map(el=>{const s=document.createElementNS(NS,'svg');s.setAttribute('class','ln');s.setAttribute('aria-hidden','true');const f=document.createElementNS(NS,'path'),p=document.createElementNS(NS,'path');f.setAttribute('class','fl');s.append(f,p);el.prepend(s);return{el,k:el.dataset.line,p,f,w:el.querySelector('.walker'),cur:0,sh:-1}});
 const tw=document.querySelector('#tower'),ol=[...document.querySelectorAll('#steps li')],wrap=document.querySelector('.climbw'),root=document.documentElement;let W,H,G,R,pad,hd,lw,small;
 const shape={
  story:(w,h)=>{const r=tw.getBoundingClientRect(),x=r.left+r.width/2,y=small?178:Math.min(H*.3,262);return[[x,0],[x,y],[G,y],[G,h]]},
  intro:(w,h)=>[[G,0],[G,h]],
  pan:(w,h,el)=>{const y=h-(small?24:40),a=el.dataset.n%2?R:G,b=el.dataset.n%2?G:R;return[[a,0],[a,y],[b,y],[b,h]]},
  shelf:(w,h,el)=>{const top=el.getBoundingClientRect().top,rows=[...new Set([...el.querySelectorAll('#shelf li')].map(l=>Math.round(l.getBoundingClientRect().bottom-top-lw/2)))],from=document.querySelectorAll('.pan').length%2?R:G,o=[[from,0]];let s=from;rows.forEach(y=>{const t=s===R?G:R;o.push([s,y],[t,y]);s=t});if(s===R)o.push([R,h-38],[G,h-38]);o.push([G,h]);return o},
  stairs:(w,h)=>{if(calm&&small)return[[G,0],[G,h-22],[R,h-22],[R,h]];const L=small?0:pad-G,x0=G,x3=R,ys=small?[.665,.585,.505,.425]:[.7,.545,.39,.27],xs=small?[.3,.53,.76]:[.27,.5,.775],X=[x0,...xs.map(x=>w*x),x3],Y=ys.map(y=>h*y),o=[[G,0]];Y.forEach((y,i)=>{o.push([X[i],y],[X[i+1],y])});o.push([R,h]);
   ol.forEach((l,i)=>{l.style.left=(X[i]+(i?26:L))+'px';l.style.top=(Y[i]+lw/2+22)+'px';l.style.width=(X[i+1]-X[i]-(i?40:L+14))+'px'});return o},
  right:(w,h)=>[[R,0],[R,h]],
  wire:(w,h,el)=>{const y=el.querySelector('.rail').offsetTop+14;return[[R,0],[R,y],[G,y],[G,h-(small?44:64)],[w/2,h-(small?44:64)],[w/2,h]]}};
 function build(){W=root.clientWidth;H=innerHeight;small=W<900;const cs=getComputedStyle(root);lw=parseFloat(cs.getPropertyValue('--lw'));hd=parseFloat(cs.getPropertyValue('--hd'));pad=Math.max(0,(W-1440)/2)+parseFloat(cs.getPropertyValue('--pad'));G=small?pad/2:pad/2;R=W-G;
  document.querySelectorAll('.pan').forEach(e=>e.style.setProperty('--st',Math.min(hd,H-e.offsetHeight)+'px'));
  secs.forEach(s=>{s.h=s.el.offsetHeight;const pts=s.pts=shape[s.k](W,s.h,s.el);s.p.setAttribute('d',round(pts,small?22:54));s.len=s.p.getTotalLength();s.p.style.strokeDasharray=s.len+' '+(s.len+40);s.sh=-1;
   // sideways parts are drawn faster than downward ones, so the tip stays in view
   let t=0,l=0;s.map=[[0,0]];let raw=0;for(let i=1;i<pts.length;i++){const dx=Math.abs(pts[i][0]-pts[i-1][0]),dy=Math.abs(pts[i][1]-pts[i-1][1]);raw+=dx+dy;t+=dy+dx*(s.k==='stairs'?1:.3);s.map.push([t,raw])}s.map.forEach(m=>{m[0]/=t;m[1]=m[1]/raw*s.len});s.raw=raw;
   const c=(x,y,o)=>`M${x-lw*4.5} ${y-o}Q${x-lw/2} ${y} ${x-lw/2} ${y+o*lw*5}H${x+lw/2}Q${x+lw/2} ${y} ${x+lw*4.5} ${y-o}Z`;if(s.k==='story')s.f.setAttribute('d',c(pts[0][0],0,1));if(s.k==='wire')s.f.setAttribute('d',c(W/2,s.h,-1))});
  stops=stairStops()}
 let stops;const stairStops=()=>{const s=secs.find(s=>s.k==='stairs'),a=s.map;if(a.length<9)return{from:0,to:s.len,on:[]};return{from:a[1][1],to:a[8][1],on:[2,4,6,8].map(i=>(a[i-1][1]+(a[i][1]-a[i-1][1])*.35))}};
 const at=(s,p)=>{const m=s.map;p=cl(p);for(let i=1;i<m.length;i++)if(p<=m[i][0]){const k=(p-m[i-1][0])/((m[i][0]-m[i-1][0])||1);return m[i-1][1]+k*(m[i][1]-m[i-1][1])}return s.len};
 build();document.fonts.ready.then(build);addEventListener('load',build);let q;new ResizeObserver(()=>{clearTimeout(q);q=setTimeout(build,120)}).observe(document.body);
 return(t,ms=16)=>{const e=calm?1:1-Math.exp(-ms/110);
  for(const s of secs){const r=s.el.getBoundingClientRect();let go;
   if(s.k==='stairs'){const b=wrap.getBoundingClientRect();if(b.top>H||b.bottom<-50)continue;const run=b.height-s.h,p=(hd-b.top)/(run||1);go=calm?s.len:p<=0?stops.from*cl((H*.95-b.top)/(H*.95-hd)):p<1?stops.from+(stops.to-stops.from)*cl(p/.9):s.len}
   else{if(r.top>H+80||r.bottom<-80)continue;go=calm?s.len:at(s,s.k==='pan'?(H-r.top)/Math.min(s.h,H-hd):(H*.78-r.top)/Math.max(s.h*.6,s.h-H*.24))}
   s.cur+=(go-s.cur)*e;if(Math.abs(go-s.cur)<.4)s.cur=go;if(s.cur===s.sh)continue;const mv=Math.abs(s.cur-s.sh)>.6;s.sh=s.cur;s.p.style.strokeDashoffset=s.len-s.cur;
   if(s.k==='stairs'&&!calm){const n=stops.on.filter(o=>s.cur>=o).length;ol.forEach((l,i)=>l.classList.toggle('on',small?i===n-1:i<n));s.el.classList.toggle('top4',n>3)}
   if(s.w)walk(s,mv)}
  secs.forEach(s=>{if(s.w&&s.sh===s.cur&&s.last&&performance.now()-s.last>140)s.w.classList.remove('step')})};
 // the peacock walks at the tip of the line
 function walk(s,mv){let a,b,half=small?62:104;if(s.k==='story'){a=s.map[1][1];b=s.map[2][1]}else{a=stops.from;b=stops.to}
  const l=cl(s.cur,a,b),pt=s.p.getPointAtLength(l);let x=pt.x,y=pt.y;
  if(s.k==='story'){x=Math.max(x,G+half);s.w.style.setProperty('--f',-1);s.w.classList.toggle('pk-on',s.cur>=b-2)}else{x=cl(x,G+half*.8,R-half*.9);const n=stops.on.length;s.w.classList.toggle('pk-on',s.cur>=stops.to-4)}
  s.w.style.transform=`translate(${x}px,${y-lw/2+2}px)`;if(mv&&l>a&&l<b){s.last=performance.now();s.w.classList.add('step')}}
}
