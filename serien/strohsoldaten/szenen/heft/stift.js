// Stil „heft“: Zeichenwerkzeug. Kugelschreiber, Filzstift, Textmarker auf Papier (WELT 0), Kreide und Neon auf Schwarz (WELT 1).
// Alles echte Raumpunkte: x rechts, y oben, z in die Tiefe; Strichstärke folgt der Entfernung. Zittern: neuer Startwert alle 3 Bilder.
const cv=document.getElementById('c'),g=cv.getContext('2d'),H2=Math.PI/2,S_=Math.sin,C_=Math.cos,M=Math;
let T=0,B=0,WELT=0,C,BP=1;
const PAP={pen:'#2b41b8',dk:'#182062',bg:'#faf8ef',rot:'#e2231a',rotd:'#b3120f',gel:'#ffe32a',sack:'#f6eccb',kleid:'#232c74'},
 KRE={pen:'#eef2fb',dk:'#eef2fb',bg:'#0b0c13',rot:'#ff4433',rotd:'#ff8a70',gel:'#ffd21a',sack:'#1d1b1c',kleid:'#07080c'};
const r1=s=>hash(s*1.37+B*31.7),j=(s,a)=>(r1(s)-.5)*2*a,f1=s=>hash(s*2.11+7.3);
// ---------- Kamera
let K={};
function cam(p,z,f=1500,oy=640,ox=540,roll=0){const d=[z[0]-p[0],z[1]-p[1],z[2]-p[2]],h=M.hypot(d[0],d[2]),y=M.atan2(d[0],d[2]),q=M.atan2(-d[1],h);K={p,f,ox,oy,roll,cy:C_(y),sy:S_(y),cp:C_(q),sp:S_(q),yaw:y}}
function P(x,y,z){const a=x-K.p[0],b=y-K.p[1],c=z-K.p[2],X=a*K.cy-c*K.sy,Z=a*K.sy+c*K.cy,Y=b*K.cp+Z*K.sp,D=-b*K.sp+Z*K.cp,s=K.f/M.max(D,.12);return[K.ox+X*s,K.oy-Y*s,s,D]}
// ---------- Striche
function ln(p,w,c,sd=1,a=.92,jt){w*=BP;const m=WELT?20:10,n=w>m?M.min(5,M.ceil(w/m)):1,q=(jt??M.min(3,.5+w*.15))+(n>1?w*.24:0);g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=M.max(.8,n>1?w/n*1.7:w);g.beginPath();
 for(let k=0;k<n;k++){let x0,y0;for(let i=0;i<p.length;i++){const s=sd+i*3.1+k*17.7,x=p[i][0]+j(s,q),y=p[i][1]+j(s+.5,q);if(!i)g.moveTo(x,y);else{const e=j(s+.9,.035);g.quadraticCurveTo((x0+x)/2+(y-y0)*e,(y0+y)/2-(x-x0)*e,x,y)}x0=x;y0=y}}g.stroke();g.globalAlpha=1}
function weg(p,q=0,sd=1){g.beginPath();const n=p.length,z=p.map((a,i)=>[a[0]+j(sd+i*2.3,q),a[1]+j(sd+i*2.3+.7,q)]);for(let i=0;i<=n;i++){const a=z[i%n],b=z[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?g.quadraticCurveTo(a[0],a[1],m[0],m[1]):g.moveTo(m[0],m[1])}g.closePath()}
function eck(p,q=0,sd=1){g.beginPath();p.forEach((a,i)=>g[i?'lineTo':'moveTo'](a[0]+j(sd+i*2.3,q),a[1]+j(sd+i*2.3+.7,q)));g.closePath()}
function voll(c,a=1){g.globalAlpha=a;g.fillStyle=c;g.fill();g.globalAlpha=1}
const rund=(x,y,a,b=a,n=11,w=0)=>[...Array(n).keys()].map(i=>{const q=TAU*i/n,u=C_(q)*a*1.05,v=S_(q)*b*1.05;return[x+u*C_(w)-v*S_(w),y+u*S_(w)+v*C_(w)]});
function kreis(x,y,a,b,w,c,f,sd=1){const p=rund(x,y,a,b,a>40?20:a>18?15:10);if(f){weg(p,a*.03,sd);voll(f)}if(w){ln([...p,p[0],p[1]],w,c,sd,.92,M.min(3,a*.05))}}
// Kritzelfüllung: Zickzack, auf die Fläche beschnitten
function zz(p,c,w,gap,an,sd=1,a=.85){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of p){x0=M.min(x0,q[0]);x1=M.max(x1,q[0]);y0=M.min(y0,q[1]);y1=M.max(y1,q[1])}
 g.save();eck(p,2,sd);g.clip();const R=M.hypot(x1-x0,y1-y0)/2+4,mx=(x0+x1)/2,my=(y0+y1)/2;g.translate(mx,my);g.rotate(an);g.beginPath();let k=0;for(let y=-R;y<R;y+=gap,k++){const s=k%2?1:-1;g[k?'lineTo':'moveTo'](s*R+j(sd+k,gap),y+j(sd+k+.4,gap*.35))}g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=a;g.stroke();g.restore();g.globalAlpha=1}
