// Gets the next page ready while you are still pointing at its link, so it is there when you press.
// A phone waits for the finger to touch the link, to save data. Browsers that can't do this fetch the page as you press
const HOLD='a[href^="/"]:not([href^="/admin"]):not([target]):not([rel=nofollow])';
export function ahead(){
 if(navigator.connection?.saveData)return;
 if(HTMLScriptElement.supports?.('speculationrules')){const s=document.createElement('script');s.type='speculationrules';s.textContent=JSON.stringify({prerender:[{where:{selector_matches:HOLD},eagerness:matchMedia('(pointer:fine)').matches?'moderate':'conservative'}]});document.head.append(s);return}
 const had=new Set();document.addEventListener('pointerdown',e=>{const a=e.target.closest?.(HOLD),u=a?.pathname;if(!u||u===location.pathname||had.has(u))return;had.add(u);fetch(u).catch(()=>{})},{passive:true})}
// a page that is made ready early must keep its opening until somebody sees it
export const seen=()=>document.prerendering?new Promise(r=>document.addEventListener('prerenderingchange',r,{once:true})):Promise.resolve();
