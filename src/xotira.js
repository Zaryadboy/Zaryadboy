// Zaryadboyning doimiy xotirasi: faqat shu noutbukdagi xotira.json
const fs=require('fs'),path=require('path'),{ROOT}=require('./config'),F=path.join(ROOT,'xotira.json');
const oqi=()=>{try{const a=JSON.parse(fs.readFileSync(F,'utf8'));return Array.isArray(a)?a.filter(x=>typeof x==='string'):[]}catch{return[]}},yoz=a=>fs.writeFileSync(F,JSON.stringify(a,null,1));
const SIR=/parol|password|token|api.?k(ey|alit)|\bpin\b|\d[\d\s-]{11,}\d|AIza|\d{8,}:[\w-]{20,}/i;
module.exports={oqi,
 eslab(m){m=String(m||'').replace(/\s+/g,' ').trim().slice(0,200);if(!m)return{xato:'bo‘sh'};if(SIR.test(m))return{xato:'Parol, kalit va karta raqamini saqlamayman'};const a=oqi().filter(x=>x!==m);a.push(m);yoz(a.slice(-60));return{saqlandi:m}},
 unut(m){const q=String(m||'').toLowerCase().trim();if(!q)return{xato:'nimani?'};const a=oqi(),b=a.filter(x=>!x.toLowerCase().includes(q));yoz(b);return{ochirildi:a.length-b.length}}};
