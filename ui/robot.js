(()=>{
// Zaryadboyning ko'rinishi: stikerlardagi robotning o'zi
const T=Math.PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min;
const INK='#101828',BLUE='#2952F5',BG='#EAF0FA',YEL='#FFBD2E',GRN='#0FA06E',RED='#E84855',SLT='#5C6E91',CY='#6EE1FF',PINK='#FF8CB4',DK='#142A96',GD='#C8820A';
const cl=t=>max(0,min(1,t)),sm=t=>{t=cl(t);return t*t*t*(t*(6*t-15)+10)},P=(d,f,s='')=>`<path d="${d}" fill="${f}" ${s} />`,C=(x,y,r,f,s='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s} />`;
const L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G=(x,y,r,s,i)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${i}</g>`;
const star=(x,y,r,f,n=4,k=.34,a=0)=>{let d='';for(let i=0;i<2*n;i++){const q=i%2?r*k:r,b=a+i*Math.PI/n;d+=(i?'L':'M')+(x+q*sin(b)).toFixed(1)+' '+(y-q*cos(b)).toFixed(1)}return P(d+'z',f)};
function hand(t,x,y,a){const o=`stroke="${GD}" stroke-width="4"`;
 if(t=='open')return G(x,y,a,1,[-34,-11,11,34].map(q=>L(`M0 0L${15*sin(q/57)} ${-19*cos(q/57)}`,GD,13)).join('')+L('M0 2L-17 -2',GD,13)+[-34,-11,11,34].map(q=>L(`M0 0L${15*sin(q/57)} ${-19*cos(q/57)}`,YEL,8)).join('')+L('M0 2L-17 -2',YEL,8)+C(0,0,12,YEL));
 if(t=='thumb')return G(x,y,a,1,L('M-3 -4L-5 -23',GD,16)+L('M-3 -4L-5 -23',YEL,10)+`<rect x=-14 y=-11 width=28 height=25 rx=10 fill="${YEL}" ${o}/>`+L('M4 -2H11M4 5H11',GD,3));
 return C(x,y,12,YEL,o)}
function arm(sx,sy,hx,hy,b,t,a=0){let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy),l=43;if(d>84){hx=sx+dx*84/d;hy=sy+dy*84/d;d=84;dx=hx-sx;dy=hy-sy}const h=Math.sqrt(max(0,l*l-d*d/4)),ex=sx+dx/2-dy/d*h*b,ey=sy+dy/2+dx/d*h*b;return{line:L(`M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}`,DK,19)+L(`M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}`,'#7C98FF',11),hand:hand(t,hx,hy,a)}}
function face(o){const e=o.eyes||'ok',l=o.look||0,tn=o.turn||0,k=1;let s='';const X=x=>x+l+tn;
 for(const q of[-1,1]){const x=X(q*22),y=-64;
  if(e=='happy'||e=='wink'&&q>0)s+=L(`M${x-12} ${y+5}Q${x} ${y-15} ${x+12} ${y+5}`,CY,7);
  else if(e=='sleep')s+=L(`M${x-12} ${y-1}Q${x} ${y+11} ${x+12} ${y-1}`,CY,6);
  else if(e=='sad')s+=`<ellipse cx="${x}" cy="${y+2}" rx=9 ry=11 fill="${CY}"/>`+C(x+3,y-2,3,'#fff')+L(`M${x-13} ${y-13-q*5}L${x+13} ${y-13+q*5}`,CY,5);
  else if(e=='tired')s+=P(`M${x-11} ${y}h22a11 10 0 0 1-22 0z`,CY)+L(`M${x-13} ${y-1}h26`,CY,5);
  else if(e=='x')s+=L(`M${x-8} ${y-8}l16 16M${x+8} ${y-8}l-16 16`,CY,6);
  else if(e=='big'){const r=o.er||15;s+=C(x,y,r,CY)+C(x,y,r*.45,INK)+C(x+r*.3,y-r*.35,r*.22,'#fff')}
  else s+=`<ellipse cx="${x}" cy="${y}" rx=9 ry="${12*(o.blink??1)}" fill="${CY}"/>`+C(x+3,y-5,3,'#fff')}
 const m=o.mouth||'smile',x=X(0),y=-40;
 if(m=='smile')s+=L(`M${x-11} ${y-3}Q${x} ${y+8} ${x+11} ${y-3}`,CY,5);if(m=='open')s+=P(`M${x-17} ${y-6}h34a17 ${15*(o.talk??1)} 0 0 1-34 0z`,'#fff')+P(`M${x-9} ${y+1}h18a9 ${8*(o.talk??1)} 0 0 1-18 0z`,RED);if(m=='sad')s+=L(`M${x-10} ${y+4}Q${x} ${y-6} ${x+10} ${y+4}`,CY,5);if(m=='o')s+=`<ellipse cx="${x}" cy="${y}" rx=7 ry="${o.talk??9}" fill="#fff"/>`;if(m=='flat')s+=L(`M${x-9} ${y}h18`,CY,5);return s}
// whole robot, origin at the belly
function bot(o){const A=o.A||[-58,40],B=o.B||[58,40],l=arm(-36,4,A[0],A[1],A[2]??1,A[3]||'',A[4]||0),r=arm(36,4,B[0],B[1],B[2]??-1,B[3]||'',B[4]||0),lk=o.leg||0;
 const legs=[-1,1].map(q=>{const f=q*lk;return L(`M${q*17} 48L${q*18+f*.4} ${72-max(0,f)}`,DK,17)+`<rect x="${q*20-17+f*.4}" y="${70-max(0,f)}" width=34 height=17 rx=8 fill="${YEL}" stroke="${GD}" stroke-width=4 />`}).join('');
 const body=`<rect x=-38 y=-16 width=76 height=70 rx=22 fill="#fff" stroke="${BLUE}" stroke-width=8 />`+(o.chest||L('M-10 10l-10 10 10 10M10 10l10 10-10 10',BLUE,5)+L('M4 8L-4 32',YEL,5));
 const bl=o.bulb||YEL,head=`<g transform="translate(0 ${o.hy||0}) rotate(${o.hr||0} 0 -20)">`+L('M0 -104V-120',SLT,7)+C(0,-126,10,bl,`stroke="${GD}" stroke-width=3`)+[-1,1].map(q=>`<rect x="${q*62-9}" y=-76 width=18 height=34 rx=8 fill="${YEL}" stroke="${GD}" stroke-width=3 />`).join('')+`<rect x=-59 y=-106 width=118 height=92 rx=33 fill="#fff" stroke="${BLUE}" stroke-width=9 /><clipPath id=fc><rect x=-46 y=-90 width=92 height=62 rx=22 /></clipPath><rect x=-46 y=-90 width=92 height=62 rx=22 fill="${INK}"/><g clip-path="url(#fc)">${face(o)}${o.face2||''}</g>`+(o.cheek?C(-49,-32,6,PINK)+C(49,-32,6,PINK):'')+(o.hat||'')+'</g>';
 return G(o.x??110,o.y??196,o.r||0,o.s||1.12,(o.back||'')+legs+l.line+r.line+body+(o.af?l.line+r.line:'')+head+(o.held||'')+l.hand+r.hand+(o.front||''))}
const bolt=(x,y,k,r=0,f=YEL)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${k})" d="M5 -24L-14 4h11l-4 20 19-28H2z" fill="${f}" stroke="${GD}" stroke-width=3 stroke-linejoin=round />`;
const bat=(v,c)=>`<rect x=-21 y=2 width=38 height=24 rx=6 fill="#fff" stroke="${INK}" stroke-width=4 /><rect x=19 y=9 width=5 height=10 rx=2 fill="${INK}"/><rect x=-16 y=7 width="${max(2,28*v)}" height=14 rx=3 fill="${c||(v<.25?RED:v<.6?YEL:GRN)}"/>`;

window.Rig={bot,bolt,bat,C,L,P,G,star,T};

})();