// Textmarker / Neonmarker
function mk(p,w,sd=1,a=.9){if(!WELT){g.save();g.globalCompositeOperation='multiply';g.lineCap='butt';ln(p,w,C.gel,sd,a);g.restore();return}
 g.save();g.globalCompositeOperation='lighter';ln(p,w*1.9,'#ff6a00',sd,.16*a);ln(p,w*.9,'#ff9a10',sd,.5*a);ln(p,w*.35,'#fff2a8',sd,.9*a);g.restore()}
const GL=(()=>{const o={};for(const[k,c]of Object.entries({f:'255,120,20',e:'255,226,120',w:'190,205,255',r:'255,60,40'})){const v=document.createElement('canvas');v.width=v.height=128;const q=v.getContext('2d'),d=q.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,`rgba(${c},1)`);d.addColorStop(.25,`rgba(${c},.45)`);d.addColorStop(1,`rgba(${c},0)`);q.fillStyle=d;q.fillRect(0,0,128,128);o[k]=v}return o})();
function glut(x,y,r,k='f',a=1){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=M.min(1,a);g.drawImage(GL[k],x-r,y-r,r*2,r*2);g.restore()}
// Feuer: Zungen als Markerlinien, stetig in der Zeit, Ausschlag auf dem Schlag
function feuer(x,y,w,h,sd=1,n=6){if(h<2)return;if(WELT)glut(x,y-h*.35,M.max(w,h)*1.15,'f',.55);h*=.86+.3*(BP-1)/.35;
 for(const[q,c,a]of[[1,WELT?'#ff5a0a':'#ffd21f',.95],[.68,WELT?'#ffa314':'#ffe32a',.95],[.36,WELT?'#fff3a0':'#fffbd0',1]]){const V=[[x-w*.5*q,y]],Q=[];for(let i=0;i<n;i++){const u=(i+.5)/n,e=1-M.abs(u-.5)*1.5,z=h*q*(.45+.55*e)*(.72+.28*S_(T*13+i*2.4+sd*3)+.18*S_(T*21+i*5+sd)),sw=w*.08*S_(T*9+i*1.7+sd);Q.push([x+(u-.5)*w*q+sw*1.5,y-z,sw]);V.push([x+((i+1)/n-.5)*w*q,i<n-1?y-z*(.30+.12*S_(T*15+i*3+sd)):y])}
  const zu=()=>{g.beginPath();g.moveTo(...V[0]);for(let i=0;i<n;i++){const a=V[i],t=Q[i],b=V[i+1],bu=w*q/n*.42;g.bezierCurveTo(a[0]-bu,lerp(a[1],t[1],.45),t[0]-t[2]*2.2-bu*.2,lerp(a[1],t[1],.62),t[0]+j(sd+i,2),t[1]);g.bezierCurveTo(t[0]-t[2]*1.4+bu*.5,lerp(b[1],t[1],.62),b[0]+bu,lerp(b[1],t[1],.40),b[0],b[1])}g.quadraticCurveTo(x,y+h*.16,V[0][0],V[0][1])};
  zu();voll(c,WELT?.5:.85);g.strokeStyle=WELT?c:'#f0a800';g.lineWidth=M.max(1.2,M.min(13,w*.035))*BP;g.globalAlpha=a;g.stroke();g.globalAlpha=1}}
