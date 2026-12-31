// Bir xabarni o'z kontaktlari va yozishgan odamlariga yuborish. Sekin va kunlik chegara bilan: Telegram ommaviy xabar uchun akkauntni cheklaydi
const {powerMonitor}=require('electron'),{rd,wr}=require('./fayl'),{log}=require('./http'),{kun}=require('./reja'),kon=require('./kontakt'),odam=require('./odam');
const F='tarqatma.json',KUNLIK=40,T=+process.env.ZB_TEZ||0,S=ms=>new Promise(r=>setTimeout(r,T||ms));let ishda=false,stop=false;
const yangi=x=>x.ch&&x.kirdi>Date.now()-23.5*36e5,yol=x=>!x.zapas&&(yangi(x)||!!(x.tel||x.user));
async function odamlar(){const O=await odam.royxat(),k=kon.hammasi().map(x=>{const y=(O||[]).find(z=>x.ch&&z.ch===x.ch||x.user&&z.user&&z.user.toLowerCase()===x.user.toLowerCase());return{...x,...(y?{ch:y.ch,uid:y.uid,kirdi:y.kirdi,user:x.user||y.user}:{}),saq:true}}),nom=new Set(k.map(x=>kon.tek(x.nom)));
 // bir odam ikki marta olmasin
 const b=(O||[]).filter(y=>!k.some(x=>x.ch===y.ch||x.user&&y.user&&x.user.toLowerCase()===y.user.toLowerCase())&&!nom.has(kon.tek(y.nom)));return{bulut:!!O,l:[...k,...b]}}
const tanla=(l,q)=>l.filter(x=>q==='saqlangan'?x.saq:q==='saqlanmagan'?!x.saq:true);
const sana=()=>{const h=rd(F,{});return h.kun===kun()?h.n||0:0};
async function hisob(){const{l,bulut}=await odamlar(),a=l.filter(x=>x.saq),b=l.filter(x=>!x.saq);return{saqlangan:a.length,saqlanmagan_yozishgan:b.length,jami:l.length,yozsa_boladi:l.filter(yol).length,bugun_yuborish_mumkin:Math.max(0,KUNLIK-sana()),...(a.length?{}:{izoh:'Saqlangan kontaktlar robotga hali yuklanmagan: telefondan kontaktlar faylini (.vcf) Zaryadboy botiga yuborsin'}),...(bulut?{}:{bulut:'Yozganlar ro‘yxati ochilmadi'})}}
const sanoq=l=>({ketdi:l.filter(x=>x.h==='ketdi').length,xato:l.filter(x=>x.h==='xato').length,noaniq:l.filter(x=>x.h==='noaniq').length,qoldi:l.filter(x=>!x.h).length});
const holat=()=>{const h=rd(F,{});return h.l?{matn:h.matn.slice(0,80),holati:ishda?'ketyapti':h.hol,...sanoq(h.l),xatolar:h.l.filter(x=>x.h==='xato').slice(0,10).map(x=>x.nom+': '+x.w)}:{xato:'Hali hammaga xabar yuborilmagan'}};
async function boshla(a,c){const m=String(a.matn||'').trim().slice(0,1500);if(!m)return{xato:'Xabar matnini so‘ra'};if(ishda)return{xato:'Hozir boshqa tarqatma ketyapti',...holat()};
 const{l}=await odamlar(),chiq=(a.chiqarma||[]).map(x=>String(x)).filter(Boolean),tash=new Set(chiq.flatMap(x=>kon.top(x,l).map(y=>y.nom))),yoq=chiq.filter(x=>!kon.top(x,l).length);if(yoq.length)return{xato:'Chiqarib tashlash kerak bo‘lgan odam topilmadi, ismini aniqlashtir: '+yoq.join(', ')};
 const q=tanla(l,a.kimlarga).filter(x=>!tash.has(x.nom)),r=q.filter(yol);if(!r.length)return{xato:'Yozsa bo‘ladigan odam topilmadi',...await hisob()};
 const bugun=Math.min(r.length,Math.max(0,KUNLIK-sana()));if(!bugun)return{xato:`Bugungi chegara (${KUNLIK} ta) tugadi, ertaga davom etamiz`};
 if(!await c.ask(`${r.length} kishiga yuboraymi?`,`${m}\n\nKimlarga: ${r.slice(0,25).map(x=>x.nom).join(', ')}${r.length>25?` va yana ${r.length-25} kishi`:''}\n\nBugun ${bugun} tasi ketadi, taxminan ${Math.max(1,Math.ceil(bugun*45/60))} daqiqa.${r.length>bugun?' Qolgani keyingi kunlarda, o‘zingiz "davom et" desangiz.':''}${tash.size?'\nYuborilmaydi: '+[...tash].slice(0,15).join(', '):''}`))return{rad:true};
 wr(F,{kun:kun(),n:sana(),matn:m,hol:'ketyapti',l:r.map(({nom,tel,user,ch,uid,kirdi})=>({nom,tel,user,ch,uid,kirdi}))});yur(c);return{boshlandi:true,kishi:r.length,bugun,izoh:'Fonda sekin ketadi. Hali hammasi yuborilgani yo‘q. To‘xtatish: "tarqatmani to‘xtat"'}}
