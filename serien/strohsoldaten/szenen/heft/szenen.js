// Stil „heft“: Szenen. Alles hängt nur an t.
const H=9,HF=17; // Mauerhöhe von oben gesehen / von unten gesehen
const el=(t,t0,d=1)=>clamp((t-t0)/d), schlag=t=>{const k=M.floor((t-.16)/.6105);return t-(.16+k*.6105)};
// ---------- Heer: einmal gestreut (fester Startwert), nach Tiefe sortiert
const HEER=[...Array(2300).keys()].map(i=>{const h=hash(i+.11),z=13+175*h*h*(.35+.65*h);return{z,x:(hash(i+.37)-.5)*1.05*(z+17),f:hash(i+.73),q:hash(i+.91),i}}).sort((a,b)=>b.z-a.z);
function heer(flucht=-1){const kl=[[],[],[],[]],fk=[];for(const m of HEER){let{x,z}=m,y=0,lauf=0;if(flucht>=0){const d=M.hypot(x,z-6),u=M.max(0,flucht-d/210-m.q*.10),v=(26+34*m.f)*u*(.35+u);x+=x/d*v*1.5+(m.f-.5)*v*.35;z+=(z-6)/d*v;lauf=u>0}
  const p=T*(lauf?3.4:1.7)+m.f*2;y=M.abs(S_(p*M.PI))*(lauf?.3:.16+.5*M.exp(-schlag(T)*5)*(m.f>.4));const a=P(x,y,z);if(a[0]<-20||a[0]>1100||a[1]<-60||a[1]>1500||a[3]<1)continue;const s=a[2];if(m.q<.34)fk.push([a[0]+s*.3,a[1]-s*1.25,s,m]);kl[s<13?0:s<24?1:s<38?2:3].push([a[0],a[1],s,m,p,lauf])}
 kl.forEach((L,k)=>{g.beginPath();for(const[x,y,s,m,p,la]of L){const w=j(m.i,s*.05),r=s*.15;if(k==0){g.moveTo(x-s*.3,y);g.bezierCurveTo(x+s*.5+w,y-s*1.5,x-s*.6,y-s*1.5,x+s*.3,y);continue}
   const l=S_(p*M.PI)*s*.2;g.moveTo(x+r+w,y-s*.86);g.arc(x+w,y-s*.86,r,0,6.4);g.moveTo(x+w,y-s*.7);g.lineTo(x,y-s*.38);g.lineTo(x-s*.13-l,y);g.moveTo(x,y-s*.38);g.lineTo(x+s*.13+l,y);g.moveTo(x-s*.24,y-s*(la?.95:.5));g.lineTo(x,y-s*.62);g.lineTo(x+s*.28,y-s*(la?.98:.75));if(!la&&m.q>.34){g.moveTo(x+s*.28,y-s*.2);g.lineTo(x+s*.3+w,y-s*1.5)}}
  g.strokeStyle=C.pen;g.lineWidth=[1.2,1.5,2.2,3][k]*BP;g.globalAlpha=(WELT?[.5,.65,.8,.9]:[.6,.75,.88,.92])[k];g.stroke()});g.globalAlpha=1;
 if(WELT){for(const[x,y,s,m]of fk){const q=.75+.25*S_(T*11+m.f*30);glut(x,y,s*1.0+9,'f',.62*q);g.fillStyle='#ffe9a0';g.beginPath();g.arc(x,y,M.max(1.5,s*.09),0,7);g.fill()}}
 else{g.save();g.globalCompositeOperation='multiply';g.fillStyle=C.gel;g.beginPath();for(const[x,y,s,m]of fk){const r=s*.26+3,q=s*.1*S_(T*10+m.f*30);g.moveTo(x-r,y+r);g.lineTo(x-r*.7,y-r*1.1+q);g.lineTo(x+q,y-r*1.9);g.lineTo(x+r*.8,y-r*.9-q);g.lineTo(x+r,y+r)}g.fill();g.restore()}}
// ---------- Mauer
const kante=(a,b,w,c,sd)=>{const n=M.max(1,M.min(9,M.round(M.hypot(b[0]-a[0],b[1]-a[1])/190))),p=[];for(let i=0;i<=n;i++)p.push([lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n)]);ln(p,w,c,sd,.92,2.4)};
const flach=(p,c,a=1)=>{eck(p);voll(c,a)};
function mauerOben(xr=14){const w=s=>M.max(1.5,M.min(8,s*.035));// von innen: Zinnen hinten, Lauffläche, Innenwand nach unten
 for(let x=-xr;x<xr;x+=1.9){const q=[P(x,H,1.3),P(x+1.15,H,1.3),P(x+1.15,H+.62,1.3),P(x,H+.62,1.3)];if(q[1][0]<0||q[0][0]>1080)continue;flach(q,C.bg);for(let i=0;i<4;i++)kante(q[i],q[(i+1)%4],w(q[0][2]),C.pen,x*3+i);zz(q,C.pen,w(q[0][2])*.45,q[0][2]*.14,.7,x,.55);kante(P(x+1.15,H,1.3),P(x+1.9,H,1.3),w(q[0][2]),C.pen,x)}
 const z0=M.max(-2.2,K.p[2]+.3),nah=z0>-2.2,a=P(-xr,H,1.3),b=P(xr,H,1.3),c=P(xr,H,z0),d=P(-xr,H,z0);if(c[3]>.3){flach([a,b,c,d],C.bg);if(!nah)kante(d,c,w(c[2])*1.3,C.pen,40);for(let x=-xr;x<xr;x+=1.6)kante(P(x,H,1.3),P(x,H,z0),w(c[2])*.35,C.pen,x+60);
  if(nah){flach([d,c,[1100,1940],[-20,1940]],C.bg);for(let i=-3;i<4;i++)ln([P(i*1.6,H,1.3),[lerp(d[0],c[0],.5)+i*900,1940]],3,C.pen,i,.5);return}const u=P(xr,-9,z0),v=P(-xr,-9,z0);flach([d,c,u,v],C.bg);if(!WELT)flach([d,c,u,v],'#2b41b8',.05);for(let r=0;r<15;r++){const y=H-r*.95,y2=y-.95;if(r)kante(P(-xr,y,z0),P(xr,y,z0),w(c[2])*.55,C.pen,80+r);for(let x=-xr+(r%2)*.9;x<xr;x+=1.8){const e=P(x,y,z0),f=P(x,y2,z0);if(e[0]<-9||e[0]>1090||e[1]>1920)continue;ln([e,f],w(c[2])*.55,C.pen,x*7+r);if(f1(x*3+r*11)>.80)zz([e,P(x+1.8,y,z0),P(x+1.8,y2,z0),f],C.pen,w(c[2])*.4,c[2]*.16,.8,x+r,.4)}}}}
