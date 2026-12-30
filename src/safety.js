// Nimaga tegish mumkin, nimaga mumkin emas. Buni AI emas, shu kod hal qiladi.
const path=require('path'),os=require('os'),fs=require('fs');
const HOME=fs.realpathSync(os.homedir());
const BLOCK_DIR=/^(\.|appdata$|application data$|local settings$)/i;                  // yashirin papkalar va dastur ma'lumotlari
const BLOCK_FILE=/(^\.env|\.pem$|\.key$|\.kdbx$|\.p12$|\.pfx$|id_rsa|id_ed25519|parol|password|passwd|credential|secret|token|seed.?phrase)/i;
const RUNNABLE=/\.(exe|bat|cmd|com|ps1|psm1|vbs|vbe|js|jse|mjs|cjs|wsf|wsh|hta|msi|msp|scr|lnk|url|reg|jar|pif|cpl|appref-ms|application|py|pyw|sh)$/i;
function realish(p){let cur=path.resolve(p),tail=[];for(;;){try{return path.join(fs.realpathSync(cur),...tail)}catch{const up=path.dirname(cur);if(up===cur)return path.resolve(p);tail.unshift(path.basename(cur));cur=up}}}
function safe(p){
  if(typeof p!=='string'||!p.trim())throw Error('Yo‘l ko‘rsatilmagan');
  p=p.trim().replace(/^~(?=[\\/]|$)/,HOME);
  const r=realish(path.isAbsolute(p)?p:path.join(HOME,p)),rel=path.relative(HOME,r);
  if(rel.startsWith('..')||path.isAbsolute(rel))throw Error('Bu joy sizning papkalaringizdan tashqarida');
  const parts=rel.split(/[\\/]/).filter(Boolean);
  if(parts.some((x,i)=>BLOCK_DIR.test(x)||(i===parts.length-1&&BLOCK_FILE.test(x))))throw Error('Bu himoyalangan joy, unga tegmayman');
  return r}
const hidden=n=>BLOCK_DIR.test(n)||BLOCK_FILE.test(n);
module.exports={HOME,safe,hidden,RUNNABLE};
