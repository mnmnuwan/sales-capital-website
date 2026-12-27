// The zoom at the end of each scene. The camera flies into an opening in the drawing (a door, a sign, an arch, a number plate)
// and the next part of the page is already inside it, growing until it fills the screen.
const cl=x=>Math.min(1,Math.max(0,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},NS='http://www.w3.org/2000/svg';
export function makeZoom(s,wide){
 const svg=s.el.querySelector('.sv svg'),N=s.next,hold=N.parentNode,bars=[...s.el.querySelectorAll('.tt,.ct')];
 const bg=getComputedStyle(N.matches('.sec')?N:N.querySelector('.sec')).backgroundColor,fill=bg==='rgba(0, 0, 0, 0)'?'#fff':bg;
 let base=null,panel=null,last=null,spot=null,nh=0,lev=-1;
 const rest=()=>{if(base){svg.setAttribute('viewBox',base.join(' '));base=null}svg.style.transform=svg.style.willChange='';lev=-1;spot=null;panel?.remove();panel=null;s.el.classList.remove('zooming');bars.forEach(b=>b.style.opacity='')};
 const page=o=>Object.assign(N.style,{position:'',top:'',left:'',width:'',transform:'',transformOrigin:'',clipPath:'',opacity:'',pointerEvents:'',willChange:'',...o});
 const loose=()=>{hold.style.height=''};
 return{
  // the scene redrew itself, so its own framing is the new starting point
  redrawn(){base=null;spot=null;lev=-1;svg.style.transform='';panel=null;last=null},
  clear(){rest();page({});loose();last=null},
  draw(z,left,shift=0,still=false){
   if(z<=0){if(last!==0){rest();page({opacity:0,pointerEvents:'none'});loose();last=0}return}
   if(z>=.998){if(last!==1){rest();page({pointerEvents:'auto'});loose();last=1}return}
   if(!base){base=svg.getAttribute('viewBox').split(/[ ,]+/).map(Number);s.el.classList.add('zooming');nh=N.offsetHeight;if(!wide)svg.style.willChange='transform'}
   const T=document.getElementById(s.door);if(!T)return;
   const W=s.el.clientWidth,H=s.el.clientHeight,ox=0,oy=svg.parentNode.offsetTop,k=svg.clientWidth/base[2];
   // where the opening is, in the drawing's own units
   const [m,b]=still&&spot?spot:spot=[svg.getScreenCTM().inverse().multiply(T.getScreenCTM()),T.getBBox()],sx=Math.hypot(m.a,m.b),sy=Math.hypot(m.c,m.d),round=T.tagName==='circle';
   const ux=m.a*(b.x+b.width/2)+m.c*(b.y+b.height/2)+m.e,uy=m.b*(b.x+b.width/2)+m.d*(b.y+b.height/2)+m.f,dw=b.width*sx*k,dh=b.height*sy*k;
   const end=1.02*(round?Math.hypot(W,H)/dw:Math.max(W/dw,H/dh)),Z=Math.pow(end,sm(z)),g=(1-1/Z)/(1-1/end);
   const x0=ox+(ux-base[0])*k,y0=oy+(uy-base[1])*k,cx=x0+(W/2-x0)*g,cy=y0+(H/2-y0)*g,a=cl(z/.16);
   // computers redraw the picture every frame. Phones redraw it only each time it has grown by 1.7, and the graphics chip moves it in between
   const at=Q=>{const g=(1-1/Q)/(1-1/end);return[x0+(W/2-x0)*g,y0+(H/2-y0)*g]},n=wide?0:Math.floor(Math.log(Z)/Math.log(1.7)+1e-9),L=wide?Z:1.7**n,[lx,ly]=at(L);
   if(wide||n!==lev||!still){lev=n;svg.setAttribute('viewBox',`${ux-(lx-ox)/(k*L)} ${uy-(ly-oy)/(k*L)} ${base[2]/L} ${base[3]/L}`)}
   if(!wide){const r=Z/L;svg.style.transformOrigin='0 0';svg.style.transform=`translate(${(cx-ox-r*(lx-ox)).toFixed(2)}px,${(cy-oy-r*(ly-oy)).toFixed(2)}px) scale(${r.toFixed(5)})`}
   if(!panel?.isConnected){panel=document.createElementNS(NS,round?'circle':'rect');if(round)panel.setAttribute('r',b.width/2);else{panel.setAttribute('width',b.width);panel.setAttribute('height',b.height)}panel.setAttribute(round?'cx':'x',round?b.x+b.width/2:b.x);panel.setAttribute(round?'cy':'y',round?b.y+b.height/2:b.y);panel.setAttribute('fill',fill);svg.append(panel)}
   panel.setAttribute('transform',`matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`);panel.setAttribute('opacity',a);
   bars.forEach(e=>e.style.opacity=cl(1-z/.2));
   const q=Z/end,hw=dw*end/2,hh=dh*end/2;if(!wide&&!hold.style.height)hold.style.height=nh+'px';
   page({opacity:a,pointerEvents:'none',transformOrigin:'0 0',transform:`translate(${(cx-q*W/2).toFixed(2)}px,${(cy-q*H/2-(wide?left:shift)).toFixed(2)}px) scale(${q.toFixed(5)})`,
    clipPath:round?`circle(${hw.toFixed(1)}px at ${W/2}px ${H/2}px)`:`inset(${(H/2-hh).toFixed(1)}px ${(W/2-hw).toFixed(1)}px ${(nh-H/2-hh).toFixed(1)}px ${(W/2-hw).toFixed(1)}px)`,
    ...(wide?{}:{position:'fixed',top:0,left:0,width:'100%',willChange:'transform'})});last=z}}}