function mauerVorn(xr,y0,dunkel){const k=K,px=P(0,HF/2,0)[2],w=M.max(1.3,M.min(8,px*.035)),e=P(-xr,HF,0),f=P(xr,HF,0);flach([e,f,P(xr,y0,0),P(-xr,y0,0)],WELT?'#11131d':'#e9ebf3');
 for(let x=-xr;x<xr;x+=1.9){const q=[P(x,HF,0),P(x+1.15,HF,0),P(x+1.15,HF+.8,0),P(x,HF+.8,0)];if(q[1][0]<0||q[0][0]>1080)continue;flach(q,WELT?'#11131d':'#e9ebf3');for(const i of[1,2,3])kante(q[i],q[(i+1)%4],w,C.pen,x*3+i);kante(q[1],P(x+1.9,HF,0),w,C.pen,x)}
 const st=px<60?1.9:.95;for(let y=HF,r=0;y>y0;y-=st,r++){const a=P(-xr,y,0),b=P(xr,y,0);if(M.max(a[1],b[1])<0||M.min(a[1],b[1])>1920)continue;kante(a,b,w*.45,C.pen,r+200);for(let x=-xr+(r%2)*st;x<xr;x+=st*2){const c=P(x,y,0),d=P(x,y-st,0);if(c[0]<-px*2||c[0]>1080+px)continue;if(f1(x*3+r*7)>.25)ln([c,d],w*.45,C.pen,x+r*9);if(f1(x*5+r*13)>.86)zz([c,P(x+st*2,y,0),P(x+st*2,y-st,0),d],C.pen,w*.35,px*.13+3,.8,x+r,.35)}}}
const seil=(a,b,w,sd=1)=>{ln([a,b],w,WELT?'#e8b820':'#8a6a10',sd,.95,1)};
function zelt(x,z,b,h,sd,o={}){const c=o.sturz||0,q=(X,Y)=>P(x+X*b*(1+.25*c),Y*h*(1-.86*c)+.05*S_(T*18+X*9)*c*(1-c)*4,z),k=c*.5*S_(c*7),A=[q(-1,0),q(-.55+k,.55+.2*c),q(-.05+k,1),q(.5+k,.6-.1*c),q(1,0)],px=A[0][2],w=M.max(1.5,px*.03);eck(A,2,sd);voll('#0e1018');zz(A,'#5d6684',w*.4,px*.12,1.2,sd,.6);ln([...A,A[0]],w,C.pen,sd);const t=q(k,1);if(c<.5){ln([t,q(-.22,0)],w*.8,C.pen,sd+3);ln([t,q(.2,0)],w*.8,C.pen,sd+4);ln([t,[t[0],t[1]-px*.35]],w,C.pen,sd+5);const f=S_(T*8+sd)*px*.06;ln([[t[0],t[1]-px*.35],[t[0]+px*.3,t[1]-px*.27+f],[t[0],t[1]-px*.18]],w*.7,C.pen,sd+6)}return{t,px,A}}
// ---------- Kopf voller Pfeile: Pfeile stecken in der Puppe, Spitze im Stroh
const steck=(R,n,sd,len=.34,v=0)=>{const b=[R.sch,R.m,R.kp,R.bein.V[1],R.bein.H[1]];for(let i=0;i<n;i++){const c=b[i%5],a=-H2-.2+(f1(sd+i)-.5)*2.6+v*S_(T*46+i)*.09,x=c[0]+(f1(sd+i+.2)-.5)*R.px*.13,y=c[1]+(f1(sd+i+.4)-.3)*R.px*.2,L=R.px*len*(.8+.4*f1(sd+i+.6));pfeil([x+C_(a)*L,y+S_(a)*L],[x,y],M.max(1.5,R.px*.013),1,0)}};
// ==================================================== Szenen
function s0(){ // Held nah, dann reißt es die Kamera weg: die Seite ist bis zum Rand voll
 const u=eio(el(T,.30,.86)),l=(a,b)=>a*M.pow(b/a,u);cam([lerp(-.5,0,u),H+lerp(.95,9.2,u),-l(1.5,13.5)],[lerp(.03,0,u),H+lerp(.66,.4,u),0],1500,lerp(520,800,u));grund(0,0,l(5,1));heer();mauerOben(13);
 for(const x of[-5.2,-3.9,-2.6,2.5,3.6,5])fig(POSE.schleich(.1+f1(x)),{x,y:H,z:.6,h:x<0?.4:2.7,typ:'a',sd:x,e:{a:1,m:'o'}});
 fig(POSE.steh(T),{x:0,y:H,z:0,h:.12,hk:T>.2?-.35:.12,typ:'g',wind:.75+.2*S_(T*5),e:{a:1.25,px:.9,b:-.25,m:T>.16?'o':'-',mo:1+.4*S_(T*20)},nach:R=>{}})}
function s1(){ // letzter Pfeil, und der Radiergummi holt ihn auch noch
 cam([0,.88,-1.14+.07*el(T,1.38,1.2)],[.02,.815,0],1500,560);grund(0,0,2.2);const t=T,z=eo(el(t,1.38,.17)),weg_=el(t,1.62,.42),p=POSE.steh(t);const J0=KOERPER(p).schulter;p.aV=MISCH({a:[-2.6,-3.4]},{a:ik(J0,[.255,.80+.01*S_(t*9)],-1)},z).a;p.aH=[-.35,.55];p.k=t>2.1?.12:-.06;
 const leer=t>1.70,sch=t>2.12;fig(p,{x:-.06,y:0,z:0,h:0,hk:sch?-1.25:-.35,typ:'g',wind:.35,frei:'V',e:{a:sch?(t>2.36&&t<2.44?.1:1.35):leer?1.5:1,px:sch?0:.8,py:sch?0:.3,b:leer?-.35:.3,bh:leer?.18:0,m:sch?'u':leer?'l':'g',mo:1.1},
  vor:R=>{const w=k=>R.W(k,.02),a=w([-.07,.40]),b=w([-.155,.79]),dx=R.px*.055,wk=S_(t*30)*M.exp(-(t-1.38)*6)*8;const q=[[a[0]-dx+wk,a[1]],[a[0]+dx+wk,a[1]+8],[b[0]+dx,b[1]+8],[b[0]-dx,b[1]]];eck(q,2,3);voll(C.bg);zz(q,C.pen,4,24,.9,4,.7);ln([...q,q[0]],9,C.pen,4);kreis(b[0],b[1]+3,dx,dx*.36,8,C.pen,C.dk,6);
   if(t>2.05){const m=t-2.05,x=b[0]+10+m*60+S_(m*13)*44,y=b[1]-50-m*640+S_(m*19)*20,f=M.abs(S_(t*34));for(const s of[-1,1]){kreis(x+s*34*f,y-14,34*f+4,27,4,C.pen,C.bg,s);kreis(x+s*21*f,y+19,20*f+3,16,3.5,C.pen,C.bg,s+4)}ln([[x,y-20],[x,y+20]],7,C.pen,9);for(let i=0;i<5;i++){const o=el(t,2.05+i*.05,.5);if(o>0&&o<1)kreis(b[0]-20+i*14-o*40,b[1]-20-o*90-i*8,12*(1-o),10*(1-o),3,C.pen,0,i)}}},
  nach:R=>{const a=R.arm.V[2],L=R.px*.31,y0=a[1]-L,y1=a[1]+L*.62,yr=lerp(y0-40,a[1]-R.px*.045,weg_);
   g.save();g.globalAlpha=.16;ln([[a[0],y0],[a[0],a[1]]],34,C.rot,3,.16*(weg_>0));g.restore();g.save();g.beginPath();g.rect(0,weg_>0?yr:-99,1080,1920);g.clip();pfeil([a[0],y1],[a[0],y0],15);g.restore();if(weg_>=1)ln([[a[0]-12,yr+6],[a[0]+2,yr-8],[a[0]+13,yr+5]],7,C.rot,8);faust(a[0],a[1],R.px*.04,H2+.05);
   const rein=eo(el(t,1.52,.10)),raus=ei(el(t,2.08,.16)),wisch=S_((t-1.62)*TAU*4.9)*92*(weg_>0&&weg_<1);if(rein>0&&raus<1){g.save();g.translate(a[0]+lerp(900,40,rein)+wisch+raus*900,yr-70-raus*200);g.rotate(-.5+wisch*.0012);const q=[[-130,-88],[210,-88],[210,88],[-130,88]];eck(q,2,2);voll('#fdfdfb');eck([[40,-88],[210,-88],[210,88],[40,88]],2,2);voll('#bcc9ee');zz([[40,-88],[210,-88],[210,88],[40,88]],C.pen,3,22,.4,3,.5);ln([...q,q[0]],9,C.pen,5);ln([[40,-88],[40,88]],6,C.pen,6);ln([[-128,60],[-60,86]],4,C.pen,7);g.restore()}
   for(let i=0;i<26;i++){const t0=1.64+i*.016,o=t-t0;if(o>0&&o<.9){const x=a[0]+(f1(i)-.5)*220+(f1(i+.4)-.5)*340*o,y=lerp(y0,a[1],i/26)+900*o*o-120*o;ln([[x-9,y],[x+9*f1(i+.2),y+7]],7,i%3?'#8d97c4':C.rot,i,.85)}}}})}
