// After every build: tells the browser about all the code a page needs at once (it used to find out one file at a time),
// and writes robots.txt and sitemap.xml. The hidden landing page is never named in them, because anybody can read them.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const SITE='https://digital.salescapital.net';
export default ()=>({name:'fast',hooks:{'astro:build:done':({dir})=>{const root=fileURLToPath(dir),seen={};
 const needs=f=>{if(seen[f])return seen[f];const L=seen[f]=new Set([f]),t=fs.readFileSync(path.join(root,'_astro',f),'utf8');for(const m of t.matchAll(/(?:from|import)\s*["'`]\.\/([\w.@-]+\.js)["'`]/g))for(const x of needs(m[1]))L.add(x);return L};
 const urls=[];
 for(const f of fs.readdirSync(root,{recursive:true}).map(String).filter(f=>f.endsWith('.html')&&!/^admin/.test(f))){const p=path.join(root,f);let h=fs.readFileSync(p,'utf8');
  const js=[...new Set([...h.matchAll(/<script type="module" src="\/_astro\/([^"]+)"/g)].flatMap(m=>[...needs(m[1])]))];
  h=h.replace('</head>',()=>js.map(x=>`<link rel="modulepreload" href="/_astro/${x}">`).join('')+'</head>');fs.writeFileSync(p,h);
  if(!/<meta name="robots"[^>]*noindex/.test(h)&&f.endsWith('index.html'))urls.push('/'+f.replace(/\\/g,'/').replace(/index\.html$/,''))}
 fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.sort().map(u=>` <url><loc>${SITE}${u}</loc></url>`).join('\n')+'\n</urlset>\n');
 fs.writeFileSync(path.join(root,'robots.txt'),`User-agent: *\nDisallow: /admin/\n\nSitemap: ${SITE}/sitemap.xml\n`)}}});
