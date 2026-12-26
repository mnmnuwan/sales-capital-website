// Gets every video on the Our work pages ready by itself, whenever the site is built or the editing screen is open.
// Too heavy? It is made small, and the original is kept in "original-videos". Then a still picture is taken, and for animations the pages of the flipbook.
// The content development page shows only a few seconds of each video, so it gets short, silent cuts of its own (SECONDS long).
import fs from 'node:fs';import path from 'node:path';import {execFile,spawnSync} from 'node:child_process';import {promisify} from 'node:util';import sharp from 'sharp';import F from '@ffmpeg-installer/ffmpeg';
const run=promisify(execFile),root=import.meta.dirname,OUT='/src/assets/ready/',LIST=root+OUT+'list.json';export const PAGES=16;const SECONDS=4;
const samples=()=>{const c=JSON.parse(fs.readFileSync(root+'/content/content-development.json','utf8'));const h=JSON.parse(fs.readFileSync(root+'/content/team.json','utf8'));const ads=JSON.parse(fs.readFileSync(root+'/content/paid-media.json','utf8'));return [...h.people.list,...c.videos.kinds.flatMap(k=>k.videos),...c.film.scenes.map(s=>({...s,big:true})),...c.graphics.moving.videos,...ads.tiktok.videos,{...ads.google.tube,big:true},{...JSON.parse(fs.readFileSync(root+'/content/call-centre-crm.json','utf8')).floor,big:true}].filter(v=>v.video)};
const wanted=()=>{const r=n=>JSON.parse(fs.readFileSync(root+`/content/${n}.json`,'utf8'));return [...r('work-video').channels.flatMap(c=>c.videos||[]).map(v=>[v,false]),...r('work-animation').animations.map(v=>[v,true])].filter(([v])=>v.video)};
const look=f=>{const o=spawnSync(F.path,['-hide_banner','-i',f]).stderr.toString(),d=o.match(/Duration: (\d+):(\d+):([\d.]+)/),z=o.match(/Video:.*?(\d{3,4})x(\d{3,4})/);if(!d||!z)throw new Error('This file is not a video that can be read: '+path.basename(f));let [w,h]=[+z[1],+z[2]];if(/rotat(e|ion).*?-?(90|270)/.test(o))[w,h]=[h,w];return {s:d[1]*3600+d[2]*60+ +d[3],w,h,ok:/Video: h264/.test(o)&&/yuv420p[,( ]/.test(o)}};
const frame=(f,t,w)=>run(F.path,['-v','error','-ss',t.toFixed(2),'-i',f,'-frames:v','1','-vf',`scale=${w}:-2`,'-f','image2pipe','-c:v','png','-'],{encoding:'buffer',maxBuffer:5e7}).then(r=>r.stdout);
let busy=Promise.resolve();
export const ready=()=>busy=busy.then(async()=>{
 fs.mkdirSync(root+OUT,{recursive:true});const had=fs.existsSync(LIST)?JSON.parse(fs.readFileSync(LIST,'utf8')):{},L={},Q=wanted();
 const one=async([v,flip])=>{const p=v.video,f=root+p;if(!fs.existsSync(f))return;const old=had[p],still=typeof v.still==='number'?v.still:null;let size=fs.statSync(f).size;
  if(old&&old.size===size&&old.still===still&&(old.flip||!flip)&&fs.existsSync(root+old.poster)){L[p]=old;return}
  const n=path.basename(p).replace(/\.\w+$/,'');let m;try{m=look(f)}catch(e){console.log('  '+e.message);return}
  if(!m.ok||Math.min(m.w,m.h)>800||size*8/m.s>2.6e6){console.log(`  Making ${n} smaller (${(size/1e6).toFixed(0)} MB)...`);const t=root+OUT+n+'.part.mp4',keep=root+'/original-videos/';
   await run(F.path,['-v','error','-y','-i',f,'-vf',"scale='if(gt(iw,ih),-2,min(640,iw))':'if(gt(iw,ih),min(640,ih),-2)':flags=lanczos,setsar=1,format=yuv420p",'-r','30','-c:v','libx264','-preset','slow','-crf','27','-maxrate','1200k','-bufsize','2400k','-g','60','-c:a','aac','-b:a','80k','-ac','2','-bsf:v','h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1','-movflags','+faststart','-map_metadata','-1',t],{maxBuffer:1e8});
   fs.mkdirSync(keep,{recursive:true});let k=keep+path.basename(p),i=2;while(fs.existsSync(k))k=keep+n+'-'+i+++path.extname(p);fs.copyFileSync(f,k);fs.copyFileSync(t,f);fs.rmSync(t);size=fs.statSync(f).size;m=look(f)}
  const at=Math.min(still??m.s*.35,Math.max(m.s-.2,0)),poster=OUT+n+'.webp',o={size,still,s:+m.s.toFixed(1),w:m.w,h:m.h,poster};await sharp(await frame(f,at,m.w>m.h?800:480)).webp({quality:76}).toFile(root+poster);
  if(flip){const w=m.w>=m.h?300:260,h=Math.round(w*m.h/m.w),c=await Promise.all(Array.from({length:PAGES},async(_,i)=>({input:await sharp(await frame(f,m.s*(.02+.86*i/(PAGES-1)),w)).resize(w,h,{fit:'fill'}).toBuffer(),left:i*w,top:0})));o.flip=OUT+n+'-pages.webp';await sharp({create:{width:w*PAGES,height:h,channels:3,background:'#fff'}}).composite(c).webp({quality:68}).toFile(root+o.flip)}
  L[p]=o};
 await Promise.all([1,2,3].map(async()=>{for(let q;q=Q.shift();)await one(q)}));
 const S=samples(),short=async v=>{const p=v.video,f=root+p,from=+v.from||0,key=p+'@'+from+(v.big?'+':'');if(L[key])return;const old=had[key];
  // some long originals stay on the office computer only (.gitignore): the cut already made is then used as it is
  if(!fs.existsSync(f)){if(old&&fs.existsSync(root+old.clip)&&fs.existsSync(root+old.poster))L[key]=old;return}
  const size=fs.statSync(f).size;L[key]=old||{};if(old&&old.size===size&&fs.existsSync(root+old.clip)&&fs.existsSync(root+old.poster))return;
  let m;try{m=look(f)}catch(e){delete L[key];console.log('  '+e.message);return}const n=OUT+path.basename(p).replace(/\.\w+$/,'')+'-at-'+String(from).replace('.','_')+(v.big?'-big':''),at=Math.max(0,Math.min(from,m.s-1.5)),short=v.big?540:432;
  await run(F.path,['-v','error','-y','-ss',at.toFixed(2),'-t',String(SECONDS),'-i',f,'-an','-vf',`scale='if(gt(iw,ih),-2,${short})':'if(gt(iw,ih),${short},-2)':flags=lanczos,setsar=1,format=yuv420p`,'-r','25','-c:v','libx264','-preset','slow','-crf','28','-maxrate','900k','-bufsize','1800k','-movflags','+faststart','-map_metadata','-1',root+n+'.mp4'],{maxBuffer:1e8});
  const g=look(root+n+'.mp4');await sharp(await frame(root+n+'.mp4',0,g.w)).webp({quality:74}).toFile(root+n+'.webp');L[key]={size,w:g.w,h:g.h,clip:n+'.mp4',poster:n+'.webp'}};
 await Promise.all([1,2,3].map(async()=>{for(let q;q=S.shift();)await short(q)}));
 const txt=JSON.stringify(Object.fromEntries(Object.entries(L).sort()),null,1);if(!fs.existsSync(LIST)||fs.readFileSync(LIST,'utf8')!==txt)fs.writeFileSync(LIST,txt)}).catch(e=>console.log('  A video could not be prepared: '+e.message));
export default ()=>({name:'videos',hooks:{'astro:config:setup':ready,'astro:server:setup':({server})=>{let t;server.watcher.on('all',(e,f)=>{if(!/content[\\/](team|work-(video|animation)|content-development|call-centre-crm|paid-media)\.json$|assets[\\/]videos[\\/]/.test(f))return;clearTimeout(t);t=setTimeout(ready,1500)})}}});