// Seile mit Puppen. Reihen: [x, Länge, Start, Tiefe]
const SEILE=[];for(let i=0;i<44;i++)for(let k=0;k<5;k++){const x=(i-21.5)*.86+(hash(i+k*50)-.5)*.3;if(M.abs(x)<.6&&k==0)continue;SEILE.push({x,l:2.0+k*2.75+hash(i*3+k)*1.5,t0:3.02+M.abs(x)*.028+(4-k)*.03+hash(i+k*9)*.16,z:-.45-k*.05,i:i*5+k})}
SEILE.sort((a,b)=>b.z-a.z);
// Tragegurt: Seil gabelt sich ueber dem Kopf und laeuft unter beiden Armen um die Brust, nie an Kopf oder Hals
const GAB=1.31,gurt=(R,i)=>{const p=R.px,w=M.max(1,p*.016),f=[R.kp[0],R.kp[1]-p*.42],l=[R.sch[0]-p*.17,R.sch[1]+p*.065],q=[R.sch[0]+p*.17,R.sch[1]+p*.065];seil(f,l,w,i);seil(f,q,w,i+1);ln([l,[R.sch[0],R.sch[1]+p*.095],q],w*1.5,WELT?'#e8b820':'#8a6a10',i+2,1)};
function puppe(x,y,z,i,o={}){const p=o.p||POSE.puppe(T*(o.v||1),i);return fig(p,{x,y,z,h:-H2+.35*S_(T*1.1+i*2)+(i%2?.5:-.4),typ:'p',sd:i,e:{x:1,a:0},...o,nach:R=>{gurt(R,i);o.nach&&o.nach(R)}})}
function s2(){ // Nacht wird hingekritzelt; erst eine Gestalt, dann Hunderte
 const u=eo(el(T,3.10,.55)),yq=HF-1.15-5.2*(kf(T,[[2.60,0],[2.76,.16,eo],[2.9,.18],[3.05,.42,eo],[3.21,.44],[3.5,1,eo]]));cam([lerp(.9,0,u),lerp(HF-1.2,8.6,u),-lerp(2.5,24.5,u)],[0,lerp(yq+.72,10.6,u),0],1500,lerp(560,600,u),540,lerp(-.03,0,u));grund(0,0,lerp(3,1,u));mauerVorn(24,-3);
 nacht(0,1920,30,.55,el(T,2.56,.45),.42,9);nacht(0,1920,38,-.35,el(T,2.75,.5),.26,7,60);
 for(const s of SEILE){const w=el(T,s.t0,.42);if(w<=0)continue;const y=HF-.2-s.l*back(w)-.72,sw=.10*S_(T*3+s.i),a=P(s.x,HF,-.1),b=P(s.x+sw,y+1.40,s.z);if(b[0]<-40||b[0]>1120)continue;seil(a,b,M.max(1.1,a[2]*.018),s.i);puppe(s.x+sw,y-.3,s.z,s.i,{S:1.3})}
 for(let i=-8;i<9;i++){if(!i)continue;const p=POSE.steh();p.aV=[.9,1.1+.2*S_(T*12+i)];p.aH=[.7,1.0];fig(p,{x:i*1.9+.6,y:HF+.02,z:.4,h:-H2,typ:'a',sd:i,e:{a:1,m:'-'}})}
 const q=.06*S_(T*4.2),ho=P(-.0,HF+.42,-.12),pk=P(q,yq+GAB,-.5);seil(ho,pk,M.max(1.6,ho[2]*.022),3);
 const p=POSE.steh(T);p.r=.2;const J=KOERPER(p).schulter;p.aV=ik(J,[.24,.42+.03*S_(T*12)],1);p.aH=ik(J,[.20,.36-.03*S_(T*12)],1);fig(p,{x:0,y:HF,z:.16,h:-H2+.2,typ:'g',wind:.6,e:{a:1,py:.9,b:.25,m:'s'}});if(ho[2]>120)faust(ho[0],ho[1],ho[2]*.045,H2);
 puppe(q,yq,-.5,1,{h:-H2+.3*S_(T*1.6)})}
function zugphase(t){const q=(t-3.82)/.6105,p=q-M.floor(q);return p<.28?.6+p/.28*.4:lerp(0,.6,ss((p-.28)/.72))}
function s3(){ // Bogenschützen, Schuss auf 3,82 / 4,43; ein Pfeil verirrt sich in die Schrift
 const u=el(T,3.82,1.25);cam([lerp(-.62,-.35,u),.95,-2.0],[lerp(.42,.60,u),.86,1.2],1500,600,540,.02);if(T>=4.43){const k2=q=>cam([-1.6+.35*q,2.7+.25*q,-3.3],[.75,.75,2.2],1350,640);var weg2=new Set();for(const q of[0,.5,1]){k2(q);for(let r=0;r<13;r++)for(let i=0;i<13;i++){const k=P(i-5+(r%2)*.45,.95,r*1.25-.6);if(k[1]>930||(k[0]>850&&k[1]>700))weg2.add(1+i+r*20)}}k2(el(T,4.43,.61))}grund(0,0,2.4);boden(-1.6,60,40,1.5);nacht(0,1000,30,.55,1,.40,9);nacht(0,1000,40,-.35,1,.25,7,60);
 for(let k=0;k<2;k++){const t0=3.82+k*.6105,o=T-t0;if(o<0)continue;for(let i=0;i<90;i++){const v=9+5*f1(i+k*200),x0=-3+f1(i+.3)*15,z0=1+f1(i+.6)*17,q=o-f1(i+.8)*.05;if(q<0)continue;const X=x0+v*.55*q,Y=1+v*q*1.15-3*q*q,a=P(X,Y,z0),b=P(X+.30,Y+.62-q*.3,z0);if(a[1]>-200)pfeil(a,b,M.max(1.3,a[2]*.013))}}
 const L=[];if(T>=4.43)for(let r=0;r<13;r++)for(let i=0;i<13;i++)L.push([i*1.0-5+(r%2)*.45,r*1.25-.6,1+i+r*20]);else for(let r=0;r<4;r++)for(let i=0;i<11;i++)L.push([i*.86+r*-.55-(r?.35:0),i*1.5+r*3.1+(r?.4:0),i+r*20]);L.sort((a,b)=>b[1]-a[1]);
 for(const[x,z,i]of L){if(weg2&&weg2.has(i))continue;const du=i?(f1(i)-.5)*.05:0,q=zugphase(T-M.abs(du)),zg=q<.6?M.pow(q/.6,.7):M.max(0,1-(q-.6)/.07);fig(POSE.schiess(q),{x,y:0,z,h:0,hk:-.45,typ:'f',sd:i,frei:'VH',e:{a:zg>.6?.6:1.1,px:.9,py:-.7,b:.4,m:zg>.6?'-':'s'},nach:R=>bogen(R,zg,q<.6)})}
 const o=schlag(T);if(o<.13){const p=P(.36,1.05,0);for(let i=0;i<7;i++){const a=-1.35+i*.26;ln([[p[0]+C_(a)*(70+o*900),p[1]+S_(a)*(70+o*900)],[p[0]+C_(a)*(150+o*1500),p[1]+S_(a)*(150+o*1500)]],8,C.pen,i,.9)}}}
