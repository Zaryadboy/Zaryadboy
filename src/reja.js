// Kunlik reja, eslatmalar va "bir so'z" buyruqlari. Hammasi shu noutbukda
const fs=require('fs'),path=require('path'),{ROOT}=require('./config');
const rd=(f,d)=>{try{return JSON.parse(fs.readFileSync(path.join(ROOT,f),'utf8'))}catch{return d}},wr=(f,v)=>fs.writeFileSync(path.join(ROOT,f),JSON.stringify(v,null,1));
const kun=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,soat=d=>`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
// modelga sanani o'zi hisoblatmaymiz: yil va hafta kunida adashadi
const HK=['yakshanba','dushanba','seshanba','chorshanba','payshanba','juma','shanba'];
const taqvim=(n=new Date())=>{const f=i=>{const d=new Date(n.getFullYear(),n.getMonth(),n.getDate()+i);return HK[d.getDay()]+' = '+kun(d)};return`BUGUN: ${f(0)}, soat ${soat(n)}. KECHA: ${f(-1)}. ERTAGA: ${f(1)}. KEYINGI KUNLAR: ${[2,3,4,5,6,7].map(f).join(', ')}. Sanani faqat shundan ol, o'zing hisoblama`};
const all=()=>{const a=rd('reja.json',[]);return Array.isArray(a)?a:[]};
function qosh(matn,k,s,eslatma,tel){matn=String(matn||'').trim().slice(0,300);if(!matn)return{xato:'matn bo‘sh'};k=k||kun();if(!/^\d{4}-\d\d-\d\d$/.test(k)||isNaN(new Date(k+'T00:00')))return{xato:'kun YYYY-MM-DD bo‘lsin'};if(s&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(s))return{xato:'soat HH:MM bo‘lsin'};const a=all().filter(x=>!(x.kun<kun(new Date(Date.now()-14*864e5))));a.push({matn,kun:k,soat:s||null,...(eslatma?{eslatma:true}:{}),...(tel?{tel:true}:{})});wr('reja.json',a.slice(-300));return{qoshildi:matn,kun:k,soat:s||null}}
const royxat=k=>all().filter(x=>x.kun===(k||kun())&&(!x.eslatma||x.tel)).sort((a,b)=>(a.soat||'99').localeCompare(b.soat||'99')).map(x=>({matn:(x.tel?'📞 Telefon qilaman: ':'')+x.matn,soat:x.soat,bajarildi:!!(x.ok||x.tel&&x.aytildi)}));
function belgila(m,ochir){const q=String(m||'').toLowerCase().trim(),a=all(),i=a.findIndex(x=>!x.ok&&x.kun>=kun()&&q&&x.matn.toLowerCase().includes(q));if(i<0)return{xato:'Rejada topilmadi'};const x=a[i];if(ochir)a.splice(i,1);else x.ok=true;wr('reja.json',a);return{[ochir?'ochirildi':'bajarildi']:x.matn}}
// vaqti kelganlarini bir marta qaytaradi; 12 soatdan eskisi eskirgan
function vaqti(now=new Date()){const a=all(),o=[];for(const x of a)if(x.soat&&!x.ok&&!x.aytildi){const t=new Date(x.kun+'T'+x.soat).getTime();if(t<=now.getTime()){x.aytildi=true;if(now-t<432e5)o.push({matn:x.matn+(now-t>3e5?` (vaqti ${x.soat} edi)`:''),tel:!!x.tel&&now-t<=3e5})}}if(a.some(x=>x.aytildi))wr('reja.json',a);return o}
// belgilangan vaqtda haqiqiy qo'ng'iroq. Kun aytilmasa va soat o'tgan bo'lsa, ertaga
function telqil(a){const now=new Date();let k=a.kun,s=a.soat;if(!s){const m=Number(a.daqiqa);if(!(m>0&&m<=20160))return{xato:'soat HH:MM yoki daqiqa kerak'};const d=new Date(now.getTime()+m*6e4+3e4);k=kun(d);s=soat(d)}s=String(s).padStart(5,'0');if(!k)k=s>soat(now)?kun(now):kun(new Date(now.getTime()+864e5));else if(k+s<=kun(now)+soat(now))return{xato:'Bu vaqt o‘tib ketgan'};const r=qosh(a.sabab||'Siz shu vaqtda telefon qilishimni so‘ragandingiz',k,s,true,true);return r.xato?r:{telefon_qilaman:k+' '+s,izoh:'Noutbuk yoniq bo‘lsa haqiqiy qo‘ng‘iroq, o‘chiq bo‘lsa Telegramga «Zaryadboy chaqiryapti» xabari boradi'}}
function telbekor(s){const a=all(),b=a.filter(x=>!(x.tel&&!x.aytildi&&(!s||x.soat===String(s).padStart(5,'0'))));wr('reja.json',b);return{bekor_qilindi:a.length-b.length}}
const postOldi=()=>Math.max(0,Math.min(60,rd('postqong.json',{}).daq|0)),postOldiQoy=n=>{n=Math.max(0,Math.min(60,Math.round(+n)||0));wr('postqong.json',{daq:n});return n};
const eslat=(ms,t)=>{const d=new Date(Date.now()+ms+30000);return qosh(t,kun(d),soat(d),true)};
const BOR={'dars vaqti':['Ovozni 20 foiz qil','Chrome dasturini och'],'kod vaqti':['VS Code dasturini och','Spotify’da "lofi beats" qo‘y'],'dam olish vaqti':['Spotify’da musiqa qo‘y']};
const buyruqlar=()=>rd('buyruqlar.json',BOR),tek=s=>String(s||'').toLowerCase().replace(/[‘’'`ʻ]/g,'').replace(/\s+/g,' ').trim();
function saqla(n,q){n=tek(n).slice(0,40);q=(Array.isArray(q)?q:[]).map(x=>String(x).trim().slice(0,200)).filter(Boolean).slice(0,12);if(!n||!q.length)return{xato:'nom va qadamlar kerak'};const b=buyruqlar();b[n]=q;wr('buyruqlar.json',b);return{saqlandi:n,qadamlar:q}}
function ol(n){const b=buyruqlar(),k=Object.keys(b).find(x=>tek(x)===tek(n))||Object.keys(b).find(x=>tek(n)&&(tek(x).includes(tek(n))||tek(n).includes(tek(x))));return k?{nom:k,qadamlar:b[k]}:null}
function ochir(n){const b=buyruqlar(),r=ol(n);if(!r)return{xato:'Bunday buyruq yo‘q'};delete b[r.nom];wr('buyruqlar.json',b);return{ochirildi:r.nom}}
// bulut uchun: noutbuk o'chiq paytda eslatiladigan vaqtli rejalar
const keyingi=()=>all().filter(x=>x.soat&&!x.ok&&!x.aytildi).map(x=>({t:new Date(x.kun+'T'+x.soat).getTime(),matn:x.matn})).filter(x=>x.t>Date.now()&&x.t<Date.now()+14*864e5).slice(0,200);
module.exports={taqvim,telqil,telbekor,postOldi,postOldiQoy,keyingi,kun,qosh,royxat,belgila,vaqti,eslat,buyruqlar,saqla,ol,ochir};
