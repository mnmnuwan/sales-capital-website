import {lead} from './lead.js';
// links to pages that are not built yet show a short note. Add the page's name to PAGES_READY in config.js to switch a link on
export function soon(){lead();const ready=document.body.dataset.ready.split(' '),box=document.getElementById('soon');
 document.addEventListener('click',e=>{const a=e.target.closest('[data-svc]');if(!a||ready.includes(a.dataset.svc))return;e.preventDefault();box.querySelector('.d-t').textContent=a.dataset.name;box.showModal()})}