const ZIEL=[...Array(190).keys()].map(i=>{const d=i<34?5.10+hash(i)*.3:i<92?5.62+hash(i)*.09:i<120?5.75+hash(i)*.45:5.12+hash(i)*.9;return{t:d,k:i%9,a:hash(i+.2)-.5,b:hash(i+.5),x:(hash(i+.7)-.5)*8,y:(hash(i+.9)-.5)*8,wand:i%3==0||i>119,s:i}});
function s4(){ // im Pfeilschwarm mitfliegen, Einschlag auf 5,65
 const u=eio(el(T,4.96,.66)),nach=el(T,5.65,.62);cam([lerp(-2.5,.1,u),lerp(5.5,8.7,u),lerp(-15,-4.0,u)+nach*.35],[0,8.8,0],1500,560,540,lerp(.14,0,u)+.02*S_(T*3));grund(0,0,lerp(1,3,u));mauerVorn(15,0);nacht(0,1920,30,.55,1,.40,9);nacht(0,1920,38,-.35,1,.24,7,60);
 const PU=[[-2.7,9.9,-.6],[2.6,10.1,-.6],[-1.0,9.75,-.3],[1.05,9.9,-.3],[-2.1,7.2,-.7],[2.1,7.3,-.7],[-.74,7.75,-.9],[.78,7.95,-.95],[.02,8.55,-1.45]],hit=T-5.65,sw=k=>(hit>0?M.exp(-hit*2.3)*S_(hit*13+k*.8)*.55:.05*S_(T*3+k));
 PU.forEach(([x,y,z],k)=>{const dx=sw(k)*.55,a=P(x,HF,-.1),b=P(x+dx,y+GAB,z);seil(a,b,M.max(2,b[2]*.02),k);const p=POSE.puppe(T,k);p.r+=sw(k)*.8;p.k+=sw(k+1)*.9;p.aV=p.aV.map(v=>v+sw(k+2)*1.2);p.aH=p.aH.map(v=>v+sw(k+3)*1.2);p.bV=p.bV.map(v=>v+sw(k)*1.1);p.bH=p.bH.map(v=>v+sw(k+1)*.9);
  puppe(x+dx,y,z,k,{p,h:-H2+.35*(k%2?1:-1)+sw(k)*1.2,nach:R=>{for(const q of ZIEL)if(!q.wand&&q.k==k&&T>=q.t){const c=[R.sch,R.m,R.kp,R.bein.V[1]][q.s%4],xx=c[0]+q.a*R.px*.17,yy=c[1]+(q.b-.25)*R.px*.17,vb=S_((T-q.t)*85)*M.exp(-(T-q.t)*7)*.25,an=(q.a<0?M.PI:0)+(q.b-.35)*(q.a<0?-1.5:1.5)+vb,L=R.px*(.24+.12*q.b);if(q.s%5>2)continue;pfeil([xx+C_(an)*L,yy+S_(an)*L],[xx,yy],M.max(1.8,R.px*.012),1,0)}}});
  if(k>5)streu(b[0],b[1]+190,5.65+(k-6)*.05,16,430,k*20,34)});
 for(const q of ZIEL){const o=T-q.t,pk=PU[q.k],zx=q.wand?q.x:pk[0]+q.a*.2,zy=q.wand?9+q.y:pk[1]+.4+q.b*.4,zz_=q.wand?0:pk[2];if(o<0){const f=-o*24,a=P(zx+f*.02,zy-f*.10+f*f*.0006,zz_-f),b=P(zx+(f-1)*.02,zy-(f-1)*.10,zz_-f+.95);if(a[3]>.5&&b[3]>.5)pfeil(a,b,M.min(20,M.max(1.6,b[2]*.016)))}else if(q.wand){const b=P(zx,zy,0),a=P(zx+.1,zy-.28,-.7);pfeil(a,b,M.max(1.6,b[2]*.013))}}
 if(hit>0){for(const[x,y,r,t0,s]of[[70,1010,105,0,3],[985,190,90,.03,11],[300,1470,150,.02,23],[800,1560,70,.05,37]]){const o=el(hit,t0,.09);if(o>0){klecks(x,y,r*back(o),'#1d2c8c',s,.9);for(let i=0;i<2;i++){const d=eo(el(hit,.12+i*.1,.5))*(90+i*60);ln([[x-20+i*45,y+r*.5],[x-18+i*45,y+r*.7+d]],13,'#1d2c8c',i,.9,1)}}}}}
function koecher(x,y,h,sd,n=9){const b=h*.2;for(let i=0;i<n;i++){const a=-H2+(f1(sd+i)-.5)*.7,x0=x+(f1(sd+i+.4)-.5)*b*1.3,L=h*(.38+.22*f1(sd+i+.7)),w=h*.018;pfeil([x0+C_(a)*L,y-h+S_(a)*L],[x0,y-h+20],w)}const q=[[x-b,y-h],[x+b,y-h],[x+b*.8,y],[x-b*.8,y]];eck(q,2,sd);voll(C.bg);zz(q,C.pen,h*.012,h*.07,.8,sd,.65);ln([...q,q[0]],h*.024,C.pen,sd);ln([[x-b,y-h*.8],[x+b,y-h*.8]],h*.02,C.pen,sd+3)}
function s5(){ // Wendung: Stroh. Er zieht auf 6,88 den Pfeil heraus
 const pop=6.88,o=T-pop,ruck=o<0?S_(T*38)*.008*el(T,6.35,.4):0;cam([lerp(-.05,.03,el(T,6.27,1.2)),.88,-1.36],[.02,.79,0],1500,560,540,o>0?-.02*M.exp(-o*7):0);grund(0,0,2);
 for(const[x,z,i]of[[-1.15,2.2,5],[1.25,2.4,6],[-.45,2.7,7],[.55,2.9,8]])puppe(x,-.25,z,i,{h:-H2,nach:R=>steck(R,11,i*9)});
 for(let i=0;i<4;i++)koecher([120,930,500,720][i],[1010,1000,960,985][i],[300,320,230,240][i],i*13+4,11);
 const wo=o>0?M.exp(-o*4)*S_(o*20)*.12:-ruck*3,pp=POSE.puppe(0,0);pp.r=wo+.02;pp.k=.12+wo*1.5;pp.aV=[1.35+wo,1.25];pp.aH=[-1.35+wo,-1.25];let ansatz;
 fig(pp,{x:-.21,y:.03,z:0,h:-H2+.35,typ:'p',sd:3,e:{x:1,a:0},nach:R=>{steck({...R,kp:R.m},5,31,.23,o>0&&o<.3?1:0);for(let i=0;i<5;i++)halme(R.sch[0]+(i-2)*70,R.sch[1]+90+(i%2)*170,95,6,M.PI+(i-2)*.5,2.6,i*9,5);ansatz=[R.sch[0]+R.px*.045,R.sch[1]+R.px*.075]}});
 const p=POSE.steh(T),J=KOERPER(p),z0=[.335-ruck*2,.70],z1=[.23+.02*S_(T*5),1.04],w=o<0?0:back(el(o,0,.2));p.r=lerp(-.10-ruck*4,-.02,w);p.h[0]+=.01;const JJ=KOERPER(p).schulter;p.aV=ik(JJ,[lerp(z0[0],z1[0],w),lerp(z0[1],z1[1],w)],o<0?1:-1);p.aH=o<0?ik(JJ,[.30,.655],1):[-.5,.75];p.k=o>0?-.1+.05*S_(T*14):.05;
 fig(p,{x:.27,y:0,z:-.05,h:M.PI,hk:o>.12?-2.0:-2.7,typ:'g',wind:.3,frei:'V',e:{a:o<0?.75:o>.3&&o<.42?.05:1.05,lach:1,px:o<0?-.9:-.2,b:o<0?.4:-.25,bh:o>0?.1:0,m:'g'},nach:R=>{const a=R.arm.V[2],L=R.px*.40;if(o<0){pfeil([a[0]+R.px*.10,a[1]-12],[ansatz[0],ansatz[1]],15)}else{const an=lerp(M.PI*.98,M.PI*1.42,w);pfeil([a[0]-C_(an)*L*.45,a[1]-S_(an)*L*.45],[a[0]+C_(an)*L*.6,a[1]+S_(an)*L*.6],15);halme(a[0]+C_(an)*L*.52,a[1]+S_(an)*L*.52,60,7,an,3,4,6)}faust(a[0],a[1],R.px*.042,o<0?.1:-H2+.5);if(o<0){const b=R.arm.H[2];faust(b[0],b[1]-R.px*.03,R.px*.04,.1)}}});
 streu(ansatz[0],ansatz[1],pop,46,620,3,58);for(let i=0;i<16;i++){const q=(T*.5+f1(i))%1;halme(ansatz[0]-160+f1(i+.4)*260+S_(T*3+i)*20,ansatz[1]+40+q*560,34,1,T*4+i,0,i,4)}}
