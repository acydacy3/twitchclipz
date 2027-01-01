// Comic-Kern in Farbe: Tusche, Rasterschatten, Licht auf Lagen, Kamera. Alles reine Funktion der Zeit.
const{sin,cos,max,min,abs,floor,ceil,pow,hypot,atan2,exp,sqrt,sign}=Math;
const W=1080,HO=1920,PI=Math.PI,cv=document.getElementById('c');let X=cv.getContext('2d');
const SW='#0a0c1c',WS='#fbf6e6',ROT='#c9322c',STROH='#f7c53b',N0='#0a1030',N1='#121b4a',N2='#1d2b6b',N3='#31489c',N4='#5b7fce',N5='#a8cdf2',HB='#cfeaff',DR='#5a1024',DR2='#8c1d2c';
const mit=Object.assign;
const PAT={},ton=(d,col,n=14)=>{const k=col+d+n;if(PAT[k])return PAT[k];const q=document.createElement('canvas');q.width=q.height=n;const c=q.getContext('2d');c.fillStyle=col;for(const[x,y]of[[0,0],[n,0],[0,n],[n,n],[n/2,n/2]]){c.beginPath();c.arc(x,y,d*n/2,0,7);c.fill()}return PAT[k]=X.createPattern(q,'repeat')};
const bez=(q,p,zu)=>{const n=p.length,g=i=>zu?p[(i+n)%n]:p[clamp(i,0,n-1)];q.moveTo(p[0][0],p[0][1]);for(let i=0;i<(zu?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);q.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(zu)q.closePath();return q};
const fl=p=>{let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]}return s},or=p=>fl(p)<0?p.slice().reverse():p;
const kv=(p,zu=1)=>bez(new Path2D,p,zu),ek=p=>{const q=new Path2D;p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.closePath();return q};
const uni=(rund,eckig=[])=>{const q=new Path2D;for(const p of rund)bez(q,or(p),1);for(const p of eckig)q.addPath(ek(or(p)));return q};
const fuell=(q,f)=>{X.fillStyle=f;X.fill(q)},recht=(x,y,b,h,f)=>{X.fillStyle=f;X.fillRect(x,y,b,h)};
// Tuschestrich: pr 0 = beide Enden spitz, 1 = dick->spitz, 2 = fast gleich
const ink=(p,w,col,pr=0)=>{const S=[],n=p.length,g=i=>p[clamp(i,0,n-1)],m=n<3?2:5;for(let i=0;i<n-1;i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<m;k++){const u=k/m,v=u*u,z=v*u;S.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*v+(3*b[j]-a[j]-3*c[j]+d[j])*z)))}}S.push(p[n-1]);const L=[],R=[],M=S.length;for(let i=0;i<M;i++){const a=S[max(0,i-1)],b=S[min(M-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=i/(M-1),b2=w*.5*(pr==1?pow(1-u,.8):pr==2?.75+.25*sin(PI*u):pow(sin(PI*(u*.96+.02)),.75)),nx=-(b[1]-a[1])/l*b2,ny=(b[0]-a[0])/l*b2;L.push([S[i][0]+nx,S[i][1]+ny]);R.push([S[i][0]-nx,S[i][1]-ny])}fuell(ek(L.concat(R.reverse())),col||SW)};
// Lichtrichtung der Szene: dorthin liegt die helle Seite
let LX=-.7,LY=-.7;const lichtvon=(x,y)=>{LX=x;LY=y};
// Form: Kontur, Flaeche, harter Schatten mit Raster als Sichel. m {f,l,s,t}
const form=(q,m,lw,d=0)=>{if(lw){X.lineJoin='round';X.strokeStyle=m.l||SW;X.lineWidth=lw*2;X.stroke(q);if(lw>1.8){X.save();X.translate(lw*.35,lw*.5);X.stroke(q);X.restore()}}
 fuell(q,m.f);if(!d||!m.s)return;X.save();X.clip(q);const sh=(k,f)=>{X.save();X.translate(LX*d*k,LY*d*k);fuell(q,f);X.restore()};
 fuell(q,m.s);if(d>=14){sh(.5,m.f);sh(.5,ton(.62,m.s,d>40?15:11));sh(1,m.f)}else sh(.55,m.f);X.restore()};
const ma=(f,s,l=SW)=>({f,s,l});
const kreis=(x,y,r,b)=>{const q=new Path2D;q.ellipse(x,y,max(r,.1),max(b??r,.1),0,0,7);return q};
const grad=(x0,y0,x1,y1,S)=>{const g=X.createLinearGradient(x0,y0,x1,y1);S.forEach((c,i)=>Array.isArray(c)?g.addColorStop(c[0],c[1]):g.addColorStop(i/(S.length-1),c));return g};
const rgrad=(x,y,r0,r1,S)=>{const g=X.createRadialGradient(x,y,r0,x,y,r1);S.forEach((c,i)=>Array.isArray(c)?g.addColorStop(c[0],c[1]):g.addColorStop(i/(S.length-1),c));return g};
const schein=(x,y,r,col,a=1)=>{X.save();X.globalAlpha*=a;X.globalCompositeOperation='screen';X.fillStyle=rgrad(x,y,0,r,[col,[.35,col+'88'],[1,col+'00']]);X.fillRect(x-r,y-r,2*r,2*r);X.restore()};
// Lage: Gruppe auf eigener Flaeche, danach Saum (Licht an der Kante), Schatten und Lichtverlauf nur auf der Gruppe
const LAG=[];let LT=0;const lage=(fn,o={})=>{const neu=()=>{const c=document.createElement('canvas');c.width=W;c.height=HO;return c.getContext('2d')};if(!LAG[LT])LAG[LT]=[neu(),neu()];const[A,B]=LAG[LT],X0=X,T=X0.getTransform();LT++;
 A.setTransform(1,0,0,1,0,0);A.globalCompositeOperation='source-over';A.globalAlpha=1;A.clearRect(0,0,W,HO);A.setTransform(T);X=A;fn();A.setTransform(1,0,0,1,0,0);
 const saum=(dx,dy,col,a=1)=>{B.setTransform(1,0,0,1,0,0);B.globalCompositeOperation='copy';B.drawImage(A.canvas,0,0);B.globalCompositeOperation='destination-out';B.drawImage(A.canvas,dx,dy);B.globalCompositeOperation='source-in';B.fillStyle=col;B.fillRect(0,0,W,HO);A.globalCompositeOperation='source-atop';A.globalAlpha=a;A.drawImage(B.canvas,0,0);A.globalAlpha=1};
 A.globalCompositeOperation='source-atop';if(o.ton){A.globalAlpha=o.ton[1];A.fillStyle=o.ton[0];A.fillRect(0,0,W,HO);A.globalAlpha=1}if(o.nach)o.nach(A);A.globalAlpha=1;
 if(o.saum)for(const s of Array.isArray(o.saum[0])?o.saum:[o.saum])saum(...s);
 X=X0;LT--;X.save();X.setTransform(1,0,0,1,0,0);if(o.a!=null)X.globalAlpha=o.a;if(o.op)X.globalCompositeOperation=o.op;X.drawImage(A.canvas,0,0);X.restore();A.globalCompositeOperation='source-over'};
// Kamera: Ort, Ziel, Rollwinkel, Brennweite in Pixeln, Bildmitte
let KA;const kam=(o,z,roll=0,f=1100,cx=540,cy=620)=>{const d=[z[0]-o[0],z[1]-o[1],z[2]-o[2]],g=atan2(d[0],d[2]),n=atan2(d[1],hypot(d[0],d[2]));KA={o,f,cx,cy,cg:cos(g),sg:sin(g),cn:cos(n),sn:sin(n),cr:cos(roll),sr:sin(roll)}};
const kd=(x,y,z)=>{const a=x*KA.cg-z*KA.sg,c=x*KA.sg+z*KA.cg,b=y*KA.cn-c*KA.sn;return[a*KA.cr-b*KA.sr,a*KA.sr+b*KA.cr,y*KA.sn+c*KA.cn]};
const pr=p=>{const[a,b,c]=kd(p[0]-KA.o[0],p[1]-KA.o[1],p[2]-KA.o[2]),e=max(c,.06),s=KA.f/e;return[KA.cx+a*s,KA.cy-b*s,c,s]};
const fl3=P=>{const Q=P.map(p=>kd(p[0]-KA.o[0],p[1]-KA.o[1],p[2]-KA.o[2])),R=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],e=.1;if(a[2]>e)R.push(a);if((a[2]>e)!=(b[2]>e)){const u=(e-a[2])/(b[2]-a[2]);R.push([lerp(a[0],b[0],u),lerp(a[1],b[1],u),e])}}return R.length>2?R.map(q=>[KA.cx+q[0]*KA.f/q[2],KA.cy-q[1]*KA.f/q[2]]):null};
const lin3=(a,b,w,col)=>{const A=kd(a[0]-KA.o[0],a[1]-KA.o[1],a[2]-KA.o[2]),B=kd(b[0]-KA.o[0],b[1]-KA.o[1],b[2]-KA.o[2]),e=.12;if(A[2]<e&&B[2]<e)return;const cl=(p,q)=>{if(p[2]>=e)return p;const u=(e-p[2])/(q[2]-p[2]);return[lerp(p[0],q[0],u),lerp(p[1],q[1],u),e]},s=p=>[KA.cx+p[0]*KA.f/p[2],KA.cy-p[1]*KA.f/p[2],KA.f/p[2]],p=s(cl(A,B)),q=s(cl(B,A)),l=hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/l*w/2,ny=(q[0]-p[0])/l*w/2;fuell(ek([[p[0]+nx*p[2],p[1]+ny*p[2]],[q[0]+nx*q[2],q[1]+ny*q[2]],[q[0]-nx*q[2],q[1]-ny*q[2]],[p[0]-nx*p[2],p[1]-ny*p[2]]]),col)};
const fr=(P,f,w=0,l)=>{const q=fl3(P);if(!q)return null;const e=ek(q);if(w){X.lineJoin='round';X.strokeStyle=l||SW;X.lineWidth=w;X.stroke(e)}if(f)fuell(e,f);return e};
const huell=C=>{const p=[];for(const[x,y,r]of C)for(let i=0;i<20;i++)p.push([x+r*cos(i*.31416),y+r*sin(i*.31416)]);p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=q=>{const s=[];for(const a of q){while(s.length>1&&cr(s[s.length-2],s[s.length-1],a)<=0)s.pop();s.push(a)}s.pop();return s};return h(p).concat(h(p.slice().reverse()))};
const nr=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},kz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],pl=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sk=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],mi=(a,b,u)=>a.map((x,i)=>lerp(x,b[i],u));
// Tempolinien, Strahlen, Rasterverlauf
const fokus=(x,y,ri,n,seed,col,w=16)=>{const q=new Path2D;for(let i=0;i<n;i++){const a=(i+hash(i+seed)*.9)/n*TAU,r=ri*(.85+.75*hash(i*3.1+seed)),b=w*(.25+hash(i*7.7+seed))/1700;q.moveTo(x+cos(a)*r,y+sin(a)*r);q.lineTo(x+cos(a)*2300,y+sin(a)*2300);q.lineTo(x+cos(a+b)*2300,y+sin(a+b)*2300);q.closePath()}fuell(q,col)};
const strahlen=(x,y,n,rot,col,r=2400)=>{const q=new Path2D;for(let i=0;i<n;i++){const a=i/n*TAU+rot,b=PI/n;q.moveTo(x,y);q.lineTo(x+cos(a)*r,y+sin(a)*r);q.lineTo(x+cos(a+b)*r,y+sin(a+b)*r);q.closePath()}fuell(q,col)};
const verlauf=(x0,y0,x1,y1,fn,col,n=22)=>{const q=new Path2D;let j=0;for(let y=ceil(y0/n)*n;y<y1;y+=n/2,j++)for(let x=ceil(x0/n)*n+(j%2)*n/2;x<x1;x+=n){const r=fn(x,y)*n*.56;if(r>.7){q.moveTo(x+r,y);q.arc(x,y,r,0,7)}}fuell(q,col)};
// Panel knallt auf den Schlag herein (u = Zeit seit Schlag)
const panel=(p,u,von,fn,o={})=>{if(u<0)return;const e=u>.3?1:elastic(u*4.2+.02,1,1.1,8),k=1-e;X.save();X.translate(von[0]*k,von[1]*k);X.save();X.translate(12,14);fuell(ek(p),'rgba(4,6,20,.55)');X.restore();X.save();X.clip(ek(p));fn();X.restore();X.lineJoin='miter';X.strokeStyle=SW;X.lineWidth=(o.w||16)+12;X.stroke(ek(p));X.strokeStyle=o.rand||WS;X.lineWidth=o.w||16;X.stroke(ek(p));X.strokeStyle=SW;X.lineWidth=4;X.stroke(ek(p));X.restore()};
const rahmen=(a=1)=>{X.save();X.globalAlpha=a;X.lineJoin='miter';X.strokeStyle=SW;X.lineWidth=62;X.strokeRect(0,0,W,HO);X.strokeStyle=WS;X.lineWidth=40;X.strokeRect(0,0,W,HO);X.strokeStyle=SW;X.lineWidth=8;X.strokeRect(24,24,W-48,HO-48);X.restore()};
const bebe=(t,s,k=20)=>{const u=t-s;return u<0||u>.4?[0,0]:[k*exp(-u*10)*sin(u*95),k*exp(-u*10)*cos(u*81)]};
const bei=(x,y,s,r,fn)=>{X.save();X.translate(x,y);X.rotate(r);X.scale(s,s);fn();X.restore()};
// Textkasten: gerade Kante, klare Schrift, springt auf den Schlag ein und ist ab dem ersten Bild lesbar
const tafel=(s,x,y,g,f,bg,u,o={})=>{if(u<0)return 1;const e=1+.10*pow(1-clamp(u/.13),2);X.save();X.font=`${g}px Klar`;X.textBaseline='alphabetic';X.textAlign='left';const w=X.measureText(s).width,k=min(1,(o.max||838)/w),p=g*.26;X.translate(x+p,y);X.rotate(o.r??-.018);X.scale(e*k,e*k);const q=ek([[-p,g*.24],[-p,-g*.98],[w+p,-g*.98],[w+p,g*.24]]);X.save();X.translate(9,11);X.strokeStyle=SW;X.lineWidth=12;X.stroke(q);fuell(q,SW);X.restore();X.strokeStyle=SW;X.lineWidth=14;X.lineJoin='miter';X.stroke(q);fuell(q,bg);X.fillStyle=f;X.fillText(s,0,0);X.restore();return k};
