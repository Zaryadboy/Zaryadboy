// Spotify dasturini tugmalar bilan boshqaradi; qo'yilganini oyna nomidan tekshiradi
const {shell}=require('electron'),{desk}=require('./desk');const S=ms=>new Promise(r=>setTimeout(r,ms));
const jim=t=>!t||/^spotify(\s+(free|premium|web player))?$/i.test(t.trim());
const oyna=async()=>{const r=await desk('wins');return(r.list||[]).find(x=>/^spotify$/i.test(x.proc))};
async function oldin(){const w=await oyna();if(!w)return null;for(let i=0;i<4;i++){const f=await desk('fg');if(/^spotify$/i.test(f.proc||''))return w;await desk('focus',{h:w.h});await S(250)}return null}
const keys=async v=>{const f=await desk('fg');if(!/^spotify$/i.test(f.proc||''))throw Error('Spotify oynasi oldinda emas, boshqa oyna bosildi');return desk('keys',{v})};
async function chalyapti(eski,ms=4500){const t=Date.now();while(Date.now()-t<ms){await S(400);const w=await oyna();if(w&&!jim(w.title)&&w.title!==eski)return w.title}return null}
async function qoy(soz){soz=String(soz||'').trim().slice(0,120);let w=await oyna(),yangi=false;
 if(!w){await shell.openExternal('spotify:').catch(()=>{});for(let i=0;i<30&&!w;i++){await S(500);w=await oyna()}if(!w)return{xato:'Spotify dasturi ochilmadi. Noutbukda o‘rnatilganmi? Bo‘lmasa play_youtube bilan qo‘yish mumkin'};yangi=true}
 const eski=w.title;
 if(!soz){if(!jim(eski))return{chalyapti:eski};if(yangi)await S(3500);await desk('keys',{v:[179]});let r=await chalyapti(eski,4000);if(r)return{chalyapti:r};soz="Today's Top Hits"}
 else if(yangi)await S(3500);
 // tez qidiruv: Ctrl+K, nom, keyin qo'yish. Versiyaga qarab Shift+Enter yoki Enter ishlaydi
 for(const v of[[16,13],[13]]){if(!await oldin())return{xato:'Spotify oynasini oldinga chiqara olmadim'};await keys([27]);await S(200);await keys([17,75]);await S(700);await keys([17,65]);await desk('type',{text:soz});await S(2200);await keys(v);const r=await chalyapti(eski);if(r)return{chalyapti:r,soraldi:soz}}
 // sahifasi ochilgan bo'lsa, chalish tugmasi
 if(jim((await oyna())?.title)){await desk('keys',{v:[179]});const r=await chalyapti(eski,3500);if(r)return{chalyapti:r,soraldi:soz}}
 const son=(await oyna())?.title;return{xato:!jim(son)?'Hali ham eskisi chalyapti: '+son:'Topdim, lekin chalinmadi. look_screen bilan ekranni ko‘rib, yashil tugmani click bilan bos'}}
module.exports={qoy,jim};