// gemeinsame Hängepuppe für Falle und Drop
const KNAH=k=>cam([0,lerp(8.95,9.05,k),lerp(-2.9,-.60,k)],[0,lerp(8.72,9.03,k),0],1500,lerp(560,600,k));
function haengt(k,o){for(const[x,y,z,i]of[[-.60,8.20,1.0,4],[.66,8.05,1.1,5],[-1.02,8.75,1.9,6],[1.08,8.70,2.0,7],[-.55,9.05,2.9,8],[.62,9.1,3.1,9],[-1.5,8.1,2.4,10],[1.55,8.0,2.5,11],[-1.75,9.3,3.6,12],[1.75,9.3,3.7,13],[-.1,9.6,4.2,14],[-1.05,9.75,4.6,15],[1.1,9.75,4.6,16]].reverse()){const a=P(x,HF,z);seil(a,P(x,y+GAB,z),M.max(1.5,a[2]*.03),i);puppe(x,y,z,i,o.f?o.f(i):{v:.35})}
 seil(P(0,HF,.05),P(0,8.1+GAB,.03),M.max(5,14*k+5),2)}
function s6(){ // fast dunkel, still. Einer lacht und winkt ab
 KNAH(.06*el(T,7.49,.61));grund(0,0,1.6);nacht(0,1920,24,.5,1,.55,10);nacht(0,1920,28,-.5,1,.5,9,60);haengt(0,{});const p=POSE.puppe(T*.35,0);puppe(0,8.1,0,0,{p,h:-H2});
 g.save();g.globalCompositeOperation='multiply';flach([[0,0],[1080,0],[1080,1920],[0,1920]],'#39457f',.93);g.restore();flach([[0,0],[1080,0],[1080,1920],[0,1920]],'#04050f',.12+.30*ss(el(T,7.6,.42)));
 const c=K;cam([0,.8,-1.95],[0,.72,0],1500,1190);const q=POSE.lache(T);q.aH=[1.5+.3*S_(T*15),2.0+.55*S_(T*15)];const L=P(-.30,.40,0);g.save();const d=g.createRadialGradient(L[0],L[1],10,L[0],L[1],430);d.addColorStop(0,'rgba(255,226,60,.62)');d.addColorStop(1,'rgba(255,226,60,0)');g.fillStyle=d;g.fillRect(0,600,1080,1320);g.restore();
 q.aV=[-.35,-.1];fig(q,{x:-.12,y:0,z:0,h:0,hk:-1.15,typ:'f',sd:4,frei:'V',e:{a:.1,lach:1,b:-.2,m:'l',mo:1+.35*S_(T*17)},nach:R=>{const a=R.arm.V[2];ln([a,[a[0],a[1]+34]],5,C.pen,2);kreis(a[0],a[1]+82,38,48,7,C.pen,'#ffe95a',4);ln([[a[0]-24,a[1]+40],[a[0]+24,a[1]+40]],9,C.pen,5);faust(a[0],a[1],20,0)}});
 K=c}
function s7(){ // DROP: Tinte flutet das Heft, Kreide auf Schwarz, die Augen gehen auf
 const o=T-8.1,k=eo(el(T,8.08,.17));KNAH(lerp(.06,.93,k)+.02*o+.085*back(el(T,8.405,.12)));grund(0,0,2+o);haengt(k,{f:i=>{const a=el(T,8.22+(i-4)*.034,.07);return{e:a>0?{gl:1,a:back(a)*(f1(i+M.floor(T*6))>.93?.1:1)}:{x:1,a:0},v:.5}}});
 const p=POSE.puppe(T*.3,0);p.k=lerp(.38,-.02,back(el(T,8.12,.2)));p.r=.05*S_(o*9);p.k+=.10*M.exp(-M.max(0,T-8.405)*7)*(T>8.405)*S_((T-8.405)*22);{const h=.5*back(el(T,8.405,.14));p.aV=p.aV.map(v=>v+h);p.aH=p.aH.map(v=>v-h)}const a=el(T,8.085,.09),z=1;puppe(0,8.1,0,0,{p,h:-H2,e:{gl:1,a:M.max(.25,back(a))*z,px:.35*kf(T,[[8.25,0],[8.33,-1],[8.45,-1],[8.52,.8]]),b:.32,bh:.12}});streu(540,260,8.1,40,900,5,80)}
function flut(o){// Tintenrand vor der schwarzen Welt; nur 3 bis 4 Bilder lang
 const R=lerp(160,1500,M.pow(el(o,-.045,.17),.8)),p=[];for(let i=0;i<46;i++){const q=TAU*i/46,e=1+(i%2?.10:-.02)+.35*M.pow(f1(i+3),4);p.push([540+C_(q)*R*e,560+S_(q)*R*e*1.05])}return{p,R}}
