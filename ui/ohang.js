// Ovoz balandligini tezligini o'zgartirmay suradi: o'qish nuqtasi tezroq/sekinroq yuradi, bo'shliq qolganda eng o'xshash joyga silliq ulanadi
class Ohang extends AudioWorkletProcessor{constructor(){super();this.N=16384;this.b=new Float32Array(this.N);this.w=0;this.r=0;this.k=1;this.f=null;this.jim=0;this.port.onmessage=e=>{const k=Math.pow(2,(+e.data||0)/12);this.k=Math.min(1.7,Math.max(.6,k))}}
 at(p){const m=this.N-1,i=Math.floor(p),a=this.b[i&m],c=this.b[(i+1)&m];return a+(c-a)*(p-i)}
 // p atrofidagi parchaga eng o'xshash siljish (ovoz davriga teng chiqadi)
 izla(p,a,z){const s=sampleRate/24000,W=Math.round(260*s);let best=a,q=-1e9;for(let l=a;l<=z;l+=2){let c=0,e=1e-6,g=1e-6;for(let i=0;i<W;i+=3){const x=this.at(p+i-W/2),y=this.at(p+l+i-W/2);c+=x*y;e+=x*x;g+=y*y}const v=c/Math.sqrt(e*g);if(v>q){q=v;best=l}}return best}
 process(I,O){const x=I[0][0],o=O[0][0],n=o.length,m=this.N-1,s=sampleRate/24000;let g=0;if(x)for(const v of x)g+=Math.abs(v);if(g<1e-5)this.jim+=n;else this.jim=0;
  if(this.k===1){if(x)o.set(x);return true}
  const MIN=Math.round(520*s),MAX=Math.round(1500*s),F=Math.round(170*s);if(this.jim>sampleRate*.3&&!this.f){this.r=this.w-Math.round(900*s);o.fill(0);for(let i=0;i<n;i++)this.b[this.w++&m]=x?x[i]:0;this.r+=n;return true}
  for(let i=0;i<n;i++)this.b[(this.w+i)&m]=x?x[i]:0;this.w+=n;
  for(let i=0;i<n;i++){const d=this.w-this.r;if(!this.f&&(this.k>1&&d<MIN||this.k<1&&d>MAX)){const L=this.k>1?-this.izla2(this.r,Math.round(70*s),Math.round(420*s)):this.izla(this.r,Math.round(70*s),Math.round(420*s));this.f={r:this.r+L,i:0}}
   let v=this.at(this.r);if(this.f){const q=this.f.i/F,h=.5-.5*Math.cos(Math.PI*q);v=v*(1-h)+this.at(this.f.r)*h;this.f.r+=this.k;if(++this.f.i>=F){this.r=this.f.r-this.k;this.f=null}}
   o[i]=v;this.r+=this.k}
  return true}
 izla2(p,a,z){const s=sampleRate/24000,W=Math.round(260*s);let best=a,q=-1e9;for(let l=a;l<=z;l+=2){let c=0,e=1e-6,g=1e-6;for(let i=0;i<W;i+=3){const x=this.at(p+i-W/2),y=this.at(p-l+i-W/2);c+=x*y;e+=x*x;g+=y*y}const v=c/Math.sqrt(e*g);if(v>q){q=v;best=l}}return best}}
registerProcessor('ohang',Ohang);
