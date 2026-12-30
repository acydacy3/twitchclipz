// Manga-Kern: Tuschelinien, Raster, Tempolinien, Kamera. Alles reine Funktion der Zeit.
const{sin,cos,max,min,abs,floor,ceil,pow,hypot,atan2,exp,sqrt,sign}=Math;
const cv=document.getElementById('c'),X=cv.getContext('2d'),W=1080,HO=1920,PI=Math.PI;
const SW='#0b0a0d',WS='#f8f6f0',RT='#e20f1b',GR='#a9a8a6';
const mit=Object.assign;let N=0; // 0 = Tag (Schwarz auf Weiss), 1 = Nacht (umgekehrt), 2 = Schlagbild
const hin=()=>N?SW:WS,lin=()=>N?WS:SW,PAT={};
const ton=(d,col,n=24)=>{const k=col+d+n;if(PAT[k])return PAT[k];const q=document.createElement('canvas');q.width=q.height=n;const c=q.getContext('2d');c.fillStyle=col;for(const[x,y]of[[0,0],[n,0],[0,n],[n,n],[n/2,n/2]]){c.beginPath();c.arc(x,y,d*n/2,0,7);c.fill()}return PAT[k]=X.createPattern(q,'repeat')};
const bez=(q,p,zu)=>{const n=p.length,g=i=>zu?p[(i+n)%n]:p[clamp(i,0,n-1)];q.moveTo(p[0][0],p[0][1]);for(let i=0;i<(zu?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);q.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(zu)q.closePath();return q};
const fl=p=>{let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]}return s};
const or=p=>fl(p)<0?p.slice().reverse():p;
const kv=(p,zu=1)=>bez(new Path2D,p,zu),ek=p=>{const q=new Path2D;p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.closePath();return q};
const uni=(rund,eckig=[])=>{const q=new Path2D;for(const p of rund)bez(q,or(p),1);for(const p of eckig)q.addPath(ek(or(p)));return q};
const fuell=(q,f)=>{X.fillStyle=f;X.fill(q)};
// Tuschestrich mit an- und abschwellender Breite; pr 0 = beide Enden spitz, 1 = dick->spitz, 2 = fast gleich
const ink=(p,w,col,pr=0)=>{const S=[],n=p.length,g=i=>p[clamp(i,0,n-1)],m=n<3?2:5;for(let i=0;i<n-1;i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<m;k++){const u=k/m,v=u*u,z=v*u;S.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*v+(3*b[j]-a[j]-3*c[j]+d[j])*z)))}}S.push(p[n-1]);const L=[],R=[],M=S.length;for(let i=0;i<M;i++){const a=S[max(0,i-1)],b=S[min(M-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=i/(M-1),b2=w*.5*(pr==1?pow(1-u,.8):pr==2?.75+.25*sin(PI*u):pow(sin(PI*(u*.96+.02)),.75)),nx=-(b[1]-a[1])/l*b2,ny=(b[0]-a[0])/l*b2;L.push([S[i][0]+nx,S[i][1]+ny]);R.push([S[i][0]-nx,S[i][1]-ny])}fuell(ek(L.concat(R.reverse())),col||lin())};
// Form: Kontur (rechts unten schwerer), Flaeche, harter Schatten und Raster als Sichel
const form=(q,m,lw,d=0,lx=-.7,ly=-.7)=>{if(lw){X.lineJoin='round';X.strokeStyle=m.l;X.lineWidth=lw*2;X.stroke(q);if(lw>1.8&&!m.duenn){X.save();X.translate(lw*.45,lw*.6);X.stroke(q);X.restore()}}
 fuell(q,m.f);if(!d||!(m.s||m.t)){if(m.g)fuell(q,m.g);return}X.save();X.clip(q);const sh=(k,...f)=>{X.save();X.translate(lx*d*k,ly*d*k);f.forEach(c=>c&&fuell(q,c));X.restore()};
 const eng=d<52;if(m.s){if(eng&&m.duenn){X.restore();return}fuell(q,m.s);if(m.t&&!eng)sh(m.sk||.45,m.f,m.t),sh(1,m.f,m.g);else sh(m.sk||.45,m.f,m.g)}else{fuell(q,eng?GR:m.t);sh(1,m.f,m.g)}X.restore()};
// Stoffe je Welt: 0 = West (Papierweiss), 1 = Ost (Nacht). Rot nur fuer Stern, Seil und Schluesselwort.
const MAT=()=>N==1?{sw:{f:SW,l:WS,s:ton(.42,WS),sk:.34,duenn:1},hell:{f:WS,l:SW,s:SW,t:ton(.4,SW),sk:.5},grau:{f:GR,l:SW,s:SW,t:ton(.5,SW),sk:.5},haut:{f:WS,l:SW,s:SW,t:ton(.36,SW),sk:.4},rot:{f:RT,l:SW}}
 :{sw:{f:SW,l:WS,s:ton(.42,WS),sk:.34,duenn:1},hell:{f:WS,l:SW,s:SW,t:ton(.38,SW),sk:.5},grau:{f:GR,l:SW,s:SW,t:ton(.5,SW),sk:.5},haut:{f:WS,l:SW,s:SW,t:ton(.34,SW),sk:.4},rot:{f:RT,l:SW}};
let M;
// Kamera: Ort, Zielpunkt, Rollwinkel, Brennweite in Pixeln, Bildmitte
let KA;const kam=(o,z,roll=0,f=1100,cx=540,cy=620)=>{const d=[z[0]-o[0],z[1]-o[1],z[2]-o[2]],g=atan2(d[0],d[2]),n=atan2(d[1],hypot(d[0],d[2]));KA={o,f,cx,cy,cg:cos(g),sg:sin(g),cn:cos(n),sn:sin(n),cr:cos(roll),sr:sin(roll)}};
const kd=(x,y,z)=>{const a=x*KA.cg-z*KA.sg,c=x*KA.sg+z*KA.cg,b=y*KA.cn-c*KA.sn;return[a*KA.cr-b*KA.sr,a*KA.sr+b*KA.cr,y*KA.sn+c*KA.cn]};
const pr=p=>{const[a,b,c]=kd(p[0]-KA.o[0],p[1]-KA.o[1],p[2]-KA.o[2]),e=max(c,.06),s=KA.f/e;return[KA.cx+a*s,KA.cy-b*s,c,s]};
// Flaeche im Raum, an der Kamera-Nahebene abgeschnitten
const fl3=P=>{const Q=P.map(p=>kd(p[0]-KA.o[0],p[1]-KA.o[1],p[2]-KA.o[2])),R=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],e=.1;if(a[2]>e)R.push(a);if((a[2]>e)!=(b[2]>e)){const u=(e-a[2])/(b[2]-a[2]);R.push([lerp(a[0],b[0],u),lerp(a[1],b[1],u),e])}}return R.length>2?R.map(q=>[KA.cx+q[0]*KA.f/q[2],KA.cy-q[1]*KA.f/q[2]]):null};
const lin3=(a,b,w,col)=>{const A=kd(a[0]-KA.o[0],a[1]-KA.o[1],a[2]-KA.o[2]),B=kd(b[0]-KA.o[0],b[1]-KA.o[1],b[2]-KA.o[2]),e=.12;if(A[2]<e&&B[2]<e)return;const cl=(p,q)=>{if(p[2]>=e)return p;const u=(e-p[2])/(q[2]-p[2]);return[lerp(p[0],q[0],u),lerp(p[1],q[1],u),e]},s=p=>[KA.cx+p[0]*KA.f/p[2],KA.cy-p[1]*KA.f/p[2],KA.f/p[2]],p=s(cl(A,B)),q=s(cl(B,A)),l=hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/l*w/2,ny=(q[0]-p[0])/l*w/2,m=x=>max(x,1/w);fuell(ek([[p[0]+nx*m(p[2]),p[1]+ny*m(p[2])],[q[0]+nx*m(q[2]),q[1]+ny*m(q[2])],[q[0]-nx*m(q[2]),q[1]-ny*m(q[2])],[p[0]-nx*m(p[2]),p[1]-ny*m(p[2])]]),col)};
// Huelle um Kreise = verkuerzte Glieder in jeder Ansicht
const huell=C=>{const p=[];for(const[x,y,r]of C)for(let i=0;i<20;i++)p.push([x+r*cos(i*.31416),y+r*sin(i*.31416)]);p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=q=>{const s=[];for(const a of q){while(s.length>1&&cr(s[s.length-2],s[s.length-1],a)<=0)s.pop();s.push(a)}s.pop();return s};return h(p).concat(h(p.slice().reverse()))};
const kreis=(x,y,r)=>{const q=new Path2D;q.arc(x,y,max(r,.1),0,7);return q};
// Tempolinien
const fokus=(x,y,ri,n,seed,col,w=16,ex=1)=>{const q=new Path2D;for(let i=0;i<n;i++){const a=(i+hash(i+seed)*.9)/n*TAU,r=ri*(.85+.75*hash(i*3.1+seed)),b=w*(.25+hash(i*7.7+seed))/1700,c=cos(a),s=sin(a)*ex,c1=cos(a+b),s1=sin(a+b)*ex;q.moveTo(x+c*r,y+s*r);q.lineTo(x+c*2300,y+s*2300);q.lineTo(x+c1*2300,y+s1*2300);q.closePath()}fuell(q,col||lin())};
const tempo=(win,n,seed,t,v,col,w=10,box=[-200,-200,1480,2320])=>{const q=new Path2D,c=cos(win),s=sin(win),D=2700;for(let i=0;i<n;i++){const l=350+900*hash(i+seed),o=(hash(i*2.3+seed)-.5)*2300,b=w*(.2+hash(i*5.1+seed)),u=((hash(i*9.7+seed)*D+t*v*(1+hash(i*1.7+seed)))%D+D)%D-D/2,x=540+c*u-s*o,y=900+s*u+c*o;q.moveTo(x-c*l/2,y-s*l/2);q.lineTo(x-s*b/2,y+c*b/2);q.lineTo(x+c*l/2,y+s*l/2);q.lineTo(x+s*b/2,y-c*b/2);q.closePath()}fuell(q,col||lin())};
// Rasterverlauf: Punktgroesse folgt fn(x,y) 0..1
const verlauf=(x0,y0,x1,y1,fn,col,n=30)=>{const q=new Path2D;let j=0;for(let y=ceil(y0/n)*n;y<y1;y+=n/2,j++)for(let x=ceil(x0/n)*n+(j%2)*n/2;x<x1;x+=n){const r=fn(x,y)*n*.56;if(r>.7){q.moveTo(x+r,y);q.arc(x,y,r,0,7)}}fuell(q,col||lin())};
const stern=(x,y,r,ri,n,seed,col,rot=0)=>{const p=[];for(let i=0;i<n*2;i++){const a=i/n*PI+rot,q=i%2?ri:r*(.7+.6*hash(i+seed));p.push([x+q*cos(a),y+q*sin(a)])}const s=ek(p);if(col)fuell(s,col);return s};
// Panel: Inhalt wird beschnitten, knallt auf den Schlag herein (u = Zeit seit Schlag, von = Herkunft)
const panel=(p,u,von,fn,o={})=>{if(u<0)return;const e=u>.3?1:elastic(u*4.2,1,1.1,8),k=1-e,c=p.reduce((a,b)=>[a[0]+b[0]/p.length,a[1]+b[1]/p.length],[0,0]);X.save();X.translate(c[0]+von[0]*k,c[1]+von[1]*k);X.rotate((von[2]||0)*k);X.scale(1+.25*k,1+.25*k);X.translate(-c[0],-c[1]);const q=ek(p);X.save();X.clip(q);fuell(q,o.bg||hin());fn();X.restore();X.lineJoin='miter';X.strokeStyle=o.rand||lin();X.lineWidth=o.w||11;X.stroke(q);if(o.nach)o.nach();X.restore()};
const bebe=(t,s,k=20)=>{const u=t-s;return u<0||u>.35?[0,0]:[k*exp(-u*11)*sin(u*95),k*exp(-u*11)*cos(u*81)]};
// Schrift: schraege Tafel, springt ein