function maenner(L,f){L.sort((a,b)=>b[1]-a[1]);for(const m of L)f(m)}
const LAUF=[...Array(70).keys()].map(i=>[(hash(i+.3)-.5)*13,1.0+i*.24+hash(i+.6)*.3,i]);
function s8(){ // alle lassen los, landen auf 9,07, rennen; der General mittendrin
 const u=eio(el(T,8.71,.42));cam([0,lerp(6.2,.95,u),-lerp(9.4,6.3,u)],[0,lerp(5.6,.98,u),0],1500,lerp(560,610,u),540);grund();mauerVorn(12,0);boden(-6,0,14,1.4);
 const L=[...Array(40).keys()].map(i=>({x:((i*.618+.09)%1-.5)*9,z:-.5-((i*.755)%1)*3.6,i})).filter(m=>M.abs(m.x)>.55||m.z>-1.5);L.push({x:0,z:-3.3,i:-1});
 maenner(L.map(m=>[m.x,m.z,m]),([x,z,{i}])=>{const ge=i<0,y0=ge?6.2:2+f1(i+.8)*7,la=ge?9.07:9.0+f1(i+.15)*.12,fd=M.sqrt(y0/30),q=M.max(0,T-(la-fd)),y=M.max(0,y0-30*q*q),nl=T-la,a=P(x,HF,-.1);
  if(!ge){if(q<=0)seil(a,P(x,y0+GAB,z),2.4,i);else{const w=S_(q*15+i)*.35;seil(a,P(x+w,y0+1.2+q*5,z*.5),2,i)}}
  const l={x,y,z,h:-H2,typ:ge?'g':'m',sd:i+3,wind:ge&&nl<0?.99:.6,e:ge?{a:.9,b:.5,m:nl<0?'l':'g'}:{gl:1,a:1,b:.3}};
  if(!ge&&q<=0)l.nach=R=>gurt(R,i);if(ge){l.frei='V';l.nach=R=>schwert(R,'V',nl<0?-2.1:-.9)}
  if(nl<0)fig(MISCH(POSE.puppe(0,i),{...POSE.schreck(T),k:0},el(q,0,.1)),l);else if(nl<.13||ge){const p=POSE.schleich(.1);p.h[1]-=.07*M.exp(-nl*9);if(ge){p.aV=[-1.1,-1.5];p.r=.5}fig(p,l);const c=P(x,0,z),k=ge?2.4:1;if(nl<.3)for(const s of[-1,1])for(let e=0;e<(ge?4:1);e++)ln([[c[0]+s*(20+nl*500)*k,c[1]-e*14],[c[0]+s*(50+nl*900)*k,c[1]-10-nl*90*k-e*34]],ge?7:3,C.pen,i+s+e,.8*(1-nl/.3))}else{l.z=z-(nl-.13)*7;fig(POSE.lauf(T*2.2+f1(i)),l)}})}
function s9(){ // die Welle: auf uns zu, an uns vorbei; zweiter Schnitt auf 9,93 tiefer und näher
 const b=T>=9.93,o=T-9.32,v=6.4,cz=-1.7,W=10;cam([b?.14:-.1,b?.40:1.30,cz],[0,b?.95:.74,1.6],b?1050:1180,b?640:600,540);grund(0,0,1+o);boden(-1.4,40,20,1.2,.6);
 for(let i=0;i<9;i++)glut(i*135,b?640:380,190,'f',.18);
 const L=LAUF.map(([x,z,i])=>{const zz=(((i*.618*W-o*v)%W)+W)%W+cz+.55;const X=((i*.7549)%1<.5?-1:1)*((zz>1.6?.12:.50)+M.pow((i*.5698)%1,1.4)*(1.2+M.max(0,zz-cz)*.42));return[X,zz,i]});L.push([0,lerp(1.1,-.25,ss(el(T,9.32,1.2))),-1]);
 maenner(L,([x,z,i])=>{if(i<0){const sp=b?el(T,9.93,.61):0,p=b?MISCH(POSE.lauf(T*2.2),{...POSE.hieb(.34),bV:[1.5,.2],bH:[-.7,-1.5],f:[.3,-.8]},ss(M.min(1,sp*4))):POSE.lauf(T*2.2);if(!b)p.aV=[2.5,2.9];else p.aV=[2.55,2.8];fig(p,{x,y:b?S_(sp*M.PI*.8)*.34:0,z,h:-H2+.28,hk:-H2+.1,typ:'g',wind:.95,frei:'V',e:{a:.9,b:.5,m:'l',mo:.9},nach:R=>schwert(R,'V',b?-1.15+.25*S_(sp*3):-1.3)});return}
  const p=POSE.lauf(T*2.15+f1(i));if(i%3==0)p.aV=[2.3+.2*S_(T*9+i),2.8];fig(p,{x,y:0,z,h:-H2+(f1(i+5)-.5)*.3,typ:'m',sd:i,e:{gl:1,a:.9,b:.3},frei:'V',nach:R=>{if(i%3==0)schwert(R,'V',-1.5+.3*S_(T*9+i),.45);else if(i%7==1){const a=R.arm.V[2];feuer(a[0],a[1]-R.px*.1,R.px*.13,R.px*.24,i,3)}}})});
 for(let i=0;i<22;i++){const q=(T*2.6+f1(i))%1,a=TAU*f1(i+.4),d=180+q*q*1100;ln([[540+C_(a)*d,600+S_(a)*d],[540+C_(a)*d*1.18,600+S_(a)*d*1.18]],2+q*6,C.pen,i,.35*q)}}
function lager(n=1){for(let i=0;i<7;i++){const x=-9+i*3.1+f1(i)*.8;zelt(x,9+f1(i+3)*4,1.5,1.9,i);if(n&&i%2==0){const p=P(x+.6,0,8);feuer(p[0],p[1],p[2]*1.0,p[2]*1.7,i,5)}}}
function s10(){ // Leine durch (10,54), Zelt fällt
 const o=T-10.54,c=el(T,10.60,.42);cam([-.35+o*.25,.95,-2.5],[.28,.9,1],1450,590,540,-.05+.03*o);grund(0,0,1.5);boden(-2,40,20,1.2,.55);lager();const z=zelt(1.0,1.5,1.15,2.0,3,{sturz:c<1?c*c*(1.9-.9*c):1}),a=P(-.35,.02,.35),s=P(-.02,.80,.75);
 for(let i=0;i<4;i++){const q=el(T,10.62+i*.05,.4);if(c>.3)ln([[P(-.2+i*.6,0,1.4)[0],P(0,.06,1.4)[1]-q*70],[P(-.35+i*.75,0,1.4)[0]-q*60,P(0,.3,1.4)[1]-q*110]],6,C.pen,i,.5*(1-q))}
 if(o<.045)seil(a,z.t,9,2);else{const w=S_(o*24)*50*M.exp(-o*4);ln([a,[a[0]+40+w,a[1]-90],[a[0]+90-w,a[1]-60+o*150]],8,'#e8b820',3);ln([z.t,[z.t[0]-90+w,z.t[1]+30],[z.t[0]-150,z.t[1]+100-w]],8,'#e8b820',4)}
 if(c>.55){const f=S_(T*30)*12;kreis(z.t[0]+30,z.t[1]+45+f,70,46,7,C.pen,'#0e1018',4);kopf(z.t[0]+210,z.t[1]+95+f*.4,54,.5,-.5,.8,'f',{a:1.5,b:-.4,m:'l'},3)}
 const u=lerp(.42,.60,eo(el(T,10.52,.09))),p=POSE.hieb(u),J=KOERPER(p);fig(p,{x:-.55,y:0,z:.2,h:0,hk:-.5,typ:'m',sd:2,frei:'V',e:{gl:1,a:.9,b:.35},nach:R=>{schwert(R,'V',lerp(-1.2,.65,eo(el(T,10.50,.12))),.52)}});
 if(o<.2){const q=P(-.3,.98,.2),r=q[2]*.62,f=1-o/.2;g.save();g.globalCompositeOperation='lighter';for(const[w,c2,al]of[[70,'#8fb0ff',.25],[26,'#dfe8ff',.8]]){g.strokeStyle=c2;g.globalAlpha=al*f;g.lineWidth=w*f+2;g.beginPath();g.ellipse(q[0]-60,q[1]+110,r,r*1.05,0,-1.5+o*3,1.0);g.stroke()}g.restore()}}