function halme(x,y,l,n,an,sp,sd,w=3){for(let i=0;i<n;i++){const q=an+(f1(sd+i)-.5)*sp,L=l*(.6+.5*f1(sd+i+.3)),p=[[x+j(sd+i,l*.05),y],[x+S_(q)*L,y-C_(q)*L]];if(!WELT){g.save();g.globalCompositeOperation='multiply';ln(p,w*3.2,C.gel,sd+i,.75);g.restore();if(i%2)ln(p,M.max(1,w*.5),'#b88700',sd+i,.8)}else ln(p,w,i%3?'#e8b820':'#fff0a0',sd+i,.95)}}
function streu(x,y,t0,n,kr,sd,l=26){const u=T-t0;if(u<0||u>1.3)return;for(let i=0;i<n;i++){const a=(f1(sd+i)-.5)*4.6,v=kr*(.35+.8*f1(sd+i+.4)),X=x+S_(a)*v*u*(1-.3*u),Y=y-C_(a)*v*u*.8+900*u*u*.8,q=f1(sd+i+.6)*6+u*9*(f1(sd+i+.2)-.5);halme(X,Y,l,1,q,0,sd+i,4)}}
function klecks(x,y,r,c,sd,a=1,n=36){const p=[];for(let i=0;i<n;i++){const q=TAU*i/n,e=f1(sd+i)>.66?1.2+1.1*f1(sd+i+.2):.72+.16*f1(sd+i+.5);p.push([x+C_(q)*r*e,y+S_(q)*r*e])}weg(p);voll(c,a);for(let i=0;i<9;i++){const q=TAU*f1(sd+i+40),d=r*(1.5+1.1*f1(sd+i+50)),e=r*.13*f1(sd+i+60)+2;weg(rund(x+C_(q)*d,y+S_(q)*d,e*1.6,e,8,q));voll(c,a)}}
function pfeil(a,b,w,al=1,sp=1){const d=M.hypot(b[0]-a[0],b[1]-a[1]);if(d<1)return;const x=(b[0]-a[0])/d,y=(b[1]-a[1])/d,h=w*3.4,sd=a[0]*.01+w;ln([a,b],w,C.rot,sd,al,w*.15);if(w>1.6){if(!sp){if(w>4)halme(b[0],b[1],w*5,4,M.atan2(a[0]-b[0],b[1]-a[1]),2.4,sd,w*.35)}else{eck([[b[0]+x*h*.5,b[1]+y*h*.5],[b[0]-x*h-y*h*.6,b[1]-y*h+x*h*.6],[b[0]-x*h+y*h*.6,b[1]-y*h-x*h*.6]],w*.2,sd);voll(C.rot,al)}for(let i=0;i<3;i++){const q=[a[0]+x*i*w*2,a[1]+y*i*w*2];for(const s of[-1,1])ln([q,[q[0]-x*w*2.6-y*w*2*s,q[1]-y*w*2.6+x*w*2*s]],w*.7,C.rot,i+s,al,.5)}}}
// ---------- Schraffur (Nacht wird hingekritzelt)
function nacht(y0,y1,gap,an,pr,a,w,sd=5){g.save();g.beginPath();g.rect(-60,y0,1200,y1-y0);g.clip();g.lineWidth=w;g.strokeStyle=C.pen;g.globalAlpha=a;const L=2600,n=M.floor(L/gap*pr);g.beginPath();for(let i=0;i<n;i++){const d=-700+i*gap+(f1(sd+i)-.5)*gap*.7,e=j(sd+i,4);g.moveTo(d+M.tan(an)*(y1-y0)+e,y0-10);g.quadraticCurveTo(d+M.tan(an)*(y1-y0)*.5+j(sd+i+.3,10),(y0+y1)/2,d-e,y1-20*f1(sd+i+.8))}g.stroke();g.restore();g.globalAlpha=1}
// ---------- Kopf
function kopf(x,y,r,rot,fx,fr,typ,e,sd){g.save();g.translate(x,y);g.rotate(rot);const w=M.max(1.2,r*.10),c=C.pen,dk=C.dk,klein=r<20;const pu=typ=='p',held=typ=='g'&&WELT,c2=held?'#161a30':c;
 kreis(0,0,r*(pu?.98:1),r*(pu?1.1:1),w,pu?dk:c,pu?C.sack:held?'#e6eaf6':C.bg,sd);
 if(pu){if(!klein){if(!WELT){g.save();g.globalCompositeOperation='multiply';zz(rund(0,0,r*.95,r*1.05),C.gel,r*.12,r*.3,.5,3,.45);g.restore()}else zz(rund(0,0,r*.93,r*1.03),'#5a5448',M.max(1,r*.018),r*.085,.7,3,.8);
   for(let i=0;i<4;i++)ln([[-r*(.75-.1*i),-r*(.95-.02*i)+i*r*.03],[r*(.5-.2*i),-r*(1.0-.1*i)]],w*.35,dk,i,.5)}
  halme(0,-r*1.02,r*(klein?.6:.72),klein?3:9,0,1.9,sd+3,M.max(1.2,r*.055));halme(0,r*1.05,r*.75,klein?3:11,M.PI,2.6,sd+9,M.max(1.2,r*.055));if(!klein)ln([[-r*.55,r*.98],[0,r*1.1],[r*.55,r*.96]],w*1.2,dk,4)}
 if(fr>-.55){const ek=.34*(.5+.5*M.max(0,fr)),mx=fx*r*.36;for(const s of[-1,1]){const X=mx+s*ek*r,Y=pu?-r*.05:r*.10;
   if(e.gl){const o=e.a,R=r*.27;if(o>.03){glut(X,Y,r*(.75+.35*(BP-1)),'e',.8*o);weg([[X-R,Y-R*.15*s*-1],[X-R*.2,Y-R*.72*o+s*0],[X+R,Y-R*.15*s],[X+R*.2,Y+R*.62*o]].map(q=>[q[0],q[1]]),1,sd);voll('#fff6c0');if(r>60){weg(rund(X+R*(e.px||0),Y,R*.2,R*.34*o,8));voll('#1a0d00')}}}
   else if(e.x){const q=r*.17;ln([[X-q,Y-q],[X+q,Y+q]],w*1.1,dk,sd+s);ln([[X+q,Y-q],[X-q,Y+q]],w*1.1,dk,sd+s+5)}
   else if(klein){weg(rund(X,Y,r*.13,r*.17*M.max(.3,e.a),7));voll(c2)}
   else{if(e.a<.2)ln([[X-r*.17,Y],[X,Y+r*.08*(e.lach?-2:1)],[X+r*.17,Y]],w,c2,sd+s);else{kreis(X,Y,r*.19,r*.24*e.a,w*.7,c2,WELT?'#fff':'#fff',sd+s);weg(rund(X+r*.09*(e.px||0),Y+r*.09*(e.py||0),r*.085,r*.1,8));voll(WELT?'#101018':C.dk)}}
   if(e.b!=null&&!klein&&!e.x)ln([[X-r*.22,Y-r*(.36+e.b*s*-.5)-r*(e.bh||0)],[X+r*.22,Y-r*(.36+e.b*s*.5)-r*(e.bh||0)]],w*1.5,e.gl?dk:c,sd+s+9)}
  const my=r*(pu?.45:.56),m=e.m;if(!klein){if(pu){ln([[mx-r*.5,my],[mx-r*.1,my+r*.1],[mx+r*.5,my-r*.02]],w*.9,dk,sd+2);for(let i=-2;i<3;i++)ln([[mx+i*r*.18,my-r*.07],[mx+i*r*.18+2,my+r*.17]],w*.7,dk,sd+i)}
   else if(m=='g'){const p=[[mx-r*.42,my-r*.12],[mx-r*.2,my+r*.16],[mx+r*.2,my+r*.16],[mx+r*.45,my-r*.16],[mx,my-r*.02]];weg(p);voll('#fff');ln([...p,p[0]],w*.8,c2,sd+2);ln([[mx-r*.3,my+r*.05],[mx+r*.33,my+r*.03]],w*.4,c2,sd+3)}
   else if(m=='l'){kreis(mx,my+r*.06,r*.3,r*.25*(e.mo||1),w*.8,c2,WELT?'#30303c':C.dk,sd+2)}
   else if(m=='o')kreis(mx,my+r*.05,r*.13,r*.17*(e.mo||1),w*.8,c2,WELT?'#30303c':C.dk,sd+2);
   else ln([[mx-r*.25,my+(m=='u'?r*.1:0)],[mx,my-(m=='u'?r*.02:0)],[mx+r*.25,my+(m=='u'?r*.1:m=='s'?-r*.12:0)]],w,c2,sd+2)}}
 if(typ=='g'||typ=='f'){const d=typ=='g'?1.13:1.08,p=[[-d*r,-r*.30]];for(let i=0;i<=6;i++){const a=M.PI*(1+i/6);p.push([C_(a)*r*d,S_(a)*r*(typ=='g'?.98:.90)-r*.32])}p.push([d*r,-r*.30]);eck(p,1,sd);voll(C.bg);if(!klein)zz(p,c,w*.55,r*.13,typ=='g'?-.6:.3,sd,.75);ln([...p,p[0]],w,c,sd+6);ln([[-r*1.25,-r*.36],[r*1.25,-r*.36]],w*1.6,c,sd+7);const t=-r*1.25;
  if(typ=='g'){ln([[0,t],[0,t-r*.35]],w*1.4,c,sd+8);for(let i=0;i<(klein?2:5);i++){const q=.25*S_(T*7+i*.5);ln([[0,t-r*.3],[-fx*r*(.3+.1*i)-r*.1,t-r*(.75-.1*i)],[-r*(fx||1)*(.75+.1*i),t-r*(.45+q-.16*i)]],w*.9,c,sd+i+20)}}
  else{ln([[0,t+r*.1],[0,t-r*.25]],w,c,sd+8);if(!klein)kreis(0,t-r*.3,r*.1,r*.1,w*.7,c,C.bg,2)}
  for(const s of[-1,1])if(fr>-.55)ln([[s*d*r,-r*.15],[s*r*1.12,r*.45]],w*1.3,c,sd+s+14)}
 if(typ=='g'&&fr>-.55&&!klein){for(let i=-1;i<2;i++)ln([[fx*r*.36+i*r*.08,r*.86],[fx*r*.42+i*r*.03,r*1.28]],w*.8,c,sd+i+30)}
 if(typ=='n'){const q=.3*S_(T*14);g.translate(0,-r*(e.hut||0));g.rotate((e.hut||0)*.22);const p=[[-r*1.05,-r*.42],[-r*.8,-r*1.1],[-r*.1,-r*1.75],[r*.9,-r*(1.9+q)],[r*1.75,-r*(1.25+q)],[r*.95,-r*1.3],[r*1.03,-r*.42]];eck(p,1,sd);voll(C.bg);for(let i=0;i<3;i++)ln([[-r*(.95-.2*i),-r*(.6+.35*i)],[r*(.95-.2*i),-r*(.62+.4*i)]],w*.9,c,i);ln([...p,p[0]],w,c,sd);kreis(r*1.85,-r*(1.1+q),r*.24,r*.24,w,c,C.bg,5);ln([[-r*1.15,-r*.42],[r*1.15,-r*.42]],w*2.2,c,8)}
 g.restore()}
