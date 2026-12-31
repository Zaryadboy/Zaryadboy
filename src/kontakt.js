// Kontaktlar: telefondan yuborilgan .vcf yoki Telegramda ulashilgan kontakt. Faqat shu noutbukda, kontaktlar.json da turadi. Raqam AI ga berilmaydi
const {rd,wr}=require('./fayl');const F='kontaktlar.json';
const KIR={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ц:'s',ч:'ch',ш:'sh',щ:'sh',ъ:'',ы:'i',ь:'',э:'e',ю:'yu',я:'ya',ў:'o',қ:'q',ғ:'g',ҳ:'h'};
// eshitishda ko'p almashadigan tovushlar bir xil qilinadi: x/h, q/k, w/v
const tek=s=>String(s||'').toLowerCase().replace(/[а-яёўқғҳ]/g,c=>KIR[c]??c).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[‘’'`ʻʼ]/g,'').replace(/x/g,'h').replace(/q/g,'k').replace(/w/g,'v').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const QOSH=/(ning|dan|ga|ka|ni|da)$/;
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
const soz=(q,w)=>{if(q===w)return 1;const k=q.replace(QOSH,'');if(k.length>=3&&k===w)return .98;if(q.length>=4&&w.startsWith(q)||k.length>=4&&w.startsWith(k))return .8;const n=Math.min(k.length,w.length),d=Math.min(lev(q,w),lev(k,w));return n>=4&&d<=1?.75:n>=7&&d<=2?.65:0};
const ball=(so,nom)=>{const q=tek(so).split(' ').filter(Boolean),w=tek(nom).split(' ').filter(Boolean);if(!q.length||!w.length)return 0;let s=0;for(const x of q){const m=Math.max(...w.map(y=>soz(x,y)));if(!m)return 0;s+=m}return s/q.length-.02*Math.max(0,w.length-q.length)};
// oila a'zolari: kontaktda qanday saqlangan bo'lsa ham topiladi
const OILA=[/^(ona|onam|onajon|onajonim|oyi|oyim|oyijon|oyijonim|aya|ayam|ayajon|mama|mamam|mamajon)$/,/^(ota|otam|otajon|otajonim|dada|dadam|dadajon|dadajonim|ada|adam|adajon|papa|papam)$/];
const HURMAT=/\s+(aka|opa|uka|singil|domla|ustoz)(ning|dan|ga|ka|ni)?$/i;
function top(so){const l=rd(F,[]);let r=[];for(const q of[so,String(so).replace(HURMAT,'')]){r=l.map(x=>({...x,b:ball(q,x.nom)})).filter(x=>x.b>=.6).sort((a,b)=>b.b-a.b);if(r.length)break}
 if(!r.length){const o=tek(so).replace(QOSH,''),g=OILA.find(g=>g.test(o));if(g)r=l.filter(x=>g.test(tek(x.nom))).map(x=>({...x,b:.7}))}
 if(!r.length)return[];const bir=r.filter(x=>tek(x.nom)===tek(so)||tek(x.nom)===tek(so).replace(QOSH,''));if(bir.length===1)return bir;return r.filter(x=>x.b>=r[0].b-.12).slice(0,6)}
const raqam=t=>{let d=String(t||'').replace(/[^\d+]/g,'').replace(/^\+/,'').replace(/^00/,'');if(/^\d{9}$/.test(d))d='998'+d;return/^\d{10,15}$/.test(d)?d:''};
function qosh(yangi){const l=rd(F,[]);let n=0;for(const x of yangi){const nom=String(x.nom||'').trim().slice(0,80),tel=raqam(x.tel),user=/^@?(\w{4,32})$/.exec(String(x.user||''))?.[1]||'';if(!nom||!tel&&!user)continue;const e=l.find(y=>tel&&y.tel===tel||user&&y.user===user||!tel&&tek(y.nom)===tek(nom));if(e){e.nom=nom;if(tel)e.tel=tel;if(user)e.user=user}else l.push({nom,...(tel?{tel}:{}),...(user?{user}:{})});n++}wr(F,l.slice(0,10000));return{qoshildi:n,jami:l.length}}
const qp=s=>Buffer.from(s.replace(/=\r?\n/g,'').replace(/=([0-9A-F]{2})/gi,(_,h)=>String.fromCharCode(parseInt(h,16))),'latin1').toString('utf8');
function vcf(b){let t=Buffer.isBuffer(b)?b.toString('utf8'):String(b);t=t.replace(/=\r?\n(?==|[0-9A-Za-z;])/g,'').replace(/\r?\n[ \t]/g,'');const o=[];for(const k of t.split(/BEGIN:VCARD/i).slice(1)){let nom='',n='',tel=[];for(const q of k.split(/\r?\n/)){const i=q.indexOf(':');if(i<0)continue;const bosh=q.slice(0,i).toUpperCase(),kal=bosh.replace(/^ITEM\d+\./,'').split(';')[0];let v=q.slice(i+1).trim();if(/QUOTED-PRINTABLE/.test(bosh))v=qp(v);v=v.replace(/\\([,;\\])/g,'$1');if(kal==='FN')nom=v;else if(kal==='N'){const p=v.split(';');n=[p[1],p[2],p[0]].filter(Boolean).join(' ')}else if(kal==='TEL'){const r=raqam(v.replace(/^tel:/i,''));if(r)tel.push([/CELL|MOBILE/.test(bosh)?1:0,r])}}
 tel.sort((a,b)=>b[0]-a[0]);if((nom||n)&&tel.length)o.push({nom:(nom||n).trim(),tel:tel[0][1]})}return o}
const soni=()=>rd(F,[]).length;
module.exports={top,qosh,vcf,soni,tek,raqam};
