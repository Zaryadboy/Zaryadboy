// Asosiy va zapas akkauntga Telegramda yozgan odamlar ro'yxati (bulutdagi Kotib yuritadi): ism, username, oxirgi vaqt. Xabar matni saqlanmaydi
const {http}=require('./http'),{load}=require('./config');
async function sorov(b){const g=load();if(!g.burl||!g.bkalit)return null;const r=await http(g.burl+'/odamlar',{method:'POST',headers:{authorization:'Bearer '+g.bkalit,'content-type':'application/json'},body:JSON.stringify(b),signal:AbortSignal.timeout(12000)},false);if(!r.ok)return null;try{return JSON.parse(await r.text())}catch{return null}}
// null = bulut eski yoki ulanmagan
const royxat=async()=>{try{const j=await sorov({amal:'royxat'});return Array.isArray(j?.odamlar)?j.odamlar:null}catch{return null}};
const yubor=(x,matn)=>sorov({amal:'yubor',uid:x.uid,ch:x.ch,matn});
const vaqt=t=>{const d=new Date(t),k=new Date(),s=d.toTimeString().slice(0,5);return d.toDateString()===k.toDateString()?'bugun '+s:d.toLocaleDateString('ru-RU').slice(0,5)+' '+s};
const belgi=x=>x.nom+[x.user&&'@'+x.user,x.tel&&'raqami …'+x.tel.slice(-4),x.kirdi&&'oxirgi yozgani '+vaqt(x.kirdi),x.zapas&&'zapas akkauntda'].filter(Boolean).map((y,i)=>(i?', ':' (')+y).join('')+(x.user||x.tel||x.kirdi||x.zapas?')':'');
module.exports={royxat,yubor,belgi,vaqt};
