// packs the social media options page into one file. Run from the "Home page" folder after a build
import fs from 'node:fs';let h=fs.readFileSync('dist/social-options/index.html','utf8');
const src=h.match(/<script type="module" src="([^"]+)"><\/script>/);
const file='dist'+src[1];let code;
try{const {rolldown}=await import('rolldown');const b=await rolldown({input:file});code=(await b.generate({format:'iife'})).output[0].code}catch(e){const {buildSync}=await import('esbuild');code=buildSync({entryPoints:[file],bundle:true,minify:true,write:false,format:'iife'}).outputFiles[0].text}
h=h.replace(src[0],'').replace('</body>',()=>'<script>'+code.replace(/<\/script/g,'<\\/script')+'</script></body>')
.replace(/<link rel="stylesheet" href="([^"]+)">/g,(m,f)=>'<style>'+fs.readFileSync('dist'+f,'utf8')+'</style>').replace(/,\s*url\([^)]*\.woff\)\s*format\(["']woff["']\)/g,'')
.replace(/\/_astro\/[\w.@-]+\.(woff2|png|webp)/g,(f,x)=>`data:${x==='woff2'?'font/woff2':'image/'+x};base64,`+fs.readFileSync('dist'+f).toString('base64'));
fs.writeFileSync('options/social.html',h);fs.writeFileSync('../Social media page options.html',h);console.log(h.length,'left over:',(h.match(/["'(]\.?\/(_astro|gsap)[^"')]*/g)||[]).join());
