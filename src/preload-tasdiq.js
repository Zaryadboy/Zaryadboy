const {contextBridge,ipcRenderer:i}=require('electron');contextBridge.exposeInMainWorld('zbT',{savol:f=>i.on('savol',(_,a)=>f(a)),javob:(id,v,e)=>i.send('tasdiq',id,!!v,!!e)});
