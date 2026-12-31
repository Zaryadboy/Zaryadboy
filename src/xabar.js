// Telegram ilovasida aniq odamning suhbatini ochib, xabar yuboradi. Yuborishdan oldin matn o'sha suhbatda turganini, keyin ketganini tekshiradi
const {shell,clipboard}=require('electron'),{desk}=require('./desk'),kon=require('./kontakt');const S=ms=>new Promise(r=>setTimeout(r,ms));
const TG=/telegram|novagram|ayugram|64gram|kotatogram|unigram/i,te=s=>String(s||'').replace(/\r/g,'').trim();
const old=async()=>{const f=await desk('fg');return f.ok&&TG.test(f.proc||'')?f:null};
async function oqi(){const f=await old();if(!f)return null;clipboard.clear();await desk('keys',{v:[17,65]});await S(90);await desk('keys',{v:[17,67]});await S(160);return te(clipboard.readText())}
async function yubor(x,matn){const e=encodeURIComponent,eski=clipboard.readText();
 await shell.openExternal('tg://resolve?'+(x.tel?'phone='+x.tel:'domain='+x.user)+'&text='+e(matn));
 try{let t=null;for(let i=0;i<14;i++){await S(600);if(!await old()){const w=((await desk('wins')).list||[]).find(z=>TG.test(z.proc));if(w&&i>1)await desk('focus',{h:w.h});continue}t=await oqi();if(t===te(matn))break}
  if(t===null)return{xato:'Telegram oynasi ochilmadi. Noutbuk qulflangan yoki Telegram o‘rnatilmagan bo‘lishi mumkin'};
  if(t!==te(matn))return{xato:x.nom+' bilan suhbat ochilmadi, hech narsa yubormadim. Bu raqam Telegramda yo‘q yoki yashirilgan bo‘lishi mumkin'};
  for(const v of[[13],[17,13]]){if(!await old())return{xato:'Oyna almashib qoldi, yubormadim. Matn suhbatda yozilgan holda turibdi'};await desk('keys',{v});await S(700);const q=await oqi();if(q===null)return{noaniq:'Yuborish bosildi, lekin ketganini tekshira olmadim. Telegramga qarab qo‘ysin'};if(!q.includes(te(matn)))return{yuborildi:true,kimga:x.nom}}
  return{xato:'Yuborilmadi. Matn suhbatda yozilgan holda turibdi, yuborishni o‘zi bossin'}}
 finally{try{eski?clipboard.writeText(eski):clipboard.clear()}catch{}}}
module.exports={yubor};
