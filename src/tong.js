// Tonggi (kunlik) xabar: ob-havo, reja, yangilik
const {load}=require('./config'),reja=require('./reja'),{news}=require('./news'),tools=require('./tools');
const WMO=c=>c===0?'ochiq':c<=2?'biroz bulutli':c===3?'bulutli':c<=48?'tuman':c<=67||c>=80&&c<=82?'yomg‘ir':c<=77||c===85||c===86?'qor':'momaqaldiroq';
async function yig(){const [w,n]=await Promise.all([tools.call('weather',{shahar:load().city},{}).catch(()=>null),Promise.race([news().catch(()=>[]),new Promise(r=>setTimeout(()=>r([]),12000))])]);
 const havo=w&&w.kunlar?{shahar:load().city,hozir:Math.round(w.hozir.temperature_2m),min:Math.round(w.kunlar.temperature_2m_min[0]),max:Math.round(w.kunlar.temperature_2m_max[0]),holat:WMO(w.kunlar.weather_code[0]),yogin:w.kunlar.precipitation_probability_max[0]}:null;
 const gm=require('./gmen'),taqvim=gm.bor()?gm.qisqa(await gm.kunlik().catch(()=>[])):[];return{havo,taqvim,reja:reja.royxat().filter(x=>!x.bajarildi),yangiliklar:n.slice().sort((a,b)=>(b.ball||0)-(a.ball||0)).slice(0,12).map(x=>({sarlavha:x.sarlavha,qisqa:x.qisqa,manba:x.manba}))}}
const gradus=x=>(x<0?'minus '+-x:x)+' daraja';
async function matn(tarjima){const d=await yig(),o=[`Xayrli tong, ${load().name}!`];if(d.havo)o.push(`${d.havo.shahar==='Tashkent'?'Toshkentda':d.havo.shahar+' shahrida'} hozir ${gradus(d.havo.hozir)}, kunduzi ${gradus(d.havo.max)}gacha, ${d.havo.holat}.${d.havo.holat==='qor'?' Issiqroq kiyining.':d.havo.yogin>=50?' Soyabon oling.':''}`);
 if(d.taqvim.length)o.push('Taqvimda: '+d.taqvim.slice(0,8).map(x=>(x.vaqt==='kun bo‘yi'?'':x.vaqt.split('–')[0]+' da ')+x.nomi).join('; ')+'.');
 o.push(d.reja.length?`Bugungi rejangiz: ${d.reja.slice(0,8).map(x=>(x.soat?x.soat+' da ':'')+x.matn).join('; ')}.`:d.taqvim.length?'':'Bugunga reja yozilmagan, aytsangiz qo‘shib qo‘yaman.');
 o.push(require('./yil').eslatma());
 const kp=require('./navbat').korinish(reja.kun());if(kp.length)o.push('Bugun kanalga chiqadi: '+kp.map(x=>x.soat+' da '+x.matn.split('\n')[0].slice(0,70)).join('; ')+'.');
 if(d.yangiliklar.length){const t=await tarjima(d.yangiliklar).catch(()=>null);if(t)o.push('Yangiliklar. '+t)}return o.filter(Boolean).join('\n\n')}
module.exports={yig,matn};
