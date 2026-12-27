// Packs the built pages so they open with a double-click, and prepares the copies for the private claude.ai links: npm run preview-file
import fs from 'node:fs';import path from 'node:path';import {rolldown} from 'rolldown';
const M={'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff'},uri=f=>`data:${M[path.extname(f)]};base64,${fs.readFileSync('dist'+f).toString('base64')}`;
// where each page lives: on this computer, and at its private link (empty until the link exists)
const PAGES=[
{src:'index.html',file:'Sales Capital home page.html',link:'https://claude.ai/artifact/AzcnpmDiVDsC59992PjEMu',share:'share',path:'/',one:'home.html',find:'Draft Sales Capital website: a full stack digital agency in Colombo. Services, brands, team, guarantee and sample work, joined by one yellow line. The social media management page is linked from it.'},
{src:'services/social-media/index.html',file:'Sales Capital social media page.html',link:fs.existsSync('share/social-link.txt')?fs.readFileSync('share/social-link.txt','utf8').trim():'',share:'share/social-media',path:'/services/social-media/',one:'social.html',find:'Draft Sales Capital service page for social media management: a wall calendar of 18 monthly jobs, then six client brands shown on a phone with real posts and reels and the thinking behind each one.'},
{src:'services/web-development/index.html',file:'Home page/share/site/web.html',path:'/services/web-development/',one:'web.html',site:true},
{src:'services/content/index.html',file:'Home page/share/site/content.html',path:'/services/content/',one:'content.html',site:true},
{src:'services/call-centre-crm/index.html',file:'Home page/share/site/calls.html',path:'/services/call-centre-crm/',one:'calls.html',site:true},
{src:'services/activations/index.html',file:'Home page/share/site/events.html',path:'/services/activations/',one:'events.html',site:true},
{src:'services/paid-media/index.html',file:'Home page/share/site/ads.html',path:'/services/paid-media/',one:'ads.html',site:true},
{src:'landing-page/index.html',file:'Home page/share/site/landing.html',path:'/landing-page/',one:'landing.html',site:true},
{src:'talk-to-us/index.html',file:'Home page/share/site/talk.html',path:'/talk-to-us/',one:'talk.html',site:true},
...[['privacy-policy','privacy'],['terms-and-conditions','terms'],['cookie-policy','cookies']].map(([d,n])=>({src:`${d}/index.html`,file:'Home page/share/site/'+n+'.html',path:`/${d}/`,one:n+'.html',site:true})),
{src:'team/index.html',file:'Home page/share/site/team.html',path:'/team/',one:'team.html',site:true},
// the Our work pages hold too many pictures to pack into one file, so they are made only in share/site
...[['social-media','posts'],['video','video'],['animation','animation']].map(([d,n])=>({src:`work/${d}/index.html`,file:'Home page/share/site/'+n+'.html',path:`/work/${d}/`,one:n+'.html',site:true}))];
fs.rmSync('share/site',{recursive:true,force:true});
// each file keeps the same short name every time, so only what changed has to be sent to the private link again
const NAMES=fs.existsSync('share/names.json')?JSON.parse(fs.readFileSync('share/names.json','utf8')):{};process.on('exit',()=>fs.writeFileSync('share/names.json',JSON.stringify(NAMES)));
const F=JSON.parse(fs.readFileSync('content/home.json','utf8')).intro.film,FN=path.basename(F);// the intro film
const enc=s=>s.replaceAll(' ','%20');
for(const p of PAGES){let h=fs.readFileSync('dist/'+p.src,'utf8').replaceAll('data-to="/lead.php"','data-to=""').replace(/,\s*url\([^)]*\.woff\)\s*format\(["']woff["']\)/g,'').replace(/<link rel="modulepreload"[^>]*>/g,'').replace(/<link rel="preload" href="[^"]+" as="font"[^>]*>/g,'');
 for(const [tag,f] of [...h.matchAll(/<script type="module" src="([^"]+)"><\/script>/g)]){const b=await rolldown({input:'dist'+f});const code=(await b.generate({format:'iife',minify:true})).output[0].code;h=h.replace(tag,'').replace('</body>',()=>'<script>'+code.replace(/<\/script/g,'<\\/script')+'</script></body>')}
 h=h.replace(/<link rel="stylesheet" href="([^"]+)">/g,(m,f)=>'<style>'+fs.readFileSync('dist'+f,'utf8').replace(/,\s*url\([^)]*\.woff\)\s*format\(["']woff["']\)/g,'')+'</style>');
 const pics=/\/(?:_astro\/[\w.@-]+|favicon)\.(?:webp|png|jpe?g|gif|svg|woff2|woff)/g,raw=h;h=h.replace(pics,uri);
 const vids=[...new Set(h.match(/\/_astro\/[\w.@-]+\.mp4/g)||[])];
 const go=(t,to)=>{for(const q of PAGES){const u=to(q);if(!u||q===p)continue;t=q.path==='/'?t.replace(/href="\/(#[\w-]*)?"/g,(m,a='')=>`href="${u}${a}"`):t.replaceAll(`href="${q.path}"`,`href="${u}"`).replaceAll(`href="${q.path}#`,`href="${u}#`)}return t.replaceAll(`href="${p.path}"`,'href="#main"')};
 if(p.site){const D='share/site/',seen=NAMES,keep=(f,dir)=>{const x=path.extname(f),n=seen[f]??=dir+(1+Math.max(0,...Object.values(seen).filter(k=>k.startsWith(dir)).map(k=>parseInt(k.slice(dir.length)))))+x;fs.mkdirSync(D+dir,{recursive:true});fs.copyFileSync('dist'+f,D+n);return n};
  // small pictures go inside the page here, to keep the number of files down. The real website keeps them separate and light
  let b=go(raw.replace(pics,f=>/\.(webp|jpe?g|gif|png)$/.test(f)&&fs.statSync('dist'+f).size>45000?keep(f,'w/'):uri(f)).replace(/\/_astro\/[\w.@-]+\.mp4/g,f=>keep(f,'f/')),q=>q.one);fs.writeFileSync(D+p.one,b);console.log(p.one,Math.round(b.length/1024)+' KB','files '+Object.keys(seen).length,'left over:',(b.match(/["'(]\/_astro\/[^"')]+/g)||[]).join(' ')||'none');continue}
 let a=go(h,q=>enc(q.file)).replaceAll(F,'Home%20page/public'+F);for(const v of vids)a=a.replaceAll(v,'Home%20page/src/assets/reels/'+path.basename(v).split('.')[0]+'.mp4');
 fs.writeFileSync('../'+p.file,a);
 fs.mkdirSync(p.share,{recursive:true});// the shared social page keeps its photos as separate files, so it opens faster
 const own=p.path!=='/',names={};if(own)fs.rmSync(p.share+'/pics',{recursive:true,force:true});const both=go(own?raw.replace(pics,f=>{if(!/\.(webp|jpe?g|gif)$/.test(f))return uri(f);if(names[f])return names[f];let n='pics/'+path.basename(f).split('.')[0];while(Object.values(names).includes(n+path.extname(f)))n+='-b';n+=path.extname(f);names[f]=n;fs.mkdirSync(p.share+'/pics',{recursive:true});fs.copyFileSync('dist'+f,p.share+'/'+n);return n}):h,q=>'@@'+q.one).replaceAll(F,FN);let b=both;for(const v of vids){const n='reels/'+path.basename(v).split('.')[0]+'.mp4';fs.mkdirSync(p.share+'/reels',{recursive:true});fs.copyFileSync('dist'+v,p.share+'/'+n);b=b.replaceAll(v,n)}
 if(p.path==='/'){b=b.replace(/<\/body>/,()=>fs.readFileSync('share/keep-form.txt','utf8').trim()+'</body>')}
 // share/site = both pages together under one private link, so the change from page to page can be seen there too
 fs.mkdirSync('share/site',{recursive:true});fs.writeFileSync('share/site/'+p.one,b.replaceAll('@@',''));for(const d of ['pics','reels'])if(own)fs.cpSync(p.share+'/'+d,'share/site/'+d,{recursive:true});
 if(own)fs.writeFileSync(p.share+'/index.html',b.replaceAll('@@home.html',PAGES[0].link).replace('</title>',()=>`</title><meta name="claude:search" content="${p.find}">`));
 else{fs.copyFileSync('public'+F,'share/site/'+FN);fs.writeFileSync('share/site/index.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Sales Capital | Full stack digital agency in Colombo</title><meta name="claude:search" content="${p.find}"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:#F9BC15;overflow:hidden}iframe{display:block;border:0;width:100%;height:100vh;height:100dvh}</style></head><body><iframe src="home.html" title="Sales Capital website" allow="autoplay; fullscreen" allowfullscreen></iframe>
<script>
// the pages open inside this frame. Links to other sites are handed up, so they open outside it
document.querySelector('iframe').addEventListener('load',e=>{try{const d=e.target.contentDocument;document.title=d.title;d.addEventListener('click',v=>{const a=v.target.closest('a[href]');if(!a||!/^(https?:|tel:)/.test(a.getAttribute('href'))||v.defaultPrevented)return;v.preventDefault();const x=document.createElement('a');x.href=a.href;x.target='_blank';x.rel='noopener';document.body.append(x);x.click();x.remove()})}catch{}});
</script></body></html>`)}
 console.log(p.file,Math.round(a.length/1024)+' KB','videos '+vids.length,'left over:',(a.match(/["'(]\/_astro\/[^"')]+/g)||[]).join(' ')||'none')}
