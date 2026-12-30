// Robotning ovozlari. jonli: Gemini Live ovozi, edge: zaxira va Telegram ovozi. Ustiga o'z effektimiz qo'shiladi
const L={
 inson:{nom:'Inson, erkak (tekin, internetsiz)',jonli:'Charon',edge:'uz-UZ-SardorNeural',balandlik:'',tezlik:'+2%',oz:{voice:'m1',role:'assistant',manner:'warm'},fx:{ohang:0,qosh:0,xona:0,yorqin:0,past:40},uslub:'Oddiy odamdek, xotirjam va samimiy gapir. Gaplaring qisqa va tugal bo‘lsin.'},
 zaryadboy:{nom:'Zaryadboy (maxsus)',jonli:'Puck',edge:'uz-UZ-SardorNeural',balandlik:'+28Hz',tezlik:'+10%',fx:{ohang:2.6,qosh:.22,xona:.05,yorqin:3,past:130},uslub:'Quvnoq, chaqqon, mehribon kichkina robotdek gapir. Ohanging jonli va kulib turgandek bo‘lsin.'},
 jarvis:{nom:'Jarvis (vazmin)',jonli:'Charon',edge:'uz-UZ-SardorNeural',balandlik:'-14Hz',tezlik:'+2%',fx:{ohang:-1,qosh:.1,xona:.16,yorqin:1.5,past:60},uslub:'Vazmin, ishonchli, aqlli yordamchidek, shoshmasdan gapir.'},
 dost:{nom:'Do‘stona yigit',jonli:'Orus',edge:'uz-UZ-SardorNeural',balandlik:'+0Hz',tezlik:'+7%',fx:{ohang:0,qosh:0,xona:0,yorqin:1,past:80},uslub:'Yaqin do‘stdek samimiy va erkin gapir.'},
 qiz:{nom:'Mayin qiz ovozi',jonli:'Leda',edge:'uz-UZ-MadinaNeural',balandlik:'+6Hz',tezlik:'+6%',fx:{ohang:0,qosh:0,xona:.03,yorqin:1,past:100},uslub:'Mayin, iliq va yengil gapir.'},
 robot:{nom:'Haqiqiy robot',jonli:'Fenrir',edge:'uz-UZ-SardorNeural',balandlik:'+8Hz',tezlik:'+4%',fx:{ohang:1,qosh:.75,xona:.06,yorqin:5,past:190},uslub:'Aniq, ritmik, biroz robotona gapir, lekin tushunarli.'},
 oddiy:{nom:'Oddiy (avvalgisi)',jonli:'',edge:'',balandlik:'',tezlik:'+6%',fx:{ohang:0,qosh:0,xona:0,yorqin:0,past:20},uslub:''}};
let t='inson',s=0;const TAL='Talaffuz: toza o‘zbekcha. o‘, g‘, q, h va x tovushlarini aniq ajrat; turkcha, ruscha yoki inglizcha urg‘u bo‘lmasin. Gaplar qisqa, tabiiy pauza va ohang bilan. Sonlar va qisqartmalarni o‘zbekcha to‘liq o‘qi. IT so‘zlar (git, commit, deploy) o‘zbek dasturchisi aytgandek.';
// Bitta odam ovozi, ohangi vaziyatga qarab: yangilik, hikoya, quvonch, xotirjam tushuntirish, odatda iliq
const OH={iliq:{role:'assistant',manner:'warm'},xotirjam:{role:'assistant_formal',manner:'calm'},dostona:{role:'emotional',manner:'friendly'},hikoya:{role:'narrator',manner:'book'},yangilik:{role:'narrator',manner:'news'}};
function ohang(matn,ish){const x=String(matn).toLowerCase().replace(/[ʻʼ`´'‘’]/g,'‘'),b=x.slice(0,160);
 if(/bir bor ekan|qadim zamonda|(hikoya|ertak)(ni|si)? (aytib|eshit|boshla)/.test(b))return'hikoya';
 if(ish==='get_news'||/(bugungi|so‘nggi|oxirgi|yangi|muhim|asosiy) (\S+ )?(yangilik|xabar)lar/.test(b))return'yangilik';
 if(/uzr|kechir|afsus|xato|ehtiyot|diqqat|xavotir|xafa|charcha|tasdiq|eslatma|og‘ri|yo‘qol/.test(b))return'xotirjam';
 if(/tabrikla|qoyil|barakalla|ajoyib|zo‘r-ku|yutding|uddala|rekord|ofarin|ura[!,]|zo‘r!/.test(b))return'dostona';
 return x.length>420?'hikoya':'iliq'}
module.exports={OH,ohang,ozi(o){return L[t].oz?{voice:L[t].oz.voice,...OH[o]||OH.iliq}:null},L,TAL,tanla(n,o){t=L[n]?n:'inson';s=Math.max(-4,Math.min(4,+o||0))},hozir:()=>({id:t,surish:s,...L[t]}),fx:()=>({...L[t].fx,ohang:L[t].fx.ohang+s}),edge(){const m=/([+-]\d+)Hz/.exec(L[t].balandlik),h=(m?+m[1]:0)+s*9;return{ovoz:L[t].edge,balandlik:(h<0?'':'+')+h+'Hz',tezlik:L[t].tezlik}}};
