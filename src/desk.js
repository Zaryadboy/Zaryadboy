// Sichqoncha/klaviatura (helper.ps1) va oyna tugmalari (uia.ps1) yordamchilari bilan gaplashadi. Ikkalasi alohida: biri qotsa, ikkinchisi ishlayveradi
const {spawn}=require('child_process'),path=require('path');
function yordamchi(fayl){let p=null,n=0,buf='';const w=new Map();
function start(){if(p)return;const q=p=spawn('powershell.exe',['-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-File',path.join(__dirname,fayl)],{windowsHide:true});p.stdout.setEncoding('utf8');p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);try{const r=JSON.parse(l),f=w.get(r.id);if(f){w.delete(r.id);f(r)}}catch{}}});p.stderr?.on('data',()=>{});p.stdin.on('error',()=>{});const end=()=>{if(p!==q)return;p=null;buf='';for(const f of w.values())f({ok:false,err:'yordamchi to‘xtadi'});w.clear()};p.on('exit',end);p.on('error',end)}
return{desk:(op,o={})=>{start();return new Promise(ok=>{const id=++n,t=setTimeout(()=>{w.delete(id);ok({ok:false,err:'javob yo‘q'});if(fayl==='uia.ps1')p?.kill()},15000);w.set(id,r=>{clearTimeout(t);ok(r)});p.stdin.write(JSON.stringify({id,op,...o}).replace(/[\u0080-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'))+'\n')})},stop:()=>p?.kill()}}
const a=yordamchi('helper.ps1'),b=yordamchi('uia.ps1');
module.exports={desk:a.desk,uia:b.desk,stop:()=>{a.stop();b.stop()}};