// ---------- Hand, die wirklich greift: Finger liegen über dem Schaft (Richtung an)
function faust(x,y,r,an,c=C.pen){g.save();g.translate(x,y);g.rotate(an);kreis(0,0,r,r*.86,M.max(1,r*.22),c,C.bg,2);if(r>9)for(let i=-1.5;i<2;i++)ln([[i*r*.44,-r*.72],[i*r*.44+r*.05,r*.5]],r*.17,c,i,.95,.6);g.restore()}
const ik=(s,z,v=1)=>{const x=z[0]-s[0],y=z[1]-s[1],d=M.min(.338,M.hypot(x,y)),a=M.atan2(x,-y),o=M.acos(d/.34);return[a-o*v,a+o*v]};
// ---------- Figur im Raum. o: x,y,z, h (Blickrichtung, 0 rechts, -H2 zum Betrachter), typ g/f/p/m/a/n, e Gesicht, wind, hk Kopf-Richtung
const NORM={a:1,b:.1,m:'-'};
function fig(p,o){const J=KOERPER(p),S=o.S||1,h=o.h||0,c=C_(h),n=S_(h),W=(q,l=0)=>P(o.x+(q[0]*c+l*n)*S,o.y+q[1]*S,o.z+(q[0]*n-l*c)*S),m=W(J.huefte),px=m[2]*S;if(m[3]<.25||m[0]<-px||m[0]>1080+px)return null;
 const typ=o.typ||'a',rob=typ=='p'||typ=='m',sd=o.sd||1,w=px*(rob?.05:.034),lat={V:1,H:-1},arm={},bein={};for(const s of'VH'){const l=lat[s];arm[s]=[W(J['arm'+s][0],l*.06),W(J['arm'+s][1],l*(o.lat||[.10])[0]),W(J['arm'+s][2],l*(o.lat||[0,.085])[1])];bein[s]=[W(J['bein'+s][0],l*.03),W(J['bein'+s][1],l*.055),W(J['bein'+s][2],l*.05),W(J['bein'+s][3],l*.06)]}
 const hk=o.hk??h,ry=hk+K.yaw,fr=-S_(ry),fx=C_(ry),sch=W(J.schulter),kp=W([J.kopf[0]+.045*S_(J.kopfW),J.kopf[1]+.045*C_(J.kopfW)]),kr=.1*kp[2]*S,R={J,arm,bein,sch,kp,kr,px,W,m},col=o.col||C.pen;
 const fern=(C_(h+K.yaw)>=0)?'H':'V',nah=fern=='H'?'V':'H';
 const glied=(p,b)=>{if(rob){if(WELT){ln(p,b*1.5+M.max(2,px*.014),C.pen,sd,.9);ln(p,b*1.5-M.max(0,px*.006),C.kleid,sd,1,.3)}else ln(p,b*1.5,C.kleid,sd,.95)}else ln(p,b,col,sd)};
 const ende=(q,a)=>{if(rob&&px>70)halme(q[0],q[1],px*.075,px>300?7:3,a,1.5,sd+a,M.max(1.2,px*.008))};
 const umh=()=>{if(typ!='g')return;const wi=o.wind??.5,L=[],Q=[];for(let i=0;i<=7;i++){const u=i/7,a=u*.72,ww=S_(T*9-u*5+sd)*.10*u*(.4+wi),bx=-a*(.18+.8*wi)-.03,by=-a*(1-.72*wi)+ww*(.3+wi),b=.075+.17*u+.02*S_(T*6+u*4);L.push(W([J.schulter[0]+bx,J.schulter[1]+.02+by+ww*.6],b));Q.push(W([J.schulter[0]+bx-.10*u*(M.abs(c)),J.schulter[1]+.02+by-(.10+.16*u)*M.abs(c)*(wi*.8+.12)],-b))}const pg=[...L,...Q.reverse()];eck(pg,px*.004,sd);voll(C.rot,WELT?.86:.9);if(px>60)zz(pg,C.rotd,M.max(1.5,px*.016),px*.042,.5+.2*wi,sd,WELT?.5:.4);ln([...pg,pg[0]],M.max(1.4,px*.012),WELT?C.rotd:C.rotd,sd)};
 const rumpf=()=>{if(!rob){ln([W(J.hals),sch,m],w,col,sd);if(typ=='n'||o.hemd){const kn=[(bein.V[1][0]+bein.H[1][0])/2,(bein.V[1][1]+bein.H[1][1])/2],b=px*.075,d=px*.17,p=[[sch[0]-b,sch[1]],[sch[0]+b,sch[1]],[kn[0]+d,kn[1]+px*.03],[kn[0]-d,kn[1]+px*.03]];eck(p,2,sd);voll(C.bg);ln([...p,p[0]],w*.7,col,sd);for(let i=0;i<3;i++)kreis(lerp(sch[0],kn[0],.2+i*.25),lerp(sch[1],kn[1],.2+i*.25),px*.01,px*.01,w*.4,col)}return}
  const kn=[(bein.V[1][0]+bein.H[1][0])/2,(bein.V[1][1]+bein.H[1][1])/2],ux=kn[0]*.62+m[0]*.38,uy=kn[1]*.62+m[1]*.38,b=px*.085,d=px*.125,p=[[sch[0]-b,sch[1]-px*.01],[sch[0]+b,sch[1]-px*.01],[m[0]+px*.075,m[1]-px*.03],[ux+d,uy],[ux+d*.3,uy+px*.03],[ux-d*.4,uy+px*.015],[ux-d,uy],[m[0]-px*.075,m[1]-px*.03]];eck(p,px*.004,sd);if(WELT){voll(C.kleid);if(px>150)zz(p,'#59617a',M.max(1,px*.004),px*.035,.9,sd,.55);ln([...p,p[0]],M.max(1.6,px*.011),C.pen,sd)}else{voll(C.kleid,px>130?.62:.93);if(px>130){zz(p,C.dk,px*.014,px*.026,.5,sd,.9);zz(p,C.kleid,px*.01,px*.05,-.8,sd+4,.8)}}
  ln([[m[0]-px*.08,m[1]-px*.03],[m[0]+px*.08,m[1]-px*.035]],M.max(1.5,px*.022),WELT?'#e8b820':'#e8c200',sd)};
 const hinten=S_(h+K.yaw)>.35;if(!hinten)umh();if(o.vor)o.vor(R);
 glied(arm[fern],w);ende(arm[fern][2],1.57);glied(bein[fern],w*1.05);rumpf();glied(bein[nah],w*1.05);if(rob)for(const s of'VH')ende(bein[s][2],M.PI);if(hinten)umh();
 if(o.mitte)o.mitte(R);
 if(kr>3.5)kopf(kp[0],kp[1],kr,(J.kopfW*(fx>=0?1:-1))*(M.abs(fx)*.9+.1)+(o.kd||0),fx,fr,rob?'p':typ,o.e||NORM,sd);else{kreis(kp[0],kp[1],kr,kr,1.2,C.pen,C.bg,sd)}
 glied(arm[nah],w);ende(arm[nah][2],-1.57);if(o.nach)o.nach(R);
 if(px>240&&!rob)for(const s of'VH')if(!(o.frei||'').includes(s))kreis(arm[s][2][0],arm[s][2][1],px*.026,px*.026,px*.009,col,C.bg,s=='V'?3:5);
 return R}