async function davom(c){const h=rd(F,{});if(ishda)return{xato:'Hozir ketyapti'};if(!h.l||!h.l.some(x=>!x.h))return{xato:'Davom ettiradigan narsa yo‘q'};if(sana()>=KUNLIK)return{xato:`Bugungi chegara (${KUNLIK} ta) tugadi, ertaga davom etamiz`};const n=h.l.filter(x=>!x.h).length;if(!await c.ask('Qolganlariga yuboraymi?',h.matn+`\n\nQoldi: ${n} kishi`))return{rad:true};if(h.kun!==kun()){h.kun=kun();h.n=0}h.hol='ketyapti';wr(F,h);yur(c);return{davom:true,qoldi:n}}
function toxtat(){if(!ishda)return{xato:'Hozir tarqatma ketmayapti'};stop=true;return{toxtaydi:true,...sanoq(rd(F,{l:[]}).l)}}
async function bitta(x,m){if(yangi(x)){let r;try{r=await odam.yubor(x,m)}catch{return{noaniq:'bulut javob bermadi'}}if(r?.yuborildi)return r;if(!x.tel&&!x.user)return{xato:r?.xato||'yuborilmadi'}}
 // odam noutbukda ishlayotgan bo'lsa, oynasini tortib olmaymiz
 for(let i=0;i<120&&!stop&&!T&&powerMonitor.getSystemIdleTime()<8;i++)await S(5000);if(stop)return null;return require('./xabar').yubor(x,m)}
async function yur(c){ishda=true;stop=false;let ket=0,sabab='';try{for(let i=0;;i++){const h=rd(F,{});if(stop){sabab='to‘xtatildi';break}const x=h.l.find(y=>!y.h);if(!x)break;if(h.n>=KUNLIK){sabab=`bugungi chegara (${KUNLIK} ta) tugadi`;break}
   const r=await bitta(x,h.matn);if(!r){sabab='to‘xtatildi';break}if(r.xato&&/oynasi ochilmadi|Oyna almashib/.test(r.xato)){if(++ket>=2){sabab='Telegram oynasini ocholmadim: noutbuk qulflangan yoki Telegram yopiq';break}await S(15000);continue}
   x.h=r.yuborildi?'ketdi':r.noaniq?'noaniq':'xato';if(x.h==='xato')x.w=String(r.xato).slice(0,90);if(x.h!=='xato')h.n++;ket=x.h==='xato'&&/Yuborilmadi/.test(r.xato)?ket+1:0;wr(F,h);if(ket>=3){sabab='ketma-ket yuborilmadi, Telegram cheklagan bo‘lishi mumkin';break}
   if(h.l.some(y=>!y.h))await S(25000+Math.random()*25000)}}catch(e){log('tarqatma',e);sabab='xato chiqdi'}
 finally{ishda=false;const h=rd(F,{});if(h.l){h.hol=sabab?'to‘xtadi: '+sabab:'tugadi';wr(F,h);const s=sanoq(h.l),xl=h.l.filter(x=>x.h==='xato');try{await c.phone?.text(`${sabab?'⏸ Tarqatma '+sabab:'✅ Tarqatma tugadi'}\n\nYuborildi: ${s.ketdi}\nBormadi: ${s.xato}${s.noaniq?'\nNoaniq: '+s.noaniq:''}${s.qoldi?'\nQoldi: '+s.qoldi+'\n\nQolganiga yuborish: "tarqatmani davom ettir"':''}${xl.length?'\n\nBormaganlar: '+xl.slice(0,20).map(x=>x.nom).join(', '):''}`)}catch{}}}}
// robot qayta yonsa, o'zidan-o'zi davom etmaydi
{const h=rd(F,{});if(h.hol==='ketyapti'){h.hol='to‘xtadi: robot qayta yondi';wr(F,h)}}
module.exports={hisob,boshla,davom,toxtat,holat,ishda:()=>ishda};
