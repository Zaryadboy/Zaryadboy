const $=x=>document.getElementById(x),B=['forma','kod','parol2','salom','tayyor','gap'];let uzT=0;
function chiz(a){const h=a.h==='ulandi'?'salom':a.h;for(const b of B)$(b).hidden=b!==h;for(const n of document.querySelectorAll('.nom'))n.textContent=a.nom+(a.user?` (@${a.user})`:'');$('uz').hidden=!a.bor;const kut=h==='ornatish';$('x').className=kut||h==='tayyor'&&!a.x?'o':'';$('x').textContent=a.x?a.x+(kut?'…':''):h==='uzildi'?'Hozir ulanmagan, qayta ulanyapman…':'';if(h==='kod')$('k').focus();if(h==='parol2')$('r').focus();if(h!=='forma'&&!kut&&h!=='kod')for(const i of['h','p'])$(i).value='';if(h!=='kod')$('k').value='';if(h!=='parol2')$('r').value=''}
zbQ.holat(chiz);zbQ.bosh().then(chiz);
$('sayt').onclick=()=>zbQ.ber('sayt');$('f1').onsubmit=e=>{e.preventDefault();zbQ.ber('ula',{api_id:$('a').value,api_hash:$('h').value,tel:$('t').value,pin:$('p').value})};
$('kod').onsubmit=e=>{e.preventDefault();if($('k').value.trim())zbQ.ber('kod',$('k').value)};$('parol2').onsubmit=e=>{e.preventDefault();if($('r').value)zbQ.ber('parol2',$('r').value)};
$('s').onclick=()=>zbQ.ber('qil');$('q').onclick=()=>zbQ.ber('qoy');
$('u').onclick=()=>{if(performance.now()-uzT<4000&&uzT){uzT=0;$('u').textContent='Akkauntni uzish';zbQ.ber('uz')}else{uzT=performance.now();$('u').textContent='Ishonchingiz komilmi? Yana bosing'}};
