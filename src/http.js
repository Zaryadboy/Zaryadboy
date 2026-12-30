// Internetga brauzer (Chromium) yo'li bilan chiqadi: Windows proksi, VPN va sertifikatlarini hisobga oladi
const {net}=require('electron'),fs=require('fs'),path=require('path'),{ROOT}=require('./config');
try{require('net').setDefaultAutoSelectFamilyAttemptTimeout(4000)}catch{}            // sekin internetda Node ulanishni erta tashlab yubormasin
const why=e=>e?.cause?.code||e?.code||(String(e?.message).match(/ERR_[A-Z_]+/)||[])[0]||e?.name||'NOMALUM';
function log(where,e){try{const f=path.join(ROOT,'xato.log');if(fs.existsSync(f)&&fs.statSync(f).size>200000)fs.rmSync(f);fs.appendFileSync(f,`${new Date().toISOString()} ${where} ${e?.status||''} ${why(e)} ${String(e?.message||e).replace(/(bot)?\d{6,}:[\w-]{20,}|AIza[\w-]+|sk-ant-[\w-]+|AQ\.[\w.-]+/g,'***').slice(0,300)}\n`)}catch{}}
async function http(url,opt={},retry=true){try{return await net.fetch(url,opt)}catch(e){const host=new URL(url).host;log('chromium '+host,e);if(!retry||opt.signal?.aborted)throw e;try{return await fetch(url,opt)}catch(e2){log('node '+host,e2);e2.net=why(e);throw e2}}}
module.exports={http,log,why};