// Schraege Tafel, springt ein; schrumpft gleichmaessig, wenn der Satz zu breit ist
const tafel=(s,x,y,g,f,bg,u,o={})=>{if(u<0)return;const e=1+.09*pow(1-clamp(u/.12),2),a=o.r??-.03;X.save();X.font=`${g}px Manga`;X.textBaseline='alphabetic';X.textAlign='left';const w=X.measureText(s).width,k=min(1,(o.max||850)/w);X.translate(x,y);X.rotate(a);X.scale(e*k,e*k);const p=g*.24,q=ek([[-p*1.2,g*.17],[-p*.4,-g*.93],[w+p*1.5,-g*.96],[w+p*.7,g*.2]]);X.strokeStyle=o.rand||WS;X.lineWidth=14/k;X.lineJoin='miter';X.stroke(q);fuell(q,bg);X.fillStyle=f;X.fillText(s,0,0);X.restore();return k};
const laut=(s,x,y,g,rot,u,f=WS,rand=SW,d=.5)=>{if(u<0||u>d)return;const e=u<.1?1.35-3.5*u:1+.12*u;X.save();X.translate(x,y);X.rotate(rot);X.scale(e,e);X.transform(1,0,-.22,1,0,0);X.font=`${g}px Manga`;X.textAlign='center';X.lineJoin='miter';X.miterLimit=3;X.strokeStyle=f==WS?SW:WS;X.lineWidth=g*.26;X.strokeText(s,0,0);X.strokeStyle=rand;X.lineWidth=g*.13;X.strokeText(s,0,0);X.fillStyle=f;X.fillText(s,0,0);X.restore()};
// Raumflaeche mit Kontur; m = Farbe oder Raster, unter = Grundfarbe darunter
const fr=(P,m,w=0,l,unter)=>{const q=fl3(P);if(!q)return null;const e=ek(q);if(w){X.lineJoin='round';X.strokeStyle=l||lin();X.lineWidth=w;X.stroke(e)}if(unter)fuell(e,unter);if(m)fuell(e,m);return e};
const tief=p=>kd(p[0]-KA.o[0],p[1]-KA.o[1],p[2]-KA.o[2])[2];
// fuenfzackiger Stern im Raum: Mitte c, Achsen a und b (Laenge = Radius)
const rstern=(c,a,b,k=1)=>{const P=[];for(let i=0;i<10;i++){const w=i/10*TAU+PI/2,r=(i%2?.4:1)*k;P.push([0,1,2].map(j=>c[j]+a[j]*cos(w)*r+b[j]*sin(w)*r))}return P};
