// Ekranni qisqa video qilib yozadi (MediaRecorder). Faqat main jarayon chaqiradi, natija base64 bo'lib qaytadi
window.yozib=async(ms,srcId)=>{let stream;
 try{stream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:12},audio:false})}
 catch(e){stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{mandatory:{chromeMediaSource:'desktop',chromeMediaSourceId:srcId,maxWidth:1280,maxHeight:720,maxFrameRate:12}}})}
 const mt=['video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t))||'video/webm';
 const rec=new MediaRecorder(stream,{mimeType:mt,videoBitsPerSecond:900000}),ch=[];rec.ondataavailable=e=>e.data&&e.data.size&&ch.push(e.data);
 const done=new Promise(r=>rec.onstop=r);rec.start();await new Promise(r=>setTimeout(r,Math.max(2000,Math.min(60000,ms|0))));rec.stop();await done;
 stream.getTracks().forEach(t=>t.stop());
 const buf=new Uint8Array(await new Blob(ch,{type:mt}).arrayBuffer());let s='';for(let i=0;i<buf.length;i+=0x8000)s+=String.fromCharCode.apply(null,buf.subarray(i,i+0x8000));
 return{mt,b64:btoa(s)}};