function schwert(R,s,an,l=.55){const a=R.arm[s][2],L=l*R.px,e=[a[0]+C_(an)*L,a[1]+S_(an)*L],b=[a[0]-C_(an)*R.px*.07,a[1]-S_(an)*R.px*.07],w=M.max(1.5,R.px*.022);ln([b,e],w*1.5,C.pen,3);ln([[a[0]+C_(an)*R.px*.05,a[1]+S_(an)*R.px*.05],e],w*.5,C.bg,4);const q=[a[0]+C_(an)*R.px*.045,a[1]+S_(an)*R.px*.045];ln([[q[0]-S_(an)*R.px*.05,q[1]+C_(an)*R.px*.05],[q[0]+S_(an)*R.px*.05,q[1]-C_(an)*R.px*.05]],w*1.2,C.pen,5);if(R.px>200)faust(a[0],a[1],R.px*.034,an);return e}
function bogen(R,zug,mitPfeil){const a=R.arm.V[2],b=R.arm.H[2],q=M.atan2(R.arm.V[2][1]-R.arm.V[0][1],R.arm.V[2][0]-R.arm.V[0][0]),px=R.px,T_=s=>[a[0]-C_(q)*px*(.10+.07*zug)-S_(q)*px*(.36-.05*zug)*s,a[1]-S_(q)*px*(.10+.07*zug)+C_(q)*px*(.36-.05*zug)*s],M_=s=>[a[0]+C_(q)*px*.03-S_(q)*px*.2*s,a[1]+S_(q)*px*.03+C_(q)*px*.2*s],w=M.max(1.4,px*.022);
 ln([T_(-1),M_(-1),a,M_(1),T_(1)],w,C.pen,3);const m=zug>.05?b:[(T_(-1)[0]+T_(1)[0])/2,(T_(-1)[1]+T_(1)[1])/2];ln([T_(-1),m,T_(1)],M.max(.8,w*.35),C.pen,4,.9,.6);if(mitPfeil&&zug>.05)pfeil(b,[a[0]+C_(q)*px*.12,a[1]+S_(q)*px*.12],w*.8);if(px>200){faust(a[0],a[1],px*.036,q+H2);faust(b[0],b[1],px*.032,q+H2)}}
