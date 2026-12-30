// mikrofon: istalgan chastotadan 16 kHz, 60 ms bo'laklar
registerProcessor('mik',class extends AudioWorkletProcessor{constructor(){super();this.k=sampleRate/16000;this.p=0;this.s=0;this.n=0;this.o=new Int16Array(960);this.i=0}
process(q){const a=q[0][0];if(a)for(let j=0;j<a.length;j++){this.s+=a[j];this.n++;this.p++;if(this.p>=this.k){this.p-=this.k;const v=Math.max(-1,Math.min(1,this.s/this.n));this.s=this.n=0;this.o[this.i++]=v*32767;if(this.i===960){const b=this.o.buffer.slice(0);this.port.postMessage(b,[b]);this.i=0}}}return true}});