function s11(){ // Fackel landet auf 11,15, das Zelt geht hoch
 const o=T-11.15,b=eo(el(T,11.15,.16));cam([.5-o*.5,1.05,-3.4],[0,1.15,1],1450,600,540,.05);grund(0,0,1.3);boden(-3,40,20,1.2,.55);glut(540,620,900,'f',.30*b);lager();
 const z=zelt(.05,1.2,1.35,2.15,7,{sturz:.25*ss(el(T,11.4,.4))}),q=P(0,.05,1.15);feuer(q[0],q[1],z.px*2.3*b,z.px*(2.9*b),4,9);if(T>11.45){const x=P(-2.4,0,3),e=eo(el(T,11.45,.14));feuer(x[0],x[1],x[2]*2.2,x[2]*2.6*e,8,6)}
 if(o<.12){const f=P(-.15,1.7-o*4,1.1);feuer(f[0],f[1],110,190,2,4)}for(let i=0;i<40;i++){const u=(o*1.1+f1(i)*.9),h=u*900*(.5+f1(i+.4));if(u<1.2)glut(540+(f1(i+.2)-.5)*620+S_(T*5+i)*40,950-h,16+14*f1(i+.7),'e',.9*(1-u/1.3))}
 fig(POSE.lauf(T*2.2),{x:-1.05+o*2.6,y:0,z:-.6,h:.1,typ:'m',sd:5,e:{gl:1,a:1,b:.3},nach:R=>{}});fig(MISCH(POSE.lauf(T*2.5),{aV:[2.6+.4*S_(T*20),3.0],aH:[2.4-.4*S_(T*20),2.9]},1),{x:.65+o*2.0,y:0,z:-.2,h:.05,hk:-1.4,typ:'f',sd:9,e:{a:1.6,b:-.5,m:'l',mo:1.2}})}
function s12(){ // Nachthemd
 const o=T-11.76,sp=el(T,11.78,.36),y=S_(sp*M.PI)*.34;cam([.05,.95,-2.5],[.03,.98,0],1500,560,540);grund(0,0,1.7);const w=[P(-1.5,0,1.6),P(-.9,1.45,1.6),P(0,2.05,1.6),P(.9,1.45,1.6),P(1.5,0,1.6)];eck(w,2,1);voll('#10131f');zz(w,'#4a5270',3,46,1.1,1,.6);ln([...w,w[0]],9,C.pen,2);
 for(let i=0;i<9;i++){const a=el(T,11.78+i*.035,.06),x=[-.62,.66,-.86,.9,-.45,.5,-1.1,1.12,.1][i],yy=[.95,1.0,.55,.62,1.36,1.38,.95,1.0,1.62][i],q=P(x,yy,1.2),r=30;if(a>0)for(const s of[-1,1]){glut(q[0]+s*22,q[1],54,'e',.8*a);kreis(q[0]+s*22,q[1],12,9*back(a)+1,0,0,'#fff6c0',i+s)}}
 const b=[P(-.62,.22,.1),P(.62,.22,.1),P(.62,.02,.1),P(-.62,.02,.1)];eck(b,2,3);voll('#141829');zz(b,'#7c86ab',4,30,.3,3,.7);ln([...b,b[0]],9,C.pen,4);kreis(P(-.5,.29,.1)[0],P(0,.29,.1)[1],95,42,8,C.pen,'#20253a',5);
 fig(POSE.schreck(T),{x:0,y:.16+y*.9,z:0,h:-H2+.25,typ:'n',sd:2,lat:[.21,.27+.02*S_(T*25)],e:{a:1.7,b:-.5,bh:.2,px:.5*S_(T*31),m:'l',mo:1.5,hut:S_(sp*M.PI*.8)*1.5}});const f=P(.05,.24,-.1);{const d=[[f[0]-250,f[1]+30],[f[0]-215,f[1]-60-y*190],[f[0]-60,f[1]-95-y*90+S_(T*26)*14],[f[0]+90,f[1]-70-y*210],[f[0]+245,f[1]-90-y*120+S_(T*22)*14],[f[0]+285,f[1]+30]];eck(d,3,6);voll('#1c2340');zz(d,'#8b96c4',4,34,-.6,6,.6);ln([...d,d[0]],8,C.pen,6)}
 if(o<.3)for(let i=0;i<12;i++){const a=TAU*i/12+.2,d=330+o*700;ln([[540+C_(a)*d,520+S_(a)*d],[540+C_(a)*(d+90),520+S_(a)*(d+90)]],9,'#ffd21a',i,.9*(1-o/.3))}}
function s13(){ // Sprung durchs Feuer
 const o=el(T,12.37,.61),e=eo(o);cam([.25,.6,-2.7],[0,1.12,0],1300,600,540,-.05+.1*o);grund(0,0,1+o);glut(540,640,1000,'f',.2);for(let i=0;i<5;i++){const q=P(-2.8+i*1.4,0,2.2+f1(i)*.5);feuer(q[0],q[1],q[2]*1.6,q[2]*(2.3+.5*f1(i+2)),i*3,6)}
 for(const x of[-1.1,1.15]){const q=P(x+(x>0?.3:-.3)*e,0,.7);feuer(q[0],q[1],q[2]*1.2,q[2]*1.6,x*5,6)}
 const p=MISCH({...POSE.hieb(.2),bV:[1.55,.35],bH:[-.75,-1.35],f:[.3,-.9]},{...POSE.hieb(.40),bV:[1.75,.7],bH:[-.5,-1.6],f:[.4,-.9]},o);p.h=[0,.44];p.r=.18;p.aH=[-1.3,-.7+.3*S_(T*8)];
 fig(p,{x:0,y:.40+S_((.2+o*.75)*M.PI)*.34-.16*o,z:lerp(.5,-1.2,e*.6+o*.4),h:-H2+.55,hk:-H2+.1,typ:'g',wind:.98,frei:'V',e:{a:.9,b:.55,m:'g'},nach:R=>schwert(R,'V',-1.15+.35*o,.6)});
 for(const x of[-.62,.72]){const q=P(x*(1+.9*e),-.25,-.9);feuer(q[0],q[1]+80,q[2]*.55,q[2]*.62,x*9,4)}
 for(let i=0;i<34;i++){const a=TAU*f1(i),d=120+e*(300+700*f1(i+.3));glut(540+C_(a)*d,660+S_(a)*d*1.1,14+18*f1(i+.6),'e',.85*(1-o*.6))}}