// ---------- Schrift: eigene Filzstift-Buchstaben als Striche (Raster 4x6; ~ = rund)
const Z={A:'062046 1434',C:'~4130100105163645',D:'0006 ~003041453606',E:'40000646 0333',F:'400006 0333',G:'~413010010516364543 4323',H:'0006 4046 0343',I:'0006',K:'0006 4004 1346',L:'000646',M:'0600244046',N:'06004640',O:'~201001051636454130201001',P:'0006 ~003041423303',R:'0006 ~003041423303 2346',S:'~41301001021333444536160 5'.replace(' ',''),T:'0040 2026',U:'~000516364540',V:'002640',Z:'00400646',0:'~201001051636454130201001',1:'022026',2:'~01103041422406 0646',4:'300444 3236',5:'400002 ~023243453616 1605',6:'~413010010516364544331304',7:'004016','.':'0606',',':'1607','!':'0004 0606','·':'0303'},ZB={I:0,'.':.3,',':1,'!':.3,'·':.3,1:2,' ':1.6,M:4.4};
const zb=c=>ZB[c]??ZB[{Ä:'A',Ü:'U'}[c]]??3.8,laenge=s=>[...s].reduce((a,c)=>a+zb(c)+1.55,-1.55)/6;
function schrift(s,x,y,h,c,t0,o={}){const q=h/6;let X=x-laenge(s)*h/2,i=0;const L=[];for(const ch of s){const b=zb(ch);if(ch!=' '){const u=(T-t0-i*(o.st??.009))*24/3.2;if(u>0)L.push([ch,X,b,u,i])}X+=(b+1.55)*q;i++}
 for(const pass of[0,1]){g.strokeStyle=pass?c:C.bg;g.lineWidth=h*(o.dick||.185)+(pass?0:M.max(12,h*.26));g.globalAlpha=pass?1:.94;for(const[ch,x0,b,u,i]of L){const k=u>=1?1+.10*M.exp(-(u-1)*1.5):lerp(1.35,1.1,u),U={Ä:'A',Ü:'U'}[ch],w=(f1(i*3+s.length)-.5)*.09+j(i+pass*0,.012);g.save();g.translate(x0+b*q/2,y+h/2+(f1(i+9)-.5)*h*.07);g.rotate(w);g.scale(k,k);g.translate(-b*q/2,-h/2);
   const pt=v=>{const a=[];for(let m=0;m<v.length;m+=2)a.push([+v[m]*(ch=='M'?1.1:.95)*q+j(i*5+m,h*.012),+v[m+1]*q+j(i*5+m+.5,h*.012)]);return a};
   for(let v of(Z[U||ch]||'').split(' ')){const ru=v[0]=='~',a=pt(ru?v.slice(1):v);g.beginPath();g.moveTo(...a[0]);if(ru){for(let m=1;m<a.length-1;m++){const e=m==a.length-2?a[m+1]:[(a[m][0]+a[m+1][0])/2,(a[m][1]+a[m+1][1])/2];g.quadraticCurveTo(...a[m],...e)}}else a.slice(1).forEach(e=>g.lineTo(e[0]+.1,e[1]));g.stroke()}
   if(U)for(const d of[1,2.9]){g.beginPath();g.moveTo(d*q,-1.35*q);g.lineTo(d*q+.5,-1.35*q);g.stroke()}g.restore()}}g.globalAlpha=1}
