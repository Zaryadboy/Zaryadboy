// Hozir nima chalinayotgan bo'lsa (YouTube, Spotify, boshqa), aynan o'shani boshqaradi va natijani tekshiradi
const {desk}=require('./desk'),spot=require('./spotapi');const S=ms=>new Promise(r=>setTimeout(r,ms)),sp=x=>/spotify/i.test(x.app||''),nom=x=>[x.artist,x.title].filter(Boolean).join(' — ')||'musiqa',kalit=x=>x.app+'|'+x.title;
let oxirgi=null;const holat=async()=>{const r=await desk('kuy');return r.ok?(r.list||[]).filter(x=>x.title||x.play):null};
const api=async(a,c)=>{if(!spot.bor())return null;try{return await spot.bajar({amal:a},c)}catch(e){return{xato:e.message}}};
const spChal=async()=>{const r=await api('nima');return r&&r.chalyapti?r:null};
// boshqa narsa qo'yilganda eskisi ustma-ust chalinmasin
async function jim(spotifyQolsin){try{const l=(await holat())||[];for(const x of l)if(x.play&&!(spotifyQolsin&&sp(x)))await desk('media',{act:'pause',app:x.app})}catch{}}
async function pauza(){let l=await holat();if(!l){const s=await spChal();if(s)return{...await api('toxtat'),nima:s.nomi};await desk('keys',{v:[179]});return{yuborildi:true,izoh:'Pauza tugmasini bosdim, tekshira olmadim'}}
 let p=l.filter(x=>x.play);if(!p.length){const s=await spChal();if(s)return{...await api('toxtat'),nima:s.nomi,qurilma:s.qurilma};return{xato:'Hozir hech narsa chalinmayapti'}}
 oxirgi=p[0].app;for(let u=0;u<2;u++){for(const x of p)await desk('media',{act:'pause',app:x.app});await S(600);const q=((await holat())||[]).filter(x=>x.play);if(!q.length)return{toxtadi:p.map(nom)};p=q}
 if(p.some(sp)&&spot.bor()){await api('toxtat');await S(500);p=((await holat())||[]).filter(x=>x.play);if(!p.length)return{toxtadi:true}}
 if(p.length===1){await desk('keys',{v:[179]});await S(700);if(!((await holat())||[]).some(x=>x.play))return{toxtadi:nom(p[0])}}return{xato:'To‘xtata olmadim: '+p.map(nom).join('; ')}}
async function davom(){const l=await holat();if(!l){await desk('keys',{v:[179]});return{yuborildi:true}}if(l.some(x=>x.play))return{chalyapti:nom(l.find(x=>x.play))};const x=l.find(y=>y.app===oxirgi)||l[0];
 if(x){await desk('media',{act:'play',app:x.app});await S(900);const q=((await holat())||[]).find(y=>y.play);if(q)return{chalyapti:nom(q)}}return await api('davom')||{xato:'Davom ettiradigan narsa yo‘q. Nima qo‘yishni ayting'}}
async function otish(oldga){const act=oldga?'next':'prev',l=(await holat())||[],x=l.find(y=>y.play)||l.find(y=>y.app===oxirgi)||l[0];if(!x||sp(x)&&spot.bor()){const r=await api(oldga?'keyingi':'oldingi');if(r)return r;if(!x){await desk('keys',{v:[oldga?176:177]});return{yuborildi:true}}}
 const eski=kalit(x),kut=async n=>{for(let i=0;i<n;i++){await S(500);const y=((await holat())||[]).find(z=>z.app===x.app);if(y&&y.title&&kalit(y)!==eski)return y}return null};
 await desk('media',{act,app:x.app});let y=await kut(4);if(y)return{chalyapti:nom(y)};
 // YouTube odatda "keyingi" tugmasini faqat o'z sahifasida tushunadi: Shift+N / Shift+P
 const w=((await desk('wins')).list||[]).find(z=>/ - YouTube\b/i.test(z.title));if(w&&!sp(x)){for(let i=0;i<4&&!/YouTube/i.test((await desk('fg')).title||'');i++){await desk('focus',{h:w.h});await S(250)}if(/YouTube/i.test((await desk('fg')).title||'')){await desk('keys',{v:[16,oldga?78:80]});y=await kut(10);if(y)return{chalyapti:nom(y)}}}
 return{xato:(oldga?'Keyingisiga':'Oldingisiga')+' o‘tkaza olmadim: '+nom(x)+'. Boshqa qo‘shiq nomini so‘ra yoki o‘zing mosini play_youtube/spotify bilan qo‘y'}}
async function bajar(a,c){const f={pauza,davom,keyingi:()=>otish(true),oldingi:()=>otish(false)}[a];return f?f():{xato:'noma‘lum amal'}}
module.exports={bajar,jim};
