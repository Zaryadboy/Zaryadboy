// Vaqtga qo'yilgan kanal postlari. Bulut ulangan bo'lsa o'sha yerda turadi (noutbuk o'chiq bo'lsa ham chiqadi), bo'lmasa shu noutbukda
const {rd,wr}=require('./fayl'),{log}=require('./http'),kanal=require('./kanal'),{kun}=require('./reja');let yubor=null,v=0;const kut=new Map();
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),bulut=()=>!!yubor&&v>=2;
const soat=t=>{const d=new Date(t);return`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};
const sor=(o,k)=>new Promise((ok,no)=>{const t=setTimeout(()=>{kut.delete(k);no(Error('bulut javob bermadi'))},8000);kut.set(k,x=>{clearTimeout(t);ok(x)});yubor(o)});
// telegram.js chaqiradi
async function ulandi(f,ver){yubor=f;v=ver||1;if(v<2)return;for(const x of kanal.navbat())if(x.t>Date.now()+12e4)try{await sor({pq:{id:x.id,matn:x.matn,file:x.file,t:x.t}},x.id);kanal.olib(x.id)}catch(e){log('navbat',e)}}
const uzildi=()=>{yubor=null};
function keldi(d){if(Array.isArray(d.postlar)){wr('bulut-postlar.json',d.postlar);const b=new Set(d.postlar.map(x=>x.id));for(const x of kanal.navbat())if(b.has(x.id))kanal.olib(x.id)}if(Array.isArray(d.postlar)){const o=rd('bekor-postlar.json',[]);for(const x of d.postlar)if(o.includes(x.id))setTimeout(async()=>{if(!bulut())return;try{await sor({pb:x.id},x.id);log('navbat olindi',x.id)}catch(e){log('navbat',e)}},1500)}if(d.pok){kut.get(d.pok)?.(d);kut.delete(d.pok)}}
const royxat=()=>[...rd('bulut-postlar.json',[]).map(x=>({...x,b:true})),...kanal.navbat().map(x=>({...x,rasm:!!x.file}))].filter((x,i,l)=>x.t>Date.now()-6e4&&l.findIndex(y=>y.id===x.id)===i).sort((a,b)=>a.t-b.t);
const korinish=k=>royxat().map((x,i)=>({raqam:i+1,kun:kun(new Date(x.t)),soat:soat(x.t),rasm:!!x.rasm,matn:String(x.matn).slice(0,110)})).filter(x=>!k||x.kun===k);
async function qosh(p){const x={id:id(),matn:p.matn,t:p.t,...(p.file?{file:p.file}:{})};if(!(x.t>Date.now()+3e4))return{xato:'Bu vaqt o‘tib ketgan'};if(x.t>Date.now()+60*864e5)return{xato:'60 kundan uzoq bo‘lmasin'};const q={rejalandi:kun(new Date(x.t))+' '+soat(x.t),rasm:!!x.file};
 if(bulut())try{await sor({pq:x},x.id);return{...q,izoh:'Bulutda turibdi: noutbuk o‘chiq bo‘lsa ham chiqadi'}}catch(e){log('navbat',e);return{xato:'Bulut javob bermadi, navbatga qo‘yilganini tekshirib, keyin qayta urining'}}
 kanal.qoy(x);return{...q,izoh:'Noutbukda turibdi: o‘sha payt noutbuk yoniq bo‘lsin'+(yubor?'. Noutbuk o‘chiq bo‘lsa ham chiqishi uchun Bulut.bat ni bir marta bosing':'')}}
async function bekor(n){const x=royxat()[(n|0)-1];if(!x)return{xato:'Bunday raqamli post yo‘q'};if(!x.b){kanal.olib(x.id);return{bekor:x.matn.slice(0,60)}}if(!bulut())return{xato:'Bulut hozir ulanmagan, birozdan keyin urinib ko‘ring'};try{await sor({pb:x.id},x.id);return{bekor:x.matn.slice(0,60)}}catch{return{xato:'Bulut javob bermadi'}}}
async function kochir(n,t){const x=royxat()[(n|0)-1];if(!x)return{xato:'Bunday raqamli post yo‘q'};if(!(t>Date.now()+3e4))return{xato:'Bu vaqt o‘tib ketgan'};if(t>Date.now()+60*864e5)return{xato:'60 kundan uzoq bo‘lmasin'};const q={kochdi:kun(new Date(t))+' '+soat(t),rasm:!!x.rasm};
 if(!x.b){const y=kanal.navbat().find(z=>z.id===x.id);if(!y)return{xato:'Post topilmadi'};kanal.olib(x.id);kanal.qoy({...y,t});return q}
 if(!bulut())return{xato:'Bulut hozir ulanmagan, birozdan keyin urinib ko‘ring'};if(v<4)return{xato:'Buning uchun Bulut.bat ni bir marta bosish kerak'};try{const r=await sor({pk:{id:x.id,t}},x.id);return r.topildi?q:{xato:'Post navbatda yo‘q, chiqib ketgan bo‘lishi mumkin'}}catch{return{xato:'Bulut javob bermadi'}}}
// "10:00" -> eng yaqin shunday payt
const keyingi=s=>{const d=new Date();d.setHours(...s.split(':').map(Number),0,0);if(d<=Date.now()+6e4)d.setDate(d.getDate()+1);return d.getTime()};
const eski=()=>!!yubor&&v<2;
module.exports={bulut,ulandi,uzildi,keldi,royxat,korinish,qosh,bekor,kochir,keyingi,eski};
