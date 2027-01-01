// Welt: Grenze (Mauer z=0, West z>0, Hinterlandmauer z=-30, Ost z<-30), Haeuser, Leichtflieger, Bruder-Zeichen
const quad=(x0,y0,x1,y1,z)=>[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],bodenF=(x0,z0,x1,z1,y=0)=>[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]];
// Quader: nur die der Kamera zugewandten Seiten
const quader=(x0,x1,y0,y1,z0,z1,vf,sf,of,w=5,l)=>{const O=KA.o,L=l||lin();if(O[1]>y1)fr(bodenF(x0,z0,x1,z1,y1),of||vf,w,L,hin());if(O[0]<x0)fr([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],sf,w,L,hin());if(O[0]>x1)fr([[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],sf,w,L,hin());if(O[2]<z0)fr(quad(x0,y0,x1,y1,z0),vf,w,L,hin());if(O[2]>z1)fr(quad(x0,y0,x1,y1,z1),vf,w,L,hin())};
const haus=(x0,x1,h,z0,z1,sd,o={})=>{quader(x0,x1,0,h,z0,z1,o.f||SW,o.s||SW,SW,4,o.l||(N?GR:WS));const zz=KA.o[2]<z0?z0-.02:z1+.02;for(let y=1.6;y<h-1.6;y+=3)for(let x=x0+1;x<x1-1.4;x+=2.4){const q=hash(x*3.1+y*7.7+sd);if(q<(o.an??.3))fr(quad(x,y,x+1.2,y+1.6,zz),o.fe||WS,0)}
 if(o.dach!==0){const m=(z0+z1)/2;for(const[a,b]of KA.o[2]<m?[[z1,m],[z0,m]]:[[z0,m],[z1,m]]){fr([[x0-.3,h,a],[x1+.3,h,a],[x1+.3,h+3,b],[x0-.3,h+3,b]],SW,4,o.l||(N?GR:WS));if(o.ziegel)for(let i=1;i<7;i++)lin3([x0-.3,h+3*i/7,lerp(a,b,i/7)],[x1+.3,h+3*i/7,lerp(a,b,i/7)],.05,GR)}}};
const baum=(x,z,h,sd,c)=>{const p=pr([x,0,z]);if(p[2]<1)return;const s=p[3]*h,R=[];for(let i=0;i<9;i++){const a=i/8*TAU+sd,e=i<8?1:0,cx=p[0]+cos(a)*s*.27*e,cy=p[1]-s*.64+sin(a)*s*.23*e,r=s*(e?.15+.06*hash(i*3+sd):.28);R.push([...Array(12)].map((_,k)=>[cx+r*cos(k*TAU/12),cy+r*sin(k*TAU/12)]))}fuell(ek([[p[0]-s*.03,p[1]],[p[0]+s*.03,p[1]],[p[0]+s*.02,p[1]-s*.5],[p[0]-s*.02,p[1]-s*.5]]),c);const q=uni(R);X.lineJoin='round';X.strokeStyle=N?GR:WS;X.lineWidth=6;X.stroke(q);fuell(q,c)};
const mauer=(z,h,rohr,x0=-90,x1=90)=>{if(rohr==1){fr(quad(x0,0,x1,h,z),WS,7,SW);const c=KA.o[0];for(let x=floor((c-40)/1.2)*1.2;x<c+40;x+=1.2)if(x>x0&&x<x1)lin3([x,0,z],[x,h-.2,z],.05,SW);for(let i=floor((c-24)/2.6);i<(c+24)/2.6;i++){const x=i*2.6+hash(i*3)*2,y=h*.2+hash(i)*h*.5;lin3([x,y,z],[x+.5+hash(i*7),y,z],.035,SW)}fr([[x0,h-.28,z],[x1,h-.28,z],[x1,h+.14,z],[x0,h+.14,z]],WS,8,SW);lin3([x0,h-.17,z],[x1,h-.17,z],.13,SW)}else{fr(quad(x0,0,x1,h,z),GR,7,SW);const c=KA.o[0];for(let x=floor((c-40)/2.4)*2.4;x<c+40;x+=2.4)lin3([x,0,z],[x,h,z],.06,SW);lin3([x0,h,z],[x1,h,z],.16,SW)}};
const lampe=(x,z,t)=>{const h=6.2,c=N?WS:SW;const a=pr([x,h,z]);if(a[2]<.6)return;lin3([x,0,z],[x,h,z],.2,SW);lin3([x,0,z],[x,h,z],.1,N?WS:SW);lin3([x,h,z],[x+1.4,h+.35,z],.13,c);const b=pr([x+1.6,h+.3,z]),r=b[3]*.36;if(N){X.fillStyle='rgba(248,246,240,.16)';X.beginPath();X.arc(b[0],b[1],r*4,0,7);X.fill()}X.lineWidth=max(2,r*.3);X.strokeStyle=SW;X.beginPath();X.ellipse(b[0],b[1],r*1.5,r*.8,0,0,7);X.stroke();X.fillStyle=WS;X.fill()};
const turm=(x,z)=>{quader(x-.6,x+.6,0,7,z-.6,z+.6,SW,SW,SW,4,WS);quader(x-1.7,x+1.7,7,9.6,z-1.7,z+1.7,SW,SW,SW,5,WS);for(const zz of[z-1.72,z+1.72])if((KA.o[2]<z)==(zz<z))for(let i=0;i<3;i++)fr(quad(x-1.4+i,7.9,x-.6+i,9,zz),WS,0);quader(x-1.9,x+1.9,9.6,9.9,z-1.9,z+1.9,SW,SW,SW,4,WS)};
// o: turm x, ohne Haeuser usw.
const grenze=(t,o={})=>{const cx=KA.o[0],cz=KA.o[2],Q=[],zu=(z,f)=>Q.push([z,f]),dun=o.dun||SW;
 fr(bodenF(-160,0,160,200),dun);fr(bodenF(-160,-160,160,-30),dun);const na=o.nacht,BL=na?GR:SW,LZ=o.lz??-12;fr(bodenF(-160,-30,160,0),na?SW:WS);if(na)for(let i=-6;i<7;i++)for(const[r,c]of[[7.4,ton(.4,WS)],[5.4,WS]]){const P=[];for(let j=0;j<30;j++){const a=j/30*TAU;P.push([i*13+(o.lx||0)+1.5+r*cos(a)*1.05,0,clamp(LZ+r*sin(a)*.95,-29.8,-.1)])}fr(P,c,0)}
 if(!na)fr(bodenF(-160,-20,160,-16.4),GR);for(let x=floor((cx-50)/1.6)*1.6;x<cx+50;x+=1.6)lin3([x,0,-20],[x,0,-16.4],.07,BL);lin3([-160,0,-20],[160,0,-20],.12,BL);lin3([-160,0,-16.4],[160,0,-16.4],.12,BL);
 for(const z of[-3,-4.2,-5.4,-6.6,-7.8,-9,-10.2,-23.5,-24.7])lin3([-90,0,z],[90,0,z],.06,BL);
 fr(bodenF(-160,-1.6,160,-.0),na?'#55545a':'#c9c7c2');
 for(let i=0;i<9;i++){const s=i*3.3+5;zu(26+hash(s)*14,()=>haus(-62+i*14,-62+i*14+11,8+8*hash(s+1),26+hash(s)*14,40+hash(s)*14,s,{an:o.west??.35}))}
 if(!o.kahl)for(let i=0;i<16;i++)zu(6+hash(i*3)*9,()=>baum(-48+i*6.4+hash(i)*3,6+hash(i*3)*9,4.5+3*hash(i*7),i,SW));
 zu(0,()=>mauer(0,3.6,1));zu(-30,()=>mauer(-30,2.9,0));
 for(let i=-6;i<7;i++)zu(LZ,()=>lampe(i*13+(o.lx||0),LZ,t));
 if(o.turm!=null)zu(-14,()=>turm(o.turm,-14));
 if(o.zaun!==0)zu(-26,()=>{for(let x=floor((cx-30)/3)*3;x<cx+30;x+=3)lin3([x,0,-26],[x,2.1,-26],.08,SW);for(const y of[.7,1.4,2])lin3([-70,y,-26],[70,y,-26],.035,SW)});
 for(let i=0;i<8;i++)if(!o.ohneOst)zu(-40-hash(i)*3,()=>haus(-58+i*15,-58+i*15+(i==4?0:12),7+6*hash(i*5+2),-52,-40-hash(i)*3,i*7+2,{an:.42,ziegel:1}));
 if(o.dazu)o.dazu(zu);
 Q.sort((a,b)=>abs(b[0]-cz)-abs(a[0]-cz));for(const[z,f]of Q)f()};
// Himmel: Horizontglut als Punktverlauf
const himmel=(yh,k=1)=>{if(N)verlauf(-30,yh-620*k,1110,yh+20,(x,y)=>clamp((y-(yh-620*k))/(620*k))**1.4*.98,WS);else verlauf(-30,-30,1110,yh*.75,(x,y)=>clamp(1-y/(yh*.75))*.72,SW)};
// Leichtflieger: Stoffflaeche auf Rohren, zwei Sitze nebeneinander, einer bleibt leer. o {p Ort, g Kurs (PI/2 = auf uns zu), roll, nick, a Pilot, m, t}
const flieger=o=>{const g=o.g??PI/2,cn=cos(o.nick||0),sn=sin(o.nick||0),cr=cos(o.roll||0),sr=sin(o.roll||0),F0=[cos(g),0,-sin(g)],R0=[-sin(g),0,-cos(g)],U0=[0,1,0];
 const F=[0,1,2].map(i=>F0[i]*cn+U0[i]*sn),U1=[0,1,2].map(i=>U0[i]*cn-F0[i]*sn),R=[0,1,2].map(i=>R0[i]*cr+U1[i]*sr),U=[0,1,2].map(i=>U1[i]*cr-R0[i]*sr),T=(f,u,r)=>[0,1,2].map(i=>o.p[i]+F[i]*f+U[i]*u+R[i]*r),Q=[],zu=(p,f,b=0)=>Q.push([tief(p)+b,f]),rohr=(a,b,w=.07)=>zu(mi(a,b,.5),()=>{lin3(a,b,w*2,SW);lin3(a,b,w,WS)}),lw=clamp(pr(o.p)[3]*.05,2,9),t=o.t;
 const H=1.78,du=r=>H+.05*abs(r)+.05*sin(t*7+abs(r))*(abs(r)/5);
 for(const s of[1,-1]){const L=[];for(let i=0;i<=5;i++)L.push([T(.75-.03*i*i*.4,du(i),s*i*.76),T(-.95+.03*i*i*.3,du(i)-.1-.04*sin(t*13+i),s*i*.76)]);const P=L.map(q=>q[0]).concat(L.map(q=>q[1]).reverse());
  zu(T(-.1,H,s*2.5),()=>{const q=fr(P,WS,lw*3.2,N?WS:SW);if(!q)return;X.strokeStyle=SW;X.lineWidth=lw*1.6;X.stroke(q);X.save();X.clip(q);
   for(let i=0;i<5;i++){const c=[.55-1.3*hash(i*3+s),.6+i*1.02],B=[];for(let j=0;j<9;j++){const a=j/9*TAU,r=.3+.32*hash(j*5+i*3+s);B.push(pr(T(c[0]+r*sin(a)*.9,du(c[1])-.05,s*.76*(c[1]+r*cos(a)*1.3))))}if(!B.some(b=>b[2]<.2))fuell(kv(B),i%2?GR:SW)}
   for(let i=1;i<5;i++)lin3(L[i][0],L[i][1],.035,SW);
   const c=T(-.1,du(2.9)-.06,s*2.3),a=R.map(x=>x*.88),b=F.map(x=>x*.78);fr(rstern(c,a,b,1.32),WS);fr(rstern(c,a,b,1.05),RT,lw*.9,SW);X.restore();lin3(L[0][0],L[5][0],.13,SW);lin3(L[0][0],L[5][0],.05,WS)});
  rohr(T(.35,du(2.6),s*2),T(.1,-.35,s*.55),.05);rohr(T(-.6,du(2.6),s*2),T(-.2,-.35,s*.55),.05)}
 // Rahmen, Leitwerk
 rohr(T(.6,H,0),T(-4.6,1.05,0),.1);rohr(T(.7,H,0),T(1.35,-.35,0),.07);rohr(T(1.35,-.35,0),T(-.4,-.35,.5));rohr(T(1.35,-.35,0),T(-.4,-.35,-.5));rohr(T(-.4,-.35,.5),T(-.6,H,0));rohr(T(-.4,-.35,-.5),T(-.6,H,0));
 zu(T(-4.5,1.1,0),()=>{fr([T(-4,1.1,-1.3),T(-4,1.1,1.3),T(-4.8,1.1,1.1),T(-4.8,1.1,-1.1)],WS,lw,N?WS:SW);fr([T(-3.7,1.1,0),T(-4.5,2.6,0),T(-5.0,2.6,0),T(-4.9,1.1,0)],WS,lw,SW);fr(rstern(T(-4.55,1.75,0),F.map(x=>x*.42),U.map(x=>x*.42)),RT,lw*.6,SW)});
 // Propeller hinter den Sitzen
 zu(T(-.9,1.1,0),()=>{const c=pr(T(-.95,1.05,0));if(c[2]<.4)return;const r=.78*c[3];X.lineWidth=lw*.8;X.strokeStyle=lin();X.stroke(kreis(c[0],c[1],r));for(let i=0;i<3;i++){const a=t*41+i*.16,x=cos(a)*r,y=sin(a)*r;ink([[c[0]-x,c[1]-y],[c[0],c[1]],[c[0]+x,c[1]+y]],r*.13,i?GR:lin())}form(kreis(c[0],c[1],r*.26),M.sw,lw)});
 // Raeder
 for(const[f,r]of[[1.35,0],[-.35,.85],[-.35,-.85]]){rohr(T(f,-.35,r*.55),T(f,-.75,r),.06);zu(T(f,-.8,r),()=>{const A=pr(T(f,-.8,r-.07)),B=pr(T(f,-.8,r+.07));if(A[2]<.4||B[2]<.4)return;const q=uni([],[huell([[A[0],A[1],.24*A[3]],[B[0],B[1],.24*B[3]]])]);form(q,{f:SW,l:WS},lw*.7);fuell(kreis((A[0]+B[0])/2,(A[1]+B[1])/2,.1*A[3]),WS)})}
 // Sitze: leerer Platz bleibt sichtbar leer
 for(const s of[1,-1]){const r=s*.4,m={f:s==(o.sitz||1)||o.gast?SW:WS,l:s==(o.sitz||1)||o.gast?WS:SW};zu(T(-.25,.2,r),()=>{const L=[T(-.18,-.12,r-.33),T(-.18,-.12,r+.33),T(-.42,.85,r+.3),T(-.42,.85,r-.3)];fr(L,m.f,lw*1.4,m.l);if(m.f==WS)for(let i=1;i<5;i++)lin3(mi(L[0],L[3],i/5),mi(L[1],L[2],i/5),.045,SW)},.12);zu(T(.05,-.1,r),()=>fr([T(-.18,-.14,r-.33),T(-.18,-.14,r+.33),T(.38,-.08,r+.33),T(.38,-.08,r-.33)],m.f,lw*1.4,m.l))}
 const h=2.15,hi=T(-.08,.04,(o.sitz||1)*.4);
 if(!o.leer)zu(T(.1,.3,(o.sitz||1)*.4),()=>mann({x:hi[0],y:hi[1]-.48*h,z:hi[2],h,g,kipp:-(o.roll||0),nick:-(o.nick||0),a:o.a,helm:1,t,p:{h:[0,.48],r:-.12,k:.1,aV:[.75,1.45],aH:[.8,1.5],bV:[1.5,.5],bH:[1.5,.42],f:[.3,.3]},s:{aV:[-.1,-.35],aH:[-.1,-.35]},w:GRIFF,m:o.m}),-.1);
 if(o.gast){const r=-(o.sitz||1)*.4,hg=T(-.08,.04,r);zu(T(.1,.3,r),()=>mann({x:hg[0],y:hg[1]-.48*h,z:hg[2],h,g,kipp:-(o.roll||0),nick:-(o.nick||0),a:o.gast,helm:1,t:t+3,p:{h:[0,.48],r:-.12,k:.1,aV:[.75,1.45],aH:[.8,1.5],bV:[1.5,.5],bH:[1.5,.42],f:[.3,.3]},s:{aV:[-.1,-.35],aH:[-.1,-.35]},w:GRIFF,m:o.mg||o.m}),-.1);rohr(T(.62,-.35,r),T(.62,.28,r),.045)}
 const st=T(.62,.28,(o.sitz||1)*.4);rohr(T(.62,-.35,(o.sitz||1)*.4),st,.045);
 Q.sort((a,b)=>b[0]-a[0]);for(const q of Q)q[1]()};
// Bruder-Zeichen: drei Koepfe; an 0..1 = leuchtet auf
const zeichen=(x,y,r,an,t,o={})=>{['eins','zwei','drei'].forEach((a,i)=>{const u=an[i],cx=x+i*r*2.35,p=u>0&&u<1?1+.35*sin(PI*u):1,q=(o.puls&&i==2)?1+.09*o.puls:1;X.save();X.translate(cx,y);X.scale(p*q,p*q);const k=kreis(0,0,r);X.strokeStyle=N?SW:WS;X.lineWidth=r*.42;X.stroke(k);X.strokeStyle=u>0?(N?WS:SW):GR;X.lineWidth=r*.2;X.stroke(k);fuell(k,u>0?WS:'#55545a');X.clip(k);const M0=M,N0=N;N=0;M=MAT();const E={r:[1,0,0],d:[0,1,0],f:[0,0,1]};if(!(u>0)){X.globalAlpha=1;const g=(f,l)=>({f,l,s:0,t:0});M=mit({},M,{sw:g(a=='eins'?'#2e2d33':'#3a3940','#2e2d33'),hell:g('#8b8a88','#2e2d33'),grau:g('#77767a','#2e2d33'),haut:g('#8f8e8c','#2e2d33')})}
  form(kv([[-r*.95,r*1.2],[-r*.7,r*.62],[0,r*.45],[r*.7,r*.62],[r*.95,r*1.2]]),a=='eins'?M.sw:a=='zwei'?M.hell:M.grau,3);kopf([0,r*.12],r*.68,E,a,{o:1,z:0},0,.3,o.helm&&i<2&&u>0?1:0);if(!(u>0)){fuell(kreis(0,0,r*1.2),'rgba(60,59,66,.42)')}M=M0;N=N0;X.restore()})};

// Blattwerk: spitze Blaetter mit Mittelrippe, wiegen im Wind
const laub=(x,y,b,h,n,sd,t,g=70)=>{for(let i=0;i<n;i++){const a=hash(i*3+sd)*TAU+.12*sin(t*2+i),px=x+(hash(i*7+sd)-.5)*b+6*sin(t*2.3+i),py=y+(hash(i*11+sd)-.5)*h,l=g*(.7+.8*hash(i*5+sd)),c=cos(a),s=sin(a),w=l*.3,q=kv([[px-c*l,py-s*l],[px-c*l*.2-s*w,py-s*l*.2+c*w],[px+c*l,py+s*l],[px-c*l*.2+s*w,py-s*l*.2-c*w]]),z=hash(i*13+sd);X.strokeStyle=SW;X.lineWidth=9;X.stroke(q);X.strokeStyle=z>.55?GR:'#55545a';X.lineWidth=4;X.stroke(q);fuell(q,z>.86?GR:SW);ink([[px-c*l*.8,py-s*l*.8],[px+c*l*.8,py+s*l*.8]],3.4,z>.86?SW:z>.55?GR:'#55545a',1)}};
// Stahlseil: dick, rot, mit Drall und schwarzer Kante; Faden: duenn
const stahl=(a,b,w,n=0)=>{lin3(a,b,w*1.75,SW);lin3(a,b,w,RT);const D=nr(pl(b,a,-1)),A=pl(a,b,-1),L=hypot(...A);if(n)for(let i=0;i<n;i++){const p=pl(a,D,i/n*L),e=pr(p),f=pr(pl(p,D,w*1.3));if(e[2]<.15||f[2]<.15)continue;const r=w*.5*e[3];if(r<2.5)continue;const dx=f[0]-e[0],dy=f[1]-e[1],l=hypot(dx,dy)||1;ink([[e[0]-dy/l*r,e[1]+dx/l*r],[f[0]+dy/l*r,f[1]-dx/l*r]],r*.4,SW,2)}};
const faden=(P,w=5)=>{const q=P.map(p=>pr(p));for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1];if(a[2]<.12||b[2]<.12)continue;X.lineCap='round';X.strokeStyle=N?SW:WS;X.lineWidth=w*2.2;X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.stroke()}for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1];if(a[2]<.12||b[2]<.12)continue;X.strokeStyle=RT;X.lineWidth=w;X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.stroke()}X.lineCap='butt'};
