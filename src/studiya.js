// Ovoz studiyasi: o'z ovozimizni o'rgatish uchun yozuvlar. Hammasi shu noutbukda, "ovoz-studiya" papkasida qoladi
const fs=require('fs'),path=require('path'),{ROOT}=require('./config'),{rd,wr}=require('./fayl');const D=path.join(ROOT,'ovoz-studiya'),J='ovoz-studiya/royxat.json';
const gaplar=()=>{let b='';const o=[];for(const x of fs.readFileSync(path.join(__dirname,'gaplar.txt'),'utf8').split(/\r?\n/)){const t=x.trim();if(!t)continue;if(t[0]==='#')b=t.slice(1).trim();else o.push({id:String(o.length+1).padStart(4,'0'),b,t})}return o};
function holat(){fs.mkdirSync(path.join(D,'wavs'),{recursive:true});return{gaplar:gaplar(),bor:rd(J,{}),egasi:rd('ovoz-studiya/egasi.json',null)}}
const roy=b=>fs.writeFileSync(path.join(D,'metadata.csv'),Object.entries(b).sort((a,c)=>a[0]<c[0]?-1:1).map(([k,v])=>`${k}.wav|${v.t}`).join('\n')+'\n','utf8');
function saqla(id,buf,s){const g=gaplar().find(x=>x.id===id),b=Buffer.from(buf||[]);if(!g||b.length<2000||b.length>2e7||b.toString('latin1',0,4)!=='RIFF')return{xato:'Yozuv noto‘g‘ri'};fs.mkdirSync(path.join(D,'wavs'),{recursive:true});fs.writeFileSync(path.join(D,'wavs',id+'.wav'),b);const r=rd(J,{});r[id]={t:g.t,s:Math.round((+s||0)*100)/100};wr(J,r);roy(r);return{ok:true,bor:r}}
const oqi=id=>/^\d{4}$/.test(id)&&fs.existsSync(path.join(D,'wavs',id+'.wav'))?fs.readFileSync(path.join(D,'wavs',id+'.wav')):null;
function egasi(ism,meniki){const n=String(ism||'').trim().slice(0,60);if(!n)return{xato:'Ism kerak'};fs.mkdirSync(D,{recursive:true});wr('ovoz-studiya/egasi.json',{ism:n,ozi:!!meniki,rozi:true,sana:new Date().toISOString()});return{ok:true}}
module.exports={holat,saqla,oqi,egasi,D};
