// Ovozni internetga yuborishdan oldin siqadi va jim joylarini kesadi
const L=require('./vendor/lame.js'),Enc=L.Mp3Encoder||L.default?.Mp3Encoder;
function compress(b64){const b=Buffer.from(b64,'base64');if(b.toString('latin1',0,4)!=='RIFF')throw Error('wav emas');const sr=b.readUInt32LE(24),n=(b.length-44)>>1;let s=new Int16Array(n);for(let i=0;i<n;i++)s[i]=b.readInt16LE(44+i*2);
 const w=sr/50|0,e=[];for(let i=0;i+w<=n;i+=w){let q=0;for(let j=i;j<i+w;j++)q+=s[j]*s[j];e.push(Math.sqrt(q/w))}const pk=Math.max(0,...e),th=Math.max(120,pk*.06),a=e.findIndex(x=>x>th);let z=e.length-1;while(z>a&&e[z]<=th)z--;if(a>=0)s=s.slice(Math.max(0,(a-15)*w),Math.min(n,(z+20)*w));
 const enc=new Enc(1,sr,32),out=[];for(let i=0;i<s.length;i+=1152){const m=enc.encodeBuffer(s.subarray(i,i+1152));if(m.length)out.push(Buffer.from(m))}const f=enc.flush();if(f.length)out.push(Buffer.from(f));return{data:Buffer.concat(out).toString('base64'),sec:+(s.length/sr).toFixed(1)}}
module.exports={compress};
