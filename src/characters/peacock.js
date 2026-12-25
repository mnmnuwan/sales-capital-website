// The Sales Capital peacock. Same drawing rules as the crew: rounded logo pieces, no outlines, light on the right, shade on the left.
// The tail is one rig: every feather has a folded place (the train) and an open place (the fan).
import {K} from './cast.js';
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>'#'+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t).toString(16).padStart(2,'0')).join('').toUpperCase();
const dk=f=>f===K.y?'#DD8A0E':mix(f,'#1A1038',.3),P=(d,f)=>`<path d="${d}" fill="${f}"/>`,T=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const U=(d,w,f)=>T(d,w,dk(f))+`<g transform="translate(${(w*.12).toFixed(1)} ${(-w*.03).toFixed(1)})">${T(d,(w*.76).toFixed(1),f)}</g>`;
const X=272,Y=405,LB='#3D52C4',LEAF='#2E9A52',CR='#FFF3CC';
// open = turn when fanned out, shut = turn when folded, d = how far it slides in when folded
const feather=(cls,i,open,shut,d,q)=>({cls,i,open,shut,d,q});
const tail=[...Array.from({length:9},(_,i)=>feather('pk-f',i,-78+i*19,-99+(i%3-1)*5,(i%4)*16,U(`M${X} ${Y-60}V${Y-156}`,58,i%2?K.g:LEAF)+T(`M${X+3} ${Y-90}V${Y-162}`,3,mix(K.g,'#FFFFFF',.35)))),
 ...Array.from({length:11},(_,i)=>{const c=[K.y,K.r,K.b,K.p,K.g][i%5],r=240;return feather('pk-f',i,-88+i*17.4,-98+[0,-6,6,-3,4,-7,7,-2,3,-4,0][i],i*20,T(`M${X} ${Y-120}V${Y-215}`,8,K.g)+U(`M${X} ${Y-r+22}V${Y-r-18}`,66,c)+O(X+4,Y-r-12,21,c===K.y?'#fff':CR)+O(X+4,Y-r-10,14,c===K.b?K.g:K.b)+O(X+6,Y-r-7,6,c===K.y?K.r:K.y))})];
const draw=()=>tail.map(f=>`<g class="${f.cls}" style="--o:${f.open}deg;--c:${f.shut}deg;--d:${f.d}px;--i:${f.i}">${f.q}</g>`).join('');
const leg=(n,x,a,c)=>`<g class="p-l p-${n}" style="transform-origin:${x}px 470px;transform:rotate(${a}deg)">${T(`M${x} 466V546`,11,c)}${T(`M${x-13} 552H${x+30}M${x} 546L${x+24} 541`,8,c)}</g>`;
const crest=[K.y,K.r,'#6F84F0',K.p,LEAF].map((c,i)=>`<g transform="rotate(${-50+i*20} 376 162)">${T('M376 160V118',3.5,K.b)}${U('M376 112V101',14.5,c)}</g>`).join('');
const head=`<g class="p-h" style="transform-origin:380px 236px"><g class="p-c" style="transform-origin:376px 162px">${crest}</g>
${P('M404 179Q434 180 447 201Q426 205 404 203Z',K.y)}${P('M402 201Q422 208 440 201Q428 216 401 212Z',dk(K.y))}
${P('M349 190Q349 156 380 155Q412 157 412 190Q411 224 380 224Q350 222 349 190Z',K.b)}${P('M349 190Q349 160 372 155Q360 188 371 223Q350 218 349 190Z',dk(K.b))}
${T('M362 192Q372 190 382 189',5,'#fff')}${P('M378 189Q378 168 394 168Q410 170 410 190Q409 210 394 210Q378 209 378 189Z','#fff')}${P('M378 189Q378 171 388 169Q383 188 389 209Q378 206 378 189Z','#D3D0E2')}
<g class="p-e">${O(397,189,8.6,K.k)}${O(400,185.6,2.9,'#fff')}</g></g>`;
const body=`${P('M226 408C250 372 300 372 330 340C356 306 344 250 351 192H411C404 250 432 300 430 360C428 440 380 486 318 486C262 486 232 450 226 408Z',K.b)}
${P('M226 408C250 372 300 372 330 340C356 306 344 250 351 192H371C364 260 376 312 348 350C318 382 282 396 284 440C286 462 296 478 312 486C262 486 232 450 226 408Z',dk(K.b))}
${P('M409 240C412 280 431 310 430 360C428 424 398 466 350 481C394 436 402 380 395 330C391 296 399 262 409 240Z',LB)}
${[[384,268],[393,296],[376,318],[402,328],[384,350],[408,362]].map(([x,y])=>T(`M${x-7} ${y}q7 8 14 0`,3.5,'#7F90F0')).join('')}`;
const wing=`<g class="p-w" style="transform-origin:356px 398px">${U('M346 402Q300 400 250 436',52,LB)}${U('M342 420Q306 428 270 454',28,K.y)}${T('M336 394Q304 394 272 412',3.5,'#8C9BF2')}</g>`;
const hello=`<g class="p-v" style="transform-origin:404px 380px">${U('M430 336Q466 310 480 262',26,K.y)}${U('M430 340Q478 326 506 290',26,LB)}${U('M426 344Q444 306 446 254',26,LB)}${U('M400 384Q430 366 440 334',42,LB)}</g>`;
// pose: '' folded, 'open' fanned, 'hello' waving. live = tail can open and close on the page
export const peacock=(pose='',live=false)=>`<g class="p-all">${leg(2,350,5,'#B86F0A')}${leg(1,312,-5,'#DD8A0E')}<g class="p-b"><g class="p-t">${draw()}</g>${pose==='hello'?hello:''}${body}${wing}${head}</g></g>`;
const BOX={open:'-52 70 650 490','':'-52 90 530 470',hello:'-52 90 590 470',live:'-52 70 650 490'};
// placed inside another drawing: feet at 0,0, h units tall. Add the class pk-on to anything around it to open the tail
export const mascot=h=>`<g transform="scale(${h/461}) translate(-331 -556)">${peacock()}</g>`;
export const bird=(pose='',{live,cls='',label}={})=>`<svg class="pea ${cls}${pose==='open'?' pk-on':''}" xmlns="http://www.w3.org/2000/svg" viewBox="${live?BOX.live:BOX[pose]}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${peacock(pose,live)}</svg>`;
export const badge=(bg)=>`<svg class="pea" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><defs><clipPath id="bd${bg.slice(1)}"><circle cx="100" cy="100" r="100"/></clipPath></defs><g clip-path="url(#bd${bg.slice(1)})"><rect width="200" height="200" fill="${bg}"/><g transform="translate(-258 -58) scale(.93)">${body}${head}</g></g></svg>`;
// for saved files: joints written the way Illustrator, Figma and PowerPoint understand
export const plain=(pose='')=>bird(pose).replace(/ style="--o:([-\d.]+)deg;--c:([-\d.]+)deg;--d:([\d.]+)px;--i:\d+"/g,(m,o,c,d)=>pose==='open'?` transform="rotate(${o} ${X} ${Y})"`:` transform="rotate(${c} ${X} ${Y}) translate(0 ${d})"`).replace(/style="transform-origin:([\d.]+)px ([\d.]+)px;transform:rotate\(([-\d.]+)deg\)"/g,'transform="rotate($3 $1 $2)"').replace(/ style="[^"]*"/g,'').replace(' aria-hidden="true"','');
