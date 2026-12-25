// While the website is being tested, every page asks Google not to list it. On launch day set LIVE to true.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
export const LIVE=false;
export default ()=>({name:'hide-from-google',hooks:{'astro:build:done':({dir})=>{if(LIVE)return;const root=fileURLToPath(dir);
 for(const f of fs.readdirSync(root,{recursive:true})){if(!String(f).endsWith('.html'))continue;const p=path.join(root,String(f)),h=fs.readFileSync(p,'utf8');if(!/<meta name="robots"/.test(h))fs.writeFileSync(p,h.replace(/<head>/,'<head><meta name="robots" content="noindex,nofollow">'))}}}});
