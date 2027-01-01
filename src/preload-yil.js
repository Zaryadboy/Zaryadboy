const {contextBridge,ipcRenderer:i}=require('electron');contextBridge.exposeInMainWorld('zbY',{ol:()=>i.invoke('yil-ol'),ber:(n,v)=>i.invoke('yil-ber',n,v),yangi:f=>i.on('yil',(_,a)=>f(a))});
