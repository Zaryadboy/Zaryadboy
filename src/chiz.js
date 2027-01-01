// Ekran ustiga ramka va raqam chizadi. Oyna shaffof, sichqoncha undan o'tib ketadi, o'zi yo'qoladi
const {BrowserWindow,screen}=require('electron');let w=null,t=null,tayyor=null;
function oyna(){const b=screen.getPrimaryDisplay().bounds;if(w&&!w.isDestroyed()){w.setBounds(b);return w}
 w=new BrowserWindow({...b,show:false,frame:false,transparent:true,focusable:false,resizable:false,movable:false,skipTaskbar:true,hasShadow:false,alwaysOnTop:true,enableLargerThanScreen:true,title:'Zaryadboy: ko‘rsatkich',webPreferences:{contextIsolation:true,sandbox:true,nodeIntegration:false}});
 w.setIgnoreMouseEvents(true);w.setAlwaysOnTop(true,'screen-saver');w.webContents.setWindowOpenHandler(()=>({action:'deny'}));w.webContents.on('will-navigate',e=>e.preventDefault());w.on('closed',()=>{w=null});tayyor=w.loadURL('app://zb/chiz.html');return w}
async function korsat(tur,l,ms){const q=oyna();await tayyor;if(q.isDestroyed())return;await q.webContents.executeJavaScript(`chiz(${JSON.stringify(tur)},${JSON.stringify(l).replace(/\u2028|\u2029/g,' ')})`);q.setBounds(screen.getPrimaryDisplay().bounds);q.showInactive();q.setAlwaysOnTop(true,'screen-saver');clearTimeout(t);t=setTimeout(yop,ms)}
function yop(){clearTimeout(t);if(w&&!w.isDestroyed())w.hide()}
module.exports={ramka:(l,ms)=>korsat('ramka',l,ms),raqam:(l,ms)=>korsat('raqam',l,ms),yop};
