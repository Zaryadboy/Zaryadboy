// Quruq va'dani ushlaydi: funksiya chaqirmay turib "rejalashtirdim", "yubordim" desa, modelga qaytariladi
const RX=/(?:^|[^\p{L}])(?:rejalashtir|belgila|yozib qo.y|eslab qol|eslat|qo.ng.iroq qil|telefon qil|yubor|och|yop|qo.y|ko.tar|tushir|pasaytir|oshir|yoq|o.chir|saqla|o.tkaz|qo.sh|olib tashla|bajar|mosla|o.zgartir|yarat|tuzat)\p{L}*(?:dim|dik|yapman|aman|ayman|ildi|landi)(?![\p{L}])/iu;
const TURTKI='(Dastur xabari: sen hozir hech qanday funksiya chaqirmading, demak bu ish BAJARILMADI. Hoziroq mos funksiyani chaqir. Agar u iltimos qilmagan bo‘lsa yoki ish oldinroq haqiqatan bajarilgan bo‘lsa, bu xabar haqida hech narsa dema.)';
// Bir gapni funksiya natijasidan keyin yana aytsa, ikkinchisi tashlanadi. Bir navbat ichidagi takror (ertak naqorati) qoladi
class Takror{constructor(){this.l=[];this.b=0}yangi(){this.l=[];this.b=0}bosqich(){this.b++}
 bor(x){const n=String(x).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');if(n.length<8)return false;const w=k=>new Set(String(k).toLowerCase().replace(/[‘’'`ʻ]/g,'').split(/[^\p{L}\p{N}]+/u).filter(Boolean)),q=w(x);const t=this.l.some(y=>{if(y.b===this.b)return false;if(y.n===n)return true;const e=w(y.x);if(q.size<3)return false;let u=0;for(const z of q)if(e.has(z))u++;return u/Math.max(q.size,e.size)>=.8});if(!t)this.l.push({n,x,b:this.b});return t}}
// natija kelguncha gap aytib bo'lingan bo'lsa, model qayta gapirmasin
const JIM=/^(vocab|remember|note|reading|note_missing|add_plan|set_reminder|call_me|volume|media)$/,jimMi=(nom,args,r,aytdi)=>!!aytdi&&aytdi.trim().length>=20&&!r?.xato&&!r?.rad&&!(nom==='vocab'&&/^(savol|hisob)$/.test(args?.amal))&&!(nom==='volume'&&args?.amal==='bil')&&(nom==='vocab'?JIM.test(nom):JIM.test(nom)&&RX.test(aytdi));
class Vada{constructor(){this.g='';this.yangi=true;this.t0=0;this.i=-1e9;this.b=true}
 u(){const n=Date.now(),e=n-(this.son||0)>2500;this.son=n;if(this.yangi||e){this.yangi=false;this.b=false;this.g='';this.t0=Date.now()}}m(t){this.g+=t}ish(){this.i=Date.now()}
 t(){const g=this.g;this.g='';this.yangi=true;if(this.b||this.i>this.t0-4000||/\?\s*$/.test(g)||!RX.test(g)&&!/bundan (buyon|keyin)/i.test(g))return false;this.b=true;return true}}
if(typeof module!=='undefined')module.exports={Takror,jimMi,Vada,TURTKI,RX};
