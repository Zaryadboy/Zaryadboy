// Post matni va rasm mazmuni: Claude kaliti qo'yilgan bo'lsa Claude yozadi, bo'lmasa yoki xato bersa Gemini
const {load}=require('./config'),{http,log}=require('./http'),{claude,CXATO}=require('./uslub');let xabar=()=>{},vaqt=0;
const bor=()=>!!load().claude,so=(kalit,sys,matn,ms)=>claude({kalit,model:load().claudeModel,sys,matn,ms,url:process.env.ZB_CL,olish:(u,o)=>http(u,o,false)});
async function yoz(parts,sys,bir,ms=70000){const k=load().claude;if(k)try{return await so(k,sys,parts.map(p=>p.text||'').join('\n'),120000)}catch(e){log('claude',e);if(Date.now()-vaqt>6e5){vaqt=Date.now();xabar(CXATO(e)+', hozircha Gemini bilan ishlayapman.')}}return bir(parts,sys,ms)}
module.exports={bor,yoz,tekshir:k=>so(k,'Qisqa javob ber.','Faqat ok deb yoz',30000),xabarchi:f=>xabar=f,CXATO};