// ---------- Grund: Papier mit Karos / Tafelschwarz mit Kreidewolken, je einmal vorgezeichnet
function tafel(w){const v=document.createElement('canvas');v.width=1080;v.height=1920;const q=v.getContext('2d');q.fillStyle=w?KRE.bg:PAP.bg;q.fillRect(0,0,1080,1920);for(let i=0;i<60;i++){const x=hash(i)*1080,y=hash(i+.4)*1920,r=120+320*hash(i+.7),d=q.createRadialGradient(x,y,0,x,y,r),c=w?'150,165,215':'200,180,130';d.addColorStop(0,`rgba(${c},${w?.045:.05})`);d.addColorStop(1,`rgba(${c},0)`);q.fillStyle=d;q.fillRect(0,0,1080,1920)}
 if(w){q.lineCap='round';for(let i=0;i<70;i++){const x=hash(i+3)*1080,y=hash(i+3.4)*1920;q.strokeStyle=`rgba(200,212,245,${.012+.02*hash(i+5)})`;q.lineWidth=20+50*hash(i+6);q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+200,y-90,x+420*hash(i+8),y-60);q.stroke()}}return v}
const GRUND=[tafel(0),tafel(1)],KORN=(()=>{const v=document.createElement('canvas');v.width=v.height=360;const q=v.getContext('2d'),d=q.createImageData(360,360);for(let i=0;i<129600;i++){const n=hash(i*.731+.1),k=n<.30?70+n*260:255;d.data.set([k,k,k,255],i*4)}q.putImageData(d,0,0);return v})();
function grund(kx=0,ky=0,kz=1){g.drawImage(GRUND[WELT],0,0);const s=54*kz;g.lineWidth=M.max(1,1.5*M.min(kz,3));g.strokeStyle=WELT?'rgba(150,170,230,.07)':'rgba(96,140,205,.34)';g.beginPath();for(let x=((540-kx*kz)%s+s)%s;x<1080;x+=s){g.moveTo(x,0);g.lineTo(x,1920)}for(let y=((640-ky*kz)%s+s)%s;y<1920;y+=s){g.moveTo(0,y);g.lineTo(1080,y)}g.stroke()}
// Bodenkaros im Raum: dieselbe Heftseite, nur liegt sie jetzt
function boden(z0,z1,xr,st,a=.4){g.strokeStyle=WELT?`rgba(150,170,230,${a*.5})`:`rgba(96,140,205,${a})`;g.lineWidth=1.6;g.beginPath();for(let z=z0;z<=z1;z+=st){const p=P(-xr,0,z),q=P(xr,0,z);if(p[3]>.3){g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1])}}for(let x=-xr;x<=xr;x+=st){const p=P(x,0,M.max(z0,K.p[2]+.6)),q=P(x,0,z1);g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1])}g.stroke()}
