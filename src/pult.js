// Telegram pult: AI ishlatmaydi, shuning uchun darrov bajaradi va limit yemaydi
const QATOR=[['⏮','⏯','⏭'],['🔉','🔇','🔊'],['📸 Ekran','🔒 Qulfla','📋 Rejam'],['📮 Navbat','🇯🇵 Mashq','🔋 Holat']],HAMMA=new Set(QATOR.flat());
const klaviatura={keyboard:QATOR.map(q=>q.map(text=>({text}))),resize_keyboard:true,is_persistent:true,input_field_placeholder:'Buyruq yozing yoki ovoz yuboring'};
const SOZ={pauza:'⏯',davom:'⏯',keyingi:'⏭',keyingisi:'⏭',oldingi:'⏮',oldingisi:'⏮'};
function tani(t){t=String(t||'').trim();if(HAMMA.has(t))return[t];const s=t.toLowerCase().replace(/[.!]$/,'');if(SOZ[s])return[SOZ[s],s];const m=/^ovoz(?:ni)?\s+(\d{1,3})(?:\s*(?:%|foiz)?(?:\s*qil)?)?$/.exec(s);return m&&+m[1]<=100?['ovoz',+m[1]]:null}
async function bajar([k,x],c){const {desk}=require('./desk'),tools=require('./tools'),T=async(n,a)=>{const r=await tools.call(n,a,c);if(r.xato)throw Error(r.xato);return r},vol=async f=>{const h=await desk('vol');if(!h.ok)throw Error(h.err);const r=await desk('vol',f(h));if(!r.ok)throw Error(r.err);return r.mute?'🔇 Ovoz o‘chiq':`🔊 ${r.vol}%`};
 switch(k){case'⏮':case'⏭':{const r=await T('media',{amal:k==='⏭'?'keyingi':'oldingi'});return'🎵 '+(r.chalyapti||'O‘tkazdim')}
 case'⏯':{const a=x||((await desk('kuy')).list||[]).some(y=>y.play)?(x==='davom'?'davom':'pauza'):'davom',r=await T('media',{amal:a});return a==='pauza'?'⏸ '+(r.toxtadi===true?'To‘xtadi':r.toxtadi||'To‘xtadi'):'▶️ '+(r.chalyapti||'Davom etyapti')}
 case'🔉':return vol(h=>({set:Math.max(0,h.vol-10)}));case'🔊':return vol(h=>({set:Math.min(100,h.vol+10)}));case'🔇':return vol(h=>({mute:!h.mute}));case'ovoz':return vol(()=>({set:x}));
 case'📸 Ekran':await T('send_to_phone',{nima:'ekran'});return null;case'🔒 Qulfla':await T('laptop',{amal:'qulfla'});return'🔒 Qulflandi';
 case'🔋 Holat':{const r=await T('laptop',{amal:'holat'});return[`🔋 Batareya: ${r.batareya||'?'}${r.quvvatga_ulangan?' (quvvatda)':''}`,`⚙️ Protsessor: ${r.protsessor_band}, xotira: ${r.ram_band}`,r.disk_bosh_gb!=null?`💾 Disk: ${r.disk_bosh_gb} GB bo‘sh`:'',r.ovoz?`🔊 Ovoz: ${r.ovoz}`:'',r.chalinyapti&&r.chalinyapti!=='yo‘q'?`🎵 ${r.chalinyapti}`:''].filter(Boolean).join('\n')}
 case'📋 Rejam':{const r=await T('list_plans',{}),o=[...r.reja.map(y=>`${y.bajarildi?'✅':'▫️'} ${y.soat?y.soat+' ':''}${y.matn}`),...r.kanal_postlari.map(y=>`📮 ${y.soat} ${y.matn.split('\n')[0].slice(0,70)}`),...r.jadval.map(y=>`🔁 ${y.soat} ${y.ish.slice(0,70)}`)];return o.length?'📋 Bugun:\n\n'+o.join('\n'):'📋 Bugunga reja yo‘q.'}
 case'📮 Navbat':{const l=require('./navbat').korinish();return l.length?'📮 Navbatdagi postlar:\n\n'+l.map(y=>`${y.raqam}. ${y.kun} ${y.soat}${y.rasm?' 🖼':''}\n   ${y.matn.split('\n')[0].slice(0,80)}`).join('\n'):'📮 Navbat bo‘sh.'}
 case'🇯🇵 Mashq':await require('./dars').test(c.phone,require('./lugat').savol(10));return null}}
module.exports={tani,bajar,klaviatura,HAMMA};
