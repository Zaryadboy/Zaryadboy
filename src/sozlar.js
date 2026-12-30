// Raqam va belgilarni o'qiladigan so'zga aylantiradi: ovoz modeli raqamni o'qiy olmaydi
const B=['nol','bir','ikki','uch','to‘rt','besh','olti','yetti','sakkiz','to‘qqiz'],O=['','o‘n','yigirma','o‘ttiz','qirq','ellik','oltmish','yetmish','sakson','to‘qson'],K=['','ming','million','milliard','trillion'],OY='yanvar|fevral|mart|aprel|may|iyun|iyul|avgust|sentabr|sentyabr|oktabr|oktyabr|noyabr|dekabr';
function son(n){n=String(n).replace(/^0+(?=\d)/,'');if(n==='0')return'nol';if(n.length>15)return[...n].map(x=>B[+x]).join(' ');const q=[];let k=0;while(n){const p=+n.slice(-3);n=n.slice(0,-3);if(p){const y=p/100|0,o=(p%100)/10|0,b=p%10;q.unshift([y?B[y]+' yuz':'',O[o],b?B[b]:'',K[k]].filter(Boolean).join(' '))}k++}return q.join(' ')}
const tartib=s=>s+(/[aeiou‘]$/.test(s)?'nchi':'inchi');
const KIR={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ц:'s',ч:'ch',ш:'sh',щ:'sh',ъ:'',ы:'i',ь:'',э:'e',ю:'yu',я:'ya',ў:'o‘',ғ:'g‘',қ:'q',ҳ:'h'};
const lotin=t=>String(t).replace(/[\u0400-\u04ff]/g,(c,i,s)=>{const k=c.toLowerCase();let v=KIR[k]??'';if(k==='е'&&!/[\u0400-\u04ff]/.test(s[i-1]||'')||k==='е'&&/[аеёиоуыэюяўъь]/i.test(s[i-1]||''))v='ye';return c===k?v:v.charAt(0).toUpperCase()+v.slice(1)});
function sozlar(t){return lotin(t).replace(/[ʻʼ`´'‘’]/g,(c,i,s)=>/[og]/i.test(s[i-1]||'')?'‘':'’')
 .replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g,'$1').replace(/(\d),(?=\d{3}(?!\d))/g,'$1')
 .replace(/\b(\d{4})-(\d\d)-(\d\d)\b/g,(_,y,m,d)=>`${tartib(son(y))} yil ${tartib(son(d))} ${OY.replace('sentyabr|','').replace('oktyabr|','').split('|')[m-1]||''}`)
 .replace(/\b([01]?\d|2[0-3]):([0-5]\d)\b/g,(_,s,d)=>son(s)+(+d?' '+(d[0]==='0'?'nol ':'')+son(+d):''))
 .replace(/(\d+)\s*[-–]\s*(\d+)(?=\s|[.,!?]|$)/g,(_,a,b)=>`${son(a)} ${son(b)}`)
 .replace(new RegExp(`(\\d+)[- ]?(?=(?:${OY}))`,'gi'),(_,n)=>tartib(son(n))+' ')
 .replace(/(\d+)\s*-\s*(?=\p{L})/gu,(_,n)=>tartib(son(n))+' ')
 .replace(/(\d+)(?=\s+yil(?!dan|lik))/g,(_,n)=>n.length===4?tartib(son(n)):son(n))
 .replace(/([\d.]+)\s*%/g,'$1 foiz').replace(/\$\s*([\d.]+)/g,'$1 dollar').replace(/(\d)\s*°\s*C?/g,'$1 daraja').replace(/(^|\s)[-−](?=\d)/g,'$1minus ').replace(/(^|\s)\+(?=\d)/g,'$1plyus ').replace(/(\d)\s*(km|kg|sm|mm|gb|mb|ml)\b/gi,(_,a,b)=>a+' '+{km:'kilometr',kg:'kilogramm',sm:'santimetr',mm:'millimetr',gb:'gigabayt',mb:'megabayt',ml:'millilitr'}[b.toLowerCase()])
 .replace(/(\d+)\.(\d+)/g,(_,a,b)=>`${son(a)} butun ${tartibKasr(b)}`).replace(/\d+/g,n=>son(n))
 .replace(/&/g,' va ').replace(/\s\/\s?|\//g,' ').replace(/[*_#>|~=<{}\[\]()«»"“”]/g,' ').replace(/\s+/g,' ').replace(/\s+([.,!?:;])/g,'$1').trim()}
const tartibKasr=b=>({1:'o‘ndan',2:'yuzdan',3:'mingdan'}[b.length]?{1:'o‘ndan',2:'yuzdan',3:'mingdan'}[b.length]+' '+son(b):[...b].map(x=>B[+x]).join(' '));
module.exports={sozlar,son,lotin};
