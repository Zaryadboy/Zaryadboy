// Kanalning ochiq sahifasidan (t.me/s/...) postlarni ajratadi. Noutbuk va bulut bir xil ishlatadi
const ent=s=>s.replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Math.min(0x10ffff,+n))).replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');
const son=s=>{const m=/([\d.,]+)\s*([KM])?/i.exec(String(s||''));return m?Math.round(parseFloat(m[1].replace(',','.'))*({K:1e3,M:1e6}[(m[2]||'').toUpperCase()]||1)):0};
function ajrat(h){const o=[];for(const b of String(h).split(/<div class="tgme_widget_message_wrap/).slice(1)){const id=+(/data-post="[^"/]+\/(\d+)"/.exec(b)||[])[1];if(!id)continue;const x=(/class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/.exec(b)||[])[1]||'',matn=ent(x.replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'')).trim(),t=Date.parse((/<time[^>]*datetime="([^"]+)"/.exec(b)||[])[1]||'');o.push({id,matn,korish:son((/tgme_widget_message_views">([^<]*)</.exec(b)||[])[1]),t:t||0,rasm:/tgme_widget_message_photo_wrap/.test(b)})}return o}
const sarlavha=p=>p.matn.split('\n').map(x=>x.trim()).find(x=>/\p{L}/u.test(x))?.slice(0,110)||'';
module.exports={ajrat,sarlavha};
