// Pictures and videos are named in content/*.json by their place in the project, for example /src/assets/work/zara-bus.webp
import {getImage} from 'astro:assets';
const all=import.meta.glob('/src/assets/**/*.{webp,png,jpg,jpeg,gif,svg}',{eager:true}),films=import.meta.glob('/src/assets/{reels,videos,ready}/*.{mp4,webm,mov}',{eager:true,query:'?url',import:'default'}),lists=import.meta.glob('/src/assets/ready/list.json',{eager:true,import:'default'});
const need=(set,p)=>{if(!set[p])throw new Error(`File not found: ${p}. Open the editing screen and choose the picture or video again.`);return set[p]};
export const pic=p=>need(all,p).default;
export const film=p=>p?need(films,p):undefined;
// the same picture in several sizes, so a small picture on the page is a small file too. Never bigger than the original
export const sizes=async(p,ws)=>{const m=pic(p),W=[...new Set(ws.map(w=>Math.min(w,m.width)))];const L=await Promise.all(W.map(async width=>[(await getImage({src:m,width,format:'webp',quality:width<200?62:width<600?72:80})).src,width]));return {w:m.width,h:m.height,set:L.map(([s,w])=>`${s} ${w}w`).join(', '),small:L[0][0],big:L.at(-1)[0]}};
// a video with its still picture and flipbook pages (made by videos.mjs). A YouTube link works too
const yt=u=>(String(u||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/)||[])[1];
export const clip=v=>{const id=yt(v.link),r=(lists['/src/assets/ready/list.json']||{})[v.video],q=p=>p&&all[p]?all[p].default.src:undefined,cover=v.cover?pic(v.cover).src:undefined;
 if(id)return {yt:id,w:/shorts\//.test(v.link)?9:16,h:/shorts\//.test(v.link)?16:9,s:0,img:cover||`https://i.ytimg.com/vi/${id}/hqdefault.jpg`};
 if(!v.video)return null;return {src:film(v.video),w:r?.w||9,h:r?.h||16,s:r?.s||0,img:cover||q(r?.poster),flip:q(r?.flip)}};
// the few silent seconds of a video used as a sample (cut by videos.mjs)
export const sample=(v,big)=>{const r=(lists['/src/assets/ready/list.json']||{})[v.video+'@'+(+v.from||0)+(big?'+':'')];if(!r)throw new Error(`No sample was made for ${v.video}. Choose the video again on the editing screen.`);return {src:film(r.clip),w:r.w,h:r.h,img:all[r.poster].default.src,poster:r.poster}};
export const time=s=>s?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:'';
