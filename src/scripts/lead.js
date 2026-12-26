// The one contact form: opens the pop-up, checks the boxes, sends to lead.php. If sending fails, the same details go to WhatsApp
const T={name:'Please tell us your name.',phone:'Please check the number, like 077 123 4567.',email:'Please check the email address.',service:'Please choose one.'};
const digits=v=>v.replace(/[^\d+]/g,'').replace(/(?!^)\+/g,'').replace(/^00/,'+').replace(/^94(?=\d{9}$)/,'+94').replace(/^0(?=\d{9}$)/,'+94').replace(/^(?=[1-9]\d{8}$)/,'+94');
const good={name:v=>v.trim().length>1,phone:v=>/^\+94[1-9]\d{8}$|^\+(?!94)[1-9]\d{7,14}$/.test(digits(v)),email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),service:v=>!!v};
export function lead(){
 const box=document.getElementById('lead'),page=document.querySelector('.lf[data-page]');
 const again=f=>{const w=f.parentElement;if(f.hidden){f.reset();f.hidden=false;w.querySelector('.lf-ok').hidden=true}};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-lead]');if(!b||e.metaKey||e.ctrlKey||e.shiftKey)return;const f=page||box?.querySelector('.lf');if(!f)return;e.preventDefault();again(f);if(b.dataset.lead)f.elements.service.value=b.dataset.lead;
  if(page){page.closest('section').scrollIntoView();f.elements.name.focus({preventScroll:true})}else box.showModal()});
 box?.addEventListener('click',e=>{if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}});
 document.querySelectorAll('.lf').forEach(f=>{const E=f.elements,btn=f.querySelector('button'),word=btn.textContent,bad=f.querySelector('.lf-bad'),ok=f.parentElement.querySelector('.lf-ok'),born=Date.now();let busy=false;
  const check=n=>{const el=E[n],fine=good[n](el.value);el.setAttribute('aria-invalid',!fine);document.getElementById(el.getAttribute('aria-describedby')).textContent=fine?'':T[n];return fine};
  Object.keys(T).forEach(n=>E[n].addEventListener(n==='service'?'change':'input',()=>{if(E[n].getAttribute('aria-invalid')==='true')check(n)}));
  f.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;const wrong=Object.keys(T).filter(n=>!check(n));if(wrong.length){E[wrong[0]].focus();return}
   const label=E.service.selectedOptions[0].textContent,to=location.protocol==='file:'?'':f.dataset.to;busy=true;btn.disabled=true;btn.textContent='Sending…';bad.hidden=true;let sent=false;
   if(!to)sent=true;else try{const d=new URLSearchParams({name:E.name.value.trim(),phone:digits(E.phone.value),email:E.email.value.trim(),service:E.service.value,label,page:location.pathname,extra_line:E.extra_line.value,took:Date.now()-born});
    const r=await fetch(to,{method:'POST',body:d,headers:{Accept:'application/json'},signal:AbortSignal.timeout(25000)});sent=r.ok&&(await r.json()).ok===true}catch{}
   busy=false;btn.disabled=false;btn.textContent=word;
   if(sent){f.hidden=true;ok.querySelector('.lf-demo').hidden=!!to;ok.hidden=false;ok.focus({preventScroll:true})}
   else{const w=document.querySelector('a[href*="wa.me/"]').href.split('?')[0];bad.querySelector('a').href=w+'?text='+encodeURIComponent(`Hello Sales Capital, please call me.\nName: ${E.name.value.trim()}\nPhone: ${E.phone.value.trim()}\nEmail: ${E.email.value.trim()}\nService: ${label}`);bad.hidden=false}})})}
