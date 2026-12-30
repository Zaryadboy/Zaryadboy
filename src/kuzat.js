// Maxfiy kuzatuv paroli. Parolning o'zi saqlanmaydi: faqat xeshi (scrypt + tuz) noutbukda turadi
const crypto=require('crypto'),{rd,wr}=require('./fayl'),F='kuzat.json';
const xesh=(p,t)=>crypto.scryptSync(String(p),Buffer.from(t,'hex'),32).toString('hex');
const bor=()=>!!rd(F,{}).xesh;
function oram(p){const t=crypto.randomBytes(16).toString('hex');wr(F,{xesh:xesh(p,t),tuz:t,sana:Date.now()});return true}
function tekshir(p){const d=rd(F,{});if(!d.xesh||!d.tuz)return false;try{const a=Buffer.from(xesh(p,d.tuz),'hex'),b=Buffer.from(d.xesh,'hex');return a.length===b.length&&crypto.timingSafeEqual(a,b)}catch{return false}}
module.exports={bor,oram,tekshir};
