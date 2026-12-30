let id=null,ochildi=0;const $=x=>document.getElementById(x);
zbT.savol(a=>{id=a.id;ochildi=performance.now();$('s').textContent=a.title;$('t').textContent=a.text;$('t').scrollTop=0;$('l').hidden=!a.eslab;$('e').checked=false;$('i').textContent=(a.strict?'':'"Ha" deb aytsangiz ham bo‘ladi. ')+'Tezkor tugma: Ctrl+Alt+Y, yo‘q: Ctrl+Alt+N'});
// oyna chiqqan zahoti tasodifan bosilib ketmasin
const javob=v=>e=>{if(!e.isTrusted||id===null||performance.now()-ochildi<300)return;const n=id;id=null;zbT.javob(n,v,!!v&&$('e').checked)};
$('y').addEventListener('click',javob(true));$('n').addEventListener('click',javob(false));addEventListener('keydown',e=>{if(e.key==='Escape')javob(false)(e)});
