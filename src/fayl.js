// Kichik ma'lumotlarni noutbukdagi JSON fayllarda saqlash
const fs=require('fs'),path=require('path'),{ROOT}=require('./config');
const rd=(f,d)=>{try{return JSON.parse(fs.readFileSync(path.join(ROOT,f),'utf8'))}catch{return d}};
const wr=(f,v)=>{const p=path.join(ROOT,f);fs.writeFileSync(p+'.yangi',JSON.stringify(v,null,1));fs.renameSync(p+'.yangi',p)};
module.exports={rd,wr};
