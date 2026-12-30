const {contextBridge,ipcRenderer:i}=require('electron');contextBridge.exposeInMainWorld('zbQ',{holat:f=>i.on('q-holat',(_,a)=>f(a)),bosh:()=>i.invoke('q-bosh'),ber:(n,v)=>i.send('q-ber',n,v)});
