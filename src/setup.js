// "Zaryadboy" so'zini internetsiz eshitish uchun o'zbekcha model (taxminan 50 MB, bir marta)
try{require('net').setDefaultAutoSelectFamilyAttemptTimeout(4000)}catch{}
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),{Readable}=require('stream'),{pipeline}=require('stream/promises'),{ROOT}=require('./config');
const NAME='vosk-model-small-uz-0.22',URLS=[`https://alphacephei.com/vosk/models/${NAME}.zip`];
(async()=>{const dir=path.join(ROOT,'model'),out=path.join(dir,'model.tar.gz');fs.mkdirSync(dir,{recursive:true});
 if(!fs.existsSync(path.join(ROOT,'.env')))fs.copyFileSync(path.join(ROOT,'.env.example'),path.join(ROOT,'.env'));
 if(fs.existsSync(out)){console.log('Model tayyor.');return}
 const zip=path.join(dir,'m.zip');console.log("O'zbekcha eshitish modeli yuklanmoqda...");let ok=false;
 for(const u of URLS){try{const r=await fetch(u);if(!r.ok)throw Error('HTTP '+r.status);await pipeline(Readable.fromWeb(r.body),fs.createWriteStream(zip));ok=true;break}catch(e){console.log('Yuklanmadi:',e.message)}}
 if(!ok){console.log("Model yuklanmadi. Dastur baribir ishlaydi, lekin robotni bosib chaqirasiz. Keyin setup ni qayta ishga tushiring.");process.exitCode=1;return}
 const tar=process.platform==='win32'?path.join(process.env.SystemRoot||'C:\\Windows','System32','tar.exe'):'tar',x=path.join(dir,'x');fs.rmSync(x,{recursive:true,force:true});fs.mkdirSync(x);
 if(process.platform==='win32')execFileSync(tar,['-xf',zip,'-C',x]);else execFileSync('unzip',['-q',zip,'-d',x]);
 fs.renameSync(path.join(x,fs.readdirSync(x)[0]),path.join(x,'model'));execFileSync(tar,['-czf',out,'-C',x,'model']);fs.rmSync(x,{recursive:true,force:true});fs.rmSync(zip,{force:true});console.log('Model tayyor!')})();
