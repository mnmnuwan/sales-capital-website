// Opens the editing screen and the website side by side: double-click "Edit the website.cmd" in the folder above
import {dev} from 'astro';import {spawn} from 'node:child_process';import fs from 'node:fs';
const root=import.meta.dirname,P=process.env,apps=[P.ProgramFiles+'/Google/Chrome/Application/chrome.exe',P['ProgramFiles(x86)']+'/Google/Chrome/Application/chrome.exe',P.LOCALAPPDATA+'/Google/Chrome/Application/chrome.exe',P['ProgramFiles(x86)']+'/Microsoft/Edge/Application/msedge.exe',P.ProgramFiles+'/Microsoft/Edge/Application/msedge.exe'];
// a copy of all the words is kept each time the editor opens, the newest 30 (folder: content-backups)
const B=root+'/content-backups',day=new Date().toLocaleString('sv').replace(/:/g,'-').replace(' ',' at ');fs.cpSync(root+'/content',B+'/'+day,{recursive:true});fs.readdirSync(B).filter(d=>/^\d{4}-\d\d-\d\d at /.test(d)).sort().slice(0,-30).forEach(d=>fs.rmSync(B+'/'+d,{recursive:true}));
const s=await dev({root,server:{port:4390},logLevel:'error'}),url='http://localhost:'+s.address.port;
console.log('\n  The editing screen is open in your browser.\n\n  Edit here:    '+url+'/admin/index.html\n  See it here:  '+url+'/\n\n  Keep this window open while you work. Close it when you are done.\n');
const app=apps.find(a=>fs.existsSync(a));if(process.argv[2]!=='quiet'){if(app)spawn(app,[url+'/',url+'/admin/index.html'],{detached:true,stdio:'ignore'}).unref();else console.log('  Open the first address in Chrome or Edge.\n')}