function s14(){ // Umkehr von Bild 1: das Lichtermeer reißt auf
 const o=T-12.98,u=ss(el(T,12.98,1.22));cam([0,H+lerp(8.4,12,u),-lerp(12.5,14.5,u)],[0,H+.4,lerp(0,1.5,u)],1500,lerp(790,850,u));grund(0,0,1);
 for(let i=0;i<8;i++){const p=P((f1(i)-.5)*26*(1+i*.3),0,17+i*11);if(p[1]>-50)feuer(p[0],p[1],p[2]*2.6,p[2]*3.6*eo(el(T,12.7+i*.13,.3)),i*4,5)}
 heer(o+.10);for(let i=0;i<120;i++){const v=o*(17+15*f1(i+.2)),a=(f1(i+.6)-.5)*2.0,d=2+f1(i)*9+v,x=S_(a)*d*1.2,z=8+C_(a)*d,p=P(x,M.abs(S_(T*10+i))*.2,z),s=p[2];if(p[0]<0||p[0]>1080)continue;const l=S_(T*19+i)*s*.2;eck([[p[0]-s*.16,p[1]-s*.8],[p[0]+s*.16,p[1]-s*.8],[p[0]+s*.2,p[1]-s*.3],[p[0]-s*.2,p[1]-s*.3]]);voll('#07080c');g.strokeStyle='#e8b820';g.lineWidth=M.max(1.2,s*.05);g.stroke();ln([[p[0]-l,p[1]],[p[0],p[1]-s*.35],[p[0]+l,p[1]]],M.max(1.2,s*.06),'#e8b820',i);kreis(p[0],p[1]-s*.95,s*.17,s*.17,M.max(1,s*.05),'#e8b820','#1d1b1c',i)}
 mauerOben(13);const p=POSE.hieb(.40);p.aV=[2.9,3.0+.12*S_(T*20)];fig(p,{x:0,y:H,z:0,h:.5,typ:'g',wind:.95,e:{a:1,b:.3,m:'g'},frei:'V',nach:R=>schwert(R,'V',-1.45)});for(const x of[-5,-3.8,-2.5,2.4,3.7,5]){const q=POSE.schreck(T);q.r=0;fig(q,{x,y:H+M.abs(S_(T*10.3+x))*.35,z:.5,h:x<0?.4:2.7,typ:'a',sd:x})}}
function s15(){ // Pointe: die Puppe blinzelt
 const o=T-14.2;cam([lerp(-.2,-.42,el(T,14.2,1.2)),H+1.0,-lerp(2.15,1.72,ss(el(T,14.2,1.2)))],[.20,H+.70,0],1500,570);grund(0,0,3);
 for(let i=0;i<5;i++){const p=P(-9+i*5+f1(i)*3,0,38+i*5);feuer(p[0],p[1],p[2]*3,p[2]*4.2,i*4,5)}heer(1.25+o*.8);mauerOben(9);
 const bl=T>14.93&&T<15.09,ar=T>15.12,pp=POSE.puppe(T*.5,0);pp.k=bl||ar?.10:.30;pp.r=.03;const st=[P(.56,H,.12),P(.56,H+1.25,.12)];ln(st,16,C.pen,4);
 puppe(.56,H+.06,.06,4,{p:pp,h:-H2-.12,e:bl?{gl:1,a:T<14.96||T>15.05?.45:1,px:-.8}:{x:1,a:0},nach:R=>steck({...R,kp:R.m},6,77,.2)});
 const p=POSE.steh(T),J=KOERPER(p).schulter;p.aV=ik(J,[.25,.735],1);p.aH=[-.35,.3];p.k=ar?-.16:.02;p.r=ar?-.07:.03;fig(p,{x:.12,y:H,z:-.12,h:0,hk:ar?-.25:lerp(-1.3,-.9,el(T,14.3,.3)),typ:'g',wind:.7+.2*S_(T*5),e:ar?{a:1.6,px:1,b:-.45,bh:.2,m:'o',mo:1.3}:{a:T>14.42&&T<14.5?.05:.9,px:-.2,b:-.12,m:'g'}});if(bl)glut(P(.56,H+1.0,0)[0],P(0,H+1.0,0)[1],260,'e',.3)}
// ==================================================== Schrift und Ablauf
function text(){for(const[a,b,z1,z2,t2,gr]of TXT){if(T<a-.001||T>=b)continue;const w=890,h1=M.min(gr?104:86,w/laenge(z1)),h2=M.min(gr?118:98,w/laenge(z2)),y1=1085,y2=y1+h1+(gr?62:58);let dx=0,dr=0;const tr=T-4.56;if(z2[0]=='V'&&tr>0){dr=M.exp(-tr*6)*S_(tr*34)*.07;dx=M.exp(-tr*8)*14}
  g.save();g.translate(520-dx,y1+100);g.rotate(-.012+dr);g.translate(-520,-y1-100);g.lineCap=g.lineJoin='round';schrift(z1,515,y1,h1,WELT?'#f4f6ff':'#1b2670',a==0?-1:a-.02);schrift(z2,515,y2,h2,C.rot,t2-.02);
  if(T>=t2&&a!=8.1){const u=eo(el(T,t2+.12,.16)),W=laenge(z2)*h2;if(u>0)ln([[515-W/2,y2+h2+26],[515-W/2+W*u*.5,y2+h2+19],[515-W/2+W*u,y2+h2+25]],9,C.rot,7)}
  if(z2[0]=='V'&&tr>-.06){const k=el(tr,-.06,.06),e=[790,y2+34],q=[e[0]+230,e[1]-330],v=(1-k)*500;pfeil([q[0]+v*.6-dr*300,q[1]-v],[e[0]+v*.6,e[1]-v],13);if(tr<.12)for(let i=0;i<5;i++){const a=-2.6+i*.5;ln([[e[0]+C_(a)*40,e[1]+S_(a)*40],[e[0]+C_(a)*90,e[1]+S_(a)*90]],8,'#1b2670',i)}}g.restore()}
 if(T<ORT[1]){g.lineCap=g.lineJoin='round';schrift(ORT[2],515,1300,31,'#1b2670',-1,{dick:.17})}}
function bild(){const s=T<1.38?s0:T<2.6?s1:T<3.82?s2:T<5.04?s3:T<6.27?s4:T<7.49?s5:T<8.1?s6:T<8.71?s7:T<9.32?s8:T<10.54?s9:T<11.15?s10:T<11.76?s11:T<12.37?s12:T<12.98?s13:T<14.2?s14:s15;g.save();
 let wk=0;for(const[t0,a]of[[1.38,14],[2.6,14],[3.82,10],[4.43,10],[5.65,26],[6.88,14],[8.1,38],[9.07,24],[9.93,16],[10.54,18],[11.15,18],[12.98,16]])if(T>=t0)wk+=a*M.exp(-(T-t0)*11);g.translate(540+S_(T*71)*wk,960+C_(T*83)*wk);g.rotate((K.roll||0)*0+S_(T*57)*wk*.0006);g.scale(1+wk*.0016+.012,1+wk*.0016+.012);g.translate(-540,-960);g.lineCap=g.lineJoin='round';s();g.restore()}
function welt(w){WELT=w;C=w?KRE:PAP;const q=schlag(T);BP=1+.35*M.exp(-q*9)*(T<7.4||T>8.1)}
function finish(){if(WELT){g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.55;const x=M.floor(r1(3)*300),y=M.floor(r1(4)*300);g.translate(-x,-y);g.fillStyle=finish.p||(finish.p=g.createPattern(KORN,'repeat'));g.fillRect(x,y,1080,1920);g.restore()}
 const d=g.createRadialGradient(540,760,620,540,960,1250);d.addColorStop(0,'rgba(0,0,0,0)');d.addColorStop(1,WELT?'rgba(0,0,0,.6)':'rgba(70,60,30,.20)');g.fillStyle=d;g.fillRect(0,0,1080,1920)}
window.render=t=>{T=t;const b=M.round(t*24);B=M.floor(b/3)%97;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.lineCap=g.lineJoin='round';
 const o=T-8.1;if(o>-.045&&o<.13){welt(0);const t0=T;T=M.min(T,8.09);bild();T=t0;finish();const f=flut(o);klecks(540,560,f.R*1.02,'#0b0c13',9,1,46);g.save();weg(f.p);g.clip();welt(1);s7Bild();finish();g.restore()}else{welt(T>=8.1?1:0);bild();finish()}text()};
function s7Bild(){const t=T;T=M.max(T,8.1);bild();T=t}
window.READY=true;
