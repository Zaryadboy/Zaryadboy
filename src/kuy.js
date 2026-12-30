// Hozir nima chalinayotganini aniqlaydi va havolasini topadi
const {desk}=require('./desk'),{http}=require('./http');let oxirgi=null;
const tek=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
async function top(q){try{const h=await(await http('https://www.youtube.com/results?search_query='+encodeURIComponent(q),{signal:AbortSignal.timeout(9000)})).text();return(h.match(/"videoRenderer":\{"videoId":"([\w-]{11})"/)||[])[1]||null}catch{return null}}
async function nomi(id){try{return(await(await http('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id),{signal:AbortSignal.timeout(6000)})).json()).title||null}catch{return null}}
async function hozir(){const A=require('./spotapi');if(A.bor())try{const t=await A.hozir();if(t)return{nom:t.name,ijrochi:(t.artists||[]).map(x=>x.name).join(', '),joy:'Spotify',chalyapti:true,url:t.external_urls?.spotify}}catch{}const r=await desk('kuy');let l=(r.ok&&r.list||[]).filter(x=>x.title),m=l.find(x=>x.play)||l[0];
 if(m)return{nom:m.title,ijrochi:m.artist||'',joy:/spotify/i.test(m.app)?'Spotify':'brauzer',chalyapti:!!m.play};
 const w=(await desk('wins')).list||[],s=w.find(x=>/^spotify$/i.test(x.proc)&&!require('./spotify').jim(x.title));if(s)return{nom:s.title,ijrochi:'',joy:'Spotify',chalyapti:true};
 const y=w.find(x=>/ - YouTube\b/i.test(x.title));return y?{nom:y.title.replace(/^\(\d+\)\s*/,'').replace(/ - YouTube.*$/i,''),ijrochi:'',joy:'brauzer',chalyapti:true}:null}
async function havola(k){if(k.url)return{url:k.url,aniq:true};const q=[k.ijrochi.replace(/ - Topic$/,''),k.nom].filter(Boolean).join(' ');
 if(k.joy==='brauzer'&&oxirgi){const n=await nomi(oxirgi);if(n&&tek(n)===tek(k.nom))return{url:'https://www.youtube.com/watch?v='+oxirgi,aniq:true}}
 if(k.joy==='Spotify')return{url:'https://open.spotify.com/search/'+encodeURIComponent(q),aniq:false};
 const id=await top(q);if(!id)return{url:'https://www.youtube.com/results?search_query='+encodeURIComponent(q),aniq:false};const n=await nomi(id);return{url:'https://www.youtube.com/watch?v='+id,aniq:!!n&&tek(n)===tek(k.nom)}}
module.exports={top,hozir,havola,eslab:id=>oxirgi=id};
