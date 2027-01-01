// Einstellungen 7 bis 15 des langen Reels (nur mit lang.js). Jede ist eine reine Funktion der Zeit.
const schlag=(t,k=9)=>exp(-(((t-.16)%.6105+.6105)%.6105)*k); // 1 auf jedem Schlag, faellt schnell ab
const staub=(x,y,u,n,sd,g,w=1)=>{if(u<0||u>.9)return;const L=[];for(let i=0;i<n;i++){const a=-PI*(.02+.96*hash(i*3+sd)),v=(.35+hash(i*7+sd)),r=g*1.9*v*(1-exp(-u*3.2))*w,k=g*(.35+.65*hash(i*5+sd))*(1-exp(-u*9))*pow(max(0,1-u/.9),.45);if(k>g*.12)L.push(kreis(x+cos(a)*r*1.5,y+sin(a)*r*.5,k))}X.lineJoin='round';X.strokeStyle=SW;X.lineWidth=9;L.forEach(q=>X.stroke(q));L.forEach(q=>fuell(q,WS));X.save();const z=new Path2D;L.forEach(q=>z.addPath(q));X.clip(z);X.translate(g*.16,g*.22);X.restore()};
// Laufpose: ph = Phase
const lauf=(ph,k=1)=>{const b=p=>{const s=sin(p),c=cos(p);return[.18+.78*s*k,.18+.78*s*k-.35-1.05*max(0,c)*k]};const a=p=>{const s=sin(p);return[-.75*s*k,-.75*s*k+1.45]};return PO({r:.2,k:-.12,bV:b(ph),bH:b(ph+PI),aV:a(ph),aH:a(ph+PI),f:[.1,.1],h:[0,.48+.03*abs(sin(ph))]})};
// Stoppuhr, laeuft ab dem Aufsetzen hoch; zeigt bei Schlag 58 0:50
const AUF=B(46)+.1,uhr=t=>{const s=clamp((t-AUF)/(B(58)-AUF))*50,u=t-B(46),e=elastic(u*3.4+.01,1,1.2,5);X.save();X.translate(134,196);X.scale(e,e);form(uni([],[[[-9,-66],[9,-66],[9,-44],[-9,-44]]]),M.hell,5);form(kreis(0,0,46),M.hell,7);for(let i=0;i<12;i++){const a=i/12*TAU;ink([[cos(a)*34,sin(a)*34],[cos(a)*41,sin(a)*41]],5,SW,2)}const a=s/60*TAU-PI/2;ink([[0,0],[cos(a)*36,sin(a)*36]],10,RT,1);fuell(kreis(0,0,7),SW);X.restore();tafel('0:'+String(floor(s)).padStart(2,'0'),208,222,64,N?SW:WS,N?WS:SW,u,{rand:N?SW:WS,r:-.03})};
// Grenzer im Turm; in Einstellung 13 derselbe Bildaufbau, nur ohne Stern im Fenster
const posten=(t,o={})=>{kam([0,.89,-1.15],[0,.87,0],0,o.f||2350,o.cx||540,o.cy||650);const w=q=>pr(q),f=ek([[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>w([x*.42,.93+y*.2,.35])).map(p=>[p[0],p[1]]));grund(SW);
 X.save();X.clip(f);fuell(f,SW);const h=w([0,.79,.35])[1],h0=w([0,1.13,.35])[1];verlauf(-30,h0-20,1110,h+20,(x,y)=>clamp((y-h0)/(h-h0))**1.5*.9,WS);if(o.innen)o.innen();X.restore();
 // Fensterrahmen
 const R=(x0,y0,x1,y1)=>fr([[x0,y0,.345],[x1,y0,.345],[x1,y1,.345],[x0,y1,.345]],'#55545a',7,WS);R(-.46,1.12,.46,1.16);R(-.46,.70,.46,.74);R(-.46,.7,-.41,1.16);R(.41,.7,.46,1.16);R(-.155,.74,-.135,1.12);R(.135,.74,.155,1.12);
 mann({x:0,y:0,z:0,g:PI/2,a:'posten',oben:1,kragen:1,p:PO({r:.0,k:.05+(o.kopf||0)+.008*sin(t*2.2)}),t,wind:0,m:mit({o:.62,z:.05,by:.95,bx:0,mund:'zu',li:1},o.m)})};
const krone=(x,z,h,r,sd,hell)=>{const p=pr([x,h,z]);if(p[2]<2)return;const s=p[3]*r,R=[];for(let i=0;i<8;i++){const a=i/7*TAU+sd,e=i<7?1:0;R.push([...Array(10)].map((_,k)=>[p[0]+cos(a)*s*.62*e+s*(e?.42:.7)*cos(k*.6283),p[1]+sin(a)*s*.56*e+s*(e?.42:.7)*sin(k*.6283)]))}const q=uni(R);X.lineJoin='round';X.strokeStyle=GR;X.lineWidth=5;X.stroke(q);fuell(q,SW);if(hell){X.save();X.clip(q);X.translate(-s*.25,-s*.3);fuell(kreis(p[0],p[1],s*.62),ton(.34,WS));X.restore()}};
// Flugbahn als gestrichelte Linie
const bahn=(fn,a,b,n,w,col)=>{for(let i=0;i<n;i+=2)lin3(fn(lerp(a,b,i/n)),fn(lerp(a,b,(i+1)/n)),w,col)};
// Reichstag 1989: vier Ecktuerme, Saeulenhalle mit Giebel, noch ohne Kuppel
const reichstag=(z=60)=>{const q=(x0,y0,x1,y1,f=WS,w=6,d=0)=>fr(quad(x0,y0,x1,y1,z+d),f,w,SW),fen=(x,y,b,h)=>{fr(quad(x-b,y,x+b,y+h,z),SW,0);const p=pr([x,y+h,z]);fuell(kreis(p[0],p[1],b*p[3]),SW)};
 q(-31,0,31,14.5);q(-32,14.5,32,16);for(const s of[-1,1]){for(const x of[13,18,23]){fen(s*x,2.2,.9,3);fen(s*x,8,1.1,3.4)}
  q(s*30-5,0,s*30+5,20);q(s*30-5.6,19,s*30+5.6,20.4);fen(s*30,3,1.3,3.5);fen(s*30,10,1.6,5);for(const k of[-1,1])q(s*30+k*4.2-.8,20.4,s*30+k*4.2+.8,22.4,GR,4);
  fr(quad(s*30+1.8,0,s*30+5,19,z),ton(.42,SW),0)}
 q(-10,0,10,15.4,'#55545a');fr([[-11,15.4,z],[11,15.4,z],[0,20.4,z]],WS,7,SW);fr([[-7.6,16.2,z],[7.6,16.2,z],[0,19.5,z]],ton(.4,SW),4,SW);q(-11,13.4,11,15.4);for(let i=0;i<6;i++)q(-9.6+i*3.84-.7,2,-9.6+i*3.84+.7,13.4,WS,5);for(let i=0;i<4;i++)q(-12-i*.8,1.5-i*.5,12+i*.8,2-i*.5,WS,4)};
SZ.push(
// 7 Der Pinsel zieht nah einen Sowjetstern auf das Leitwerk; dahinter das zweite Flugzeug, schon fertig
t=>{const a=SCHNITT[6],u=t-a,b=schlag(t);welt(0);grund();verlauf(-30,-30,1110,760,(x,y)=>clamp(.8-y/850)*(.8+.12*b),SW);kam([.02+.03*u,.93,-2.2+.06*u],[.0,.90,0],0,2080,540,640);
 for(let i=-3;i<4;i++)lin3([i*1.5,0,9],[i*1.5,5.5,9],.12,SW);for(const y of[4.1,4.9])lin3([-9,y,9],[9,y,9],.16,SW);fr(bodenF(-12,-2,12,9),'#c9c7c2',5,SW);
 flieger({p:[1.3,1.05,5.6],g:PI/2+.35,roll:0,nick:.05,a:'zwei',t:0,leer:1,sitz:-1});
 const c=[-.2,1.0,0],r=.215,SP=rstern(c,[1,0,0],[0,1,0],r),FL=[[-.72,.40,.0],[.12,.40,.0],[.09,1.36,.0],[-.34,1.36,.0]];
 fr(FL,WS,26,SW);fr(FL,WS,0);X.save();X.clip(ek(fl3(FL)));for(const[x,y,q,s]of[[-.5,.62,.16,1],[.08,.58,.1,2],[-.32,1.3,.13,3],[.12,1.28,.09,4]]){const B0=[];for(let i=0;i<9;i++){const w=i/9*TAU,k=q*(.7+.6*hash(i+s*7));B0.push(pr([x+k*cos(w)*1.3,y+k*sin(w),0]))}fuell(kv(B0),s%2?SW:GR)}
 for(let i=0;i<5;i++)lin3([-.62+i*.0,.52+i*.2,0],[.3,.52+i*.2,0],.004,GR);X.restore();for(let i=0;i<9;i++){const p=pr([.075-.002*i,.47+i*.1,0]);form(kreis(p[0],p[1],7),M.hell,3)}
 // Umriss bis Schlag 34, dann die Flaeche in fuenf Zuegen
 const e1=clamp(.32+.68*(t-a)/(B(33.6)-a)),n=e1*10,i0=min(9,floor(n)),pt=mi(SP[i0],SP[(i0+1)%10],n-i0),L=SP.slice(0,i0+1).concat([pt]),e2=clamp((t-B(33.6))/(B(35)-B(33.6)));let T=pt;
 X.save();X.clip(ek(fl3(SP)));fuell(ek(fl3(SP)),WS);const Z=[];for(let i=0;i<=8;i++){const y=lerp(r*.95,-r*.95,i/8),x=(i%2?1:-1)*r*.95;Z.push([c[0]+x,c[1]+y,0])}
 if(e2>0){const m=e2*8,j=min(7,floor(m)),q=mi(Z[j],Z[j+1],m-j),W=Z.slice(0,j+1).concat([q]);for(let i=0;i<W.length-1;i++){lin3(W[i],W[i+1],.075,RT);const p=pr(W[i+1]);fuell(kreis(p[0],p[1],.0375*p[3]),RT)}T=[c[0]+(q[0]-c[0])*lerp(.55,.12,abs(q[1]-c[1]-.02)/r),q[1],0]}X.restore();if(e2>=1){fr(SP,RT,0);T=[c[0]+r*.5,c[1]-r*.62,0]}
 for(let i=0;i<L.length-1;i++)lin3(L[i],L[i+1],.034,RT);for(const q of L){const p=pr(q);fuell(kreis(p[0],p[1],.017*p[3]),RT)}
 if(e2>=1){const g=t-B(35);fokus(...pr(c).slice(0,2),330+300*g,46,3,SW,13);const p=pr([c[0]-r*.3,c[1]+r*.25,0]);ink([[p[0]-40,p[1]+18],[p[0]+36,p[1]-22]],16,WS)}
 const zur=e2>=1?ss(clamp((t-B(35))/.35))*.05:0,dx=lerp(.16,.03,clamp((T[0]-c[0]+r)/(2*r))),ziel=[T[0]+dx+zur,T[1]-sqrt(.05-dx*dx)-zur,-.14];
 let o={x:.30,y:0,z:-.05,g:PI-.62,a:'eins',p:PO({r:.1,k:-.04,aV:[.55,1.5],aH:[.15,.75],bV:[.12,0],bH:[-.14,-.2]}),s:{aV:[.15,-.1]},t,wind:.25,w:GRIFF,m:{o:.85,z:.35,bx:-.3,by:lerp(-.3,.2,clamp((c[1]-T[1])/r)),mund:'zu',l:e2>=1?1:.3,li:1}};o=greif(o,'V',ziel,[-.2,-1,.6]);
 o.extra=(J,zu)=>{const g=J.gV,D=nr(pl(T,g,-1)),b0=pl(g,D,-.08),L2=hypot(...pl(T,g,-1)),h=pl(g,D,L2-.075),k=pl(g,D,L2-.045);zu(pr(g)[2]+.004,()=>{lin3(b0,h,.022,SW);lin3(b0,h,.012,GR);lin3(h,k,.034,SW);lin3(h,k,.024,WS);lin3(k,T,.036,SW);lin3(k,pl(T,D,-.004),.026,RT)})};const e0=o.extra;o.extra=(J,zu,q)=>{e0(J,zu);const g=J.gH;zu(pr(g)[2]+.004,()=>{const c=pl(g,[0,-.13,0]),P=(x,y)=>pl(c,[x,y,0]);for(const k of[-1,1]){lin3(g,P(.052*k,.03),.010,SW);lin3(g,P(.052*k,.03),.004,WS)}const d=[P(-.055,.035),P(.055,.035),P(.048,-.075),P(-.048,-.075)];fr(d,WS,12,SW);const p=pr(P(0,.035)),e=new Path2D;e.ellipse(p[0],p[1],.055*p[3],.016*p[3],0,0,7);X.strokeStyle=SW;X.lineWidth=10;X.stroke(e);fuell(e,RT);fr([P(-.053,.0),P(.053,.0),P(.051,-.035),P(-.051,-.035)],RT,0)})};
 // Boden: Dielen, Farbeimer, Schablone
 for(let i=-7;i<8;i++)lin3([i*.3,0,-1.9],[i*.3,0,8],.012,SW);for(let i=0;i<14;i++){const x=(floor(hash(i)*14)-7)*.3,z=-1+hash(i*3)*4;lin3([x,0,z],[x+.3,0,z],.012,SW)}
 for(const[x,z,w,c]of[[-.3,-.55,.13,RT],[-.02,-.25,.10,GR]]){const A=pr([x,0,z]),C=pr([x,.22,z]),k=w*A[3],k2=w*1.12*C[3],el=(p,r,f,l)=>{const e=new Path2D;e.ellipse(p[0],p[1],r,r*.34,0,0,7);if(l){X.strokeStyle=SW;X.lineWidth=l;X.stroke(e)}fuell(e,f)};const d=uni([],[[[A[0]-k,A[1]],[A[0]+k,A[1]],[C[0]+k2,C[1]],[C[0]-k2,C[1]]]]);X.strokeStyle=SW;X.lineWidth=14;X.stroke(d);el(A,k,WS,14);fuell(d,WS);X.save();X.clip(d);fuell(ek([[A[0]+k*.35,A[1]],[A[0]+k*1.2,A[1]],[C[0]+k2*1.2,C[1]],[C[0]+k2*.35,C[1]]]),ton(.4,SW));X.restore();el(C,k2,SW,12);el([C[0],C[1]+5],k2*.86,c)}
 mann(o)},
// 8 Turm: der Grenzer blickt nach unten, hinter ihm waechst ein roter Stern im Fenster. Schnitt, bevor klar ist, ob er etwas merkt
t=>{const a=SCHNITT[7],u=t-a,v=t-B(39),bl=ss(clamp(v/.28))*.55;welt(1);
 posten(t,{f:2350+70*u,innen:()=>{const z=lerp(66,15.5,eo(clamp(u/3.05))*.55+clamp(u/3.05)*.45);fuell(ek([[0,pr([0,.795,.35])[1]],[1080,pr([0,.795,.35])[1]],[1080,1300],[0,1300]]),WS);flieger({p:[lerp(5.2,1.95,clamp(u/3.05)),lerp(3.2,.1,clamp(u/3.05)),z],g:PI/2+.1,roll:-.5+.08*sin(t*2),nick:.85,a:'eins',t,sitz:1})},m:{by:lerp(.95,-.1,bl/.55),bx:lerp(0,.75,bl/.55),o:lerp(.62,.95,bl/.55),h:bl}});
 // Schein der Tischlampe von unten pulst leise auf den Schlag
 {const y=1400;fuell(ek([[-40,y],[1120,y-14],[1120,1960],[-40,1960]]),GR);fuell(ek([[-40,y],[1120,y-14],[1120,y+8],[-40,y+22]]),WS);verlauf(-30,y+20,1110,1960,(x,Y)=>clamp((Y-y)/700)*.9,SW);
  const B1=[[560,1500],[960,1478],[1010,1650],[590,1680]];form(ek(B1),{f:WS,l:SW},9);for(let i=1;i<6;i++){const a=mi(B1[0],B1[3],i/6.5),c=mi(B1[1],B1[2],i/6.5);ink([mi(a,c,.08),mi(a,c,i%2?.9:.7)],6,SW,2)}ink([[680,1530],[640,1610]],3,SW);
  form(ek([[110,1620],[440,1600],[470,1730],[90,1750]]),{f:SW,l:WS},6);form(kreis(285,1668,48),M.hell,5);for(let i=0;i<8;i++)fuell(kreis(285+32*cos(i*.785),1668+32*sin(i*.785),7),SW);form(kv([[95,1560],[120,1520],[200,1540],[360,1530],[440,1505],[470,1545],[440,1590],[370,1572],[200,1582],[125,1600]]),{f:SW,l:WS},6)}},
// 9 Park von oben: der Zweite kreist, der Erste sinkt in die dunkle Lichtung
t=>{const a=SCHNITT[8],u=t-a,b=schlag(t);welt(1);grund(SW);kam([-1+.5*u,42-2.2*u,-22+1.2*u],[.6,0,3.0],-.12+.02*u,1420,540,700);
 const P=[];for(let i=0;i<26;i++){const w=i/26*TAU;P.push([10.5*cos(w)*(1+.08*sin(w*3)),0,4+12.5*sin(w)*(1+.06*cos(w*4))])}fr(P,ton(.5,WS),6,GR,'#55545a');bahn(q=>[lerp(-34,-9,q)+3*sin(q*4),0,lerp(-14,-3,q)],0,1,40,.9,'#55545a');bahn(q=>[lerp(9,34,q),0,lerp(8,20,q)+2*sin(q*5)],0,1,40,.9,'#55545a');
 // Funkwellen aus dem Gebuesch am Rand: dort wartet er
 const FU=[8.6,0,-4.5],B0=[];for(let i=0;i<270;i++){const x=(hash(i*3.3)-.5)*70,z=-31+hash(i*5.9)*62;if(hypot(x/12.6,(z-4)/14.6)>1)B0.push([x,z,3+3*hash(i),1.9+1.5*hash(i*7),i])}
 const eq=clamp(u/2.95),eo2=q=>{const e=q;return[lerp(-6.2,-3.0,e),lerp(20,1.6,pow(e,.9)),lerp(-9.0,1.2,e)]},E=eo2(eq),sh=q=>pr([q[0]+1.5,0,q[2]+1.5]);
 {const s=sh(E),r=s[3];fuell(ek([[-3.8,.2],[3.8,.2],[3.8,-1.3],[.3,-1.3],[.2,-4.6],[1.1,-5.2],[-1.1,-5.2],[-.2,-4.6],[-.3,-1.3],[-3.8,-1.3]].map(([x,y])=>{const w=.75;return[s[0]+r*(x*cos(w)+y*sin(w)),s[1]-r*.8*(y*cos(w)-x*sin(w))]})),SW)}
 B0.sort((p,q)=>q[1]-p[1]);for(const[x,z,h,r,i]of B0)krone(x,z,h,r,i,hash(i*2)>.55);
 for(let i=0;i<3;i++){const q=((t-.16)/1.221+i/3)%1,p=pr([FU[0],1,FU[2]]),r=20+150*q;X.strokeStyle=WS;X.lineWidth=11*(1-q);X.beginPath();X.ellipse(p[0],p[1],r,r*.72,0,0,7);X.stroke()}
 {const p=pr([FU[0],1,FU[2]]);X.save();X.translate(p[0],p[1]);const k=1+.08*b;X.scale(k,k);form(kreis(0,0,40),{f:WS,l:SW},8);X.clip(kreis(0,0,40));const N0=N,M1=M;N=0;M=MAT();form(kv([[-40,46],[-26,24],[0,17],[26,24],[40,46]]),M.grau,3);kopf([0,3],27,{r:[1,0,0],d:[0,1,0],f:[0,0,1]},'drei',{o:1.1,z:0,by:-.9},0,.2);N=N0;M=M1;X.restore()}
 const KR=w=>[2.6+5.4*cos(w),15,-3.1+2.7*sin(w)],w0=.08+.62*u,zp=KR(w0);bahn(KR,w0-2.6*clamp(.35+u/1.2),w0-.42,24,.3,WS);if(u>B(42)-a-.05)bahn(eo2,eq,min(1,eq+.75*clamp((t-B(42))/.4)),18,.26,WS);
 const Fl=()=>flieger({p:E,g:-.75+.35*sin(eq*3),roll:-.28,nick:-.22*(1-eq),a:'eins',t,sitz:1}),Zw=()=>flieger({p:zp,g:-(w0+PI/2),roll:.42,nick:0,a:'zwei',t,sitz:-1});if(E[1]<zp[1]){Fl();Zw()}else{Zw();Fl()}},
// 10 Der Dritte rennt gross auf uns zu (Schritt auf jedem halben Schlag), neben ihm setzt die Maschine auf; die Uhr laeuft
t=>{const a=SCHNITT[9],u=t-a,k=t-AUF,[bx,by]=bebe(t,AUF,34),ph=(t-.16)/.30525*PI+PI/2;welt(1);X.translate(bx,by+5*abs(cos(ph)));grund(SW);const cz=-4.6*u,dist=lerp(2.95,2.3,ss(clamp(u/2.4)));kam([.1,1.02,cz],[.1,1.02,cz+5],-.05+.012*sin(ph),1180,540,790);himmel(720,1);
 for(let i=0;i<18;i++)baum(-24+i*3,19+4*hash(i),6+3.5*hash(i*3),i,SW);fr(bodenF(-60,cz-2,60,18.5),SW,6,GR);
 // Gras zieht unter ihm weg
 const G=[];for(let i=0;i<420;i++){const z=-15+34*hash(i*3.7),d=z-cz;if(d<.5||d>18)continue;G.push([(hash(i*7)-.5)*(2.5+d*1.5),z,i])}G.sort((p,q)=>q[1]-p[1]);for(const[x,z,i]of G){const p=pr([x,0,z]),s=min(150,p[3]*.17),c=i%3?GR:WS;ink([[p[0]-s*.3,p[1]],[p[0]-s*.7,p[1]-s]],max(2,s*.16),c,1);ink([[p[0],p[1]],[p[0]+s*.45,p[1]-s*1.25]],max(2,s*.16),c,1)}
 // Gebuesch, aus dem er gerade bricht
 const bu=pr([2.1,0,5.2]),bg=bu[3]*.36;laub(bu[0],bu[1]-bg*2.2,bg*7,bg*5,46,13,t*2,bg);
 const pz=cz+lerp(6.6,4.5,ss(clamp(u/2.2))),py=1.04+max(0,.34*(1-u/.1))+(k>0?.16*exp(-k*4)*abs(sin(k*9)):0);
 fokus(600,620,520,90,floor(t*12),GR,13);
 flieger({p:[-2.0,py,pz],g:PI/2+.12,roll:.05*exp(-u*2)*sin(u*14),nick:.04,a:'eins',t,sitz:1,m:{o:1.1,z:-.2,h:.5,bx:.9,mund:'schrei',auf:.3,li:1}});
 for(const[x,d]of[[-1.15,0],[-2.85,0],[-2.0,.05]]){const p=pr([x,0,pz+(d?-1.2:.4)]);staub(p[0],p[1],k-d,13,x*7,p[3]*.42)}
 // der Laeufer
 const s1=sin(ph),c1=cos(ph),bein=(s,c)=>{const o=.42+1.02*s;return[o,o-.35-1.35*max(0,c)-.25*max(0,s)]},arm=s=>[-.12-.72*s,-.12-.72*s+1.22],lz=cz+dist,lx=lerp(.62,.30,ss(clamp(u/2.4)));
 for(let i=0;i<8;i++){const ts=.16+(floor((t-.16)/.30525+.001)-i)*.30525,v=t-ts;if(ts<a-.01||v<0)continue;const c2=-4.6*(ts-a),p=pr([lx+(i%2?.12:-.12),0,c2+lerp(2.95,2.3,ss(clamp((ts-a)/2.4)))]);if(p[2]>.4)staub(p[0],p[1],v*1.3,8,i*9+3,min(150,p[3]*.17))}
 mann({x:lx,y:.07*abs(s1),z:lz,h:2.15,g:PI/2+.62,a:'drei',p:{h:[0,.48],r:.36,k:-.36,bV:bein(s1,c1),bH:bein(-s1,-c1),aV:arm(s1),aH:arm(-s1),f:[.25+.5*max(0,s1),.25+.5*max(0,-s1)]},s:{aV:[.42,.1],aH:[.42,.1]},t,wind:.8,w:GRIFF,m:{o:1.25,z:-.45,h:.7,mund:'schrei',auf:.4,bx:-.5,li:-1}});
 // Blaetter fliegen an uns vorbei
 for(let i=0;i<34;i++){const v=(u*1.5+hash(i*3))%1,ab=hash(i*7)*TAU,rr=160+1150*v*v,x=600+cos(ab)*rr,y=720+sin(ab)*rr*1.1,g=14+70*v*v,w=i+u*8*(hash(i)-.5);if(abs(x-560)<230&&y>250&&y<1150)continue;form(kv([[x-g*cos(w),y-g*sin(w)],[x-g*.34*sin(w),y+g*.34*cos(w)],[x+g*cos(w),y+g*sin(w)],[x+g*.34*sin(w),y-g*.34*cos(w)]]),i%3?M.grau:M.hell,3)}
 laub(540,1900,1400,330,46,91,t*2,135);uhr(t)},
// 11 Ruhe: zwei Gesichter. Auf Schlag 56 nur noch der Helm zwischen vier Haenden
t=>{const a=SCHNITT[10],u=t-a;welt(1);grund(SW);
 if(t<B(56)){const nah=clamp(u/3.7),bild=(x,g,w,o)=>{verlauf(-30,-30,1110,1200,(X0,y)=>clamp(1-hypot(X0-x,(y-640)*.8)/520)*.62,WS);kam([0,.885,-1.15],[0,.875,0],0,2800+170*ss(nah),x,680);mann(mit({x:0,y:.0025*sin(t*2.4+g),z:0,g,a:w,oben:1,t,wind:.35,p:PO({r:0,k:.02})},o))};
  const fA=ss(clamp((t-B(52))/.9)),fB=ss(clamp((t-B(53))/1.0));
  panel([[44,400],[556,372],[470,1610],[44,1624]],u,[-600,0,-.04],()=>bild(270,PI/2-.5,'eins',{helm:1,m:{o:lerp(.95,1.3,fA),z:lerp(-.2,-1.15,fA),h:lerp(.2,.75,fA),bx:.75,by:-.05,mund:fA>.55?'schrei':'zu',auf:.05*fA,l:fA,li:-1,iris:.07}}),{w:13,rand:WS,bg:SW});
  panel([[584,370],[1036,346],[1036,1596],[498,1610]],u,[600,0,.04],()=>{bild(790,PI/2+.5,'drei',{m:{o:lerp(1.25,1.15,fB),z:lerp(-.7,-1.25,fB),h:.8,bx:-.75,by:-.05,mund:'schrei',auf:lerp(.08,.2,fB),l:fB,li:1,iris:.07}});const d=1-ss(clamp((t-B(51))/.12));if(d>0)fuell(ek([[500,300],[1080,300],[1080,1700],[480,1700]]),`rgba(11,10,13,${.88*d})`)},{w:13,rand:WS,bg:SW})}
 else{const v=t-B(56),q=clamp(v/1.22),re=ss(clamp((v-.1)/.42)),gib=ss(clamp((v-.72)/.4));verlauf(-30,-30,1110,1500,(x,y)=>clamp(1-hypot(x-540,(y-760)*.75)/620)*.6,WS);kam([0,.80,-1.5+.12*ss(q)],[0,.775,0],0,2720,540,850);
  const H=[lerp(-.018,.022,gib),.665+.012*sin(PI*gib),-.17],rx=.062,hy=-.012;
  let e={x:-.172,y:0,z:0,g:.92,a:'eins',helm:1,t,wind:.2,kragen:0,p:PO({r:.05,k:.12}),w:{V:{r:[.2,1,0]},H:{r:[.2,1,0]}},hv:.03,m:{o:1.0,z:-.9,h:.6,bx:.8,by:-.0,mund:'zu',l:1,li:-1}};
  let d={x:.172,y:0,z:0,g:PI-.92,a:'drei',offen:re<.55?'VH':'',t,wind:.2,kragen:0,p:PO({r:.05,k:.12}),w:{V:{r:[.2,1,0]},H:{r:[.2,1,0]}},hv:.03,m:{o:1.15,z:-1.1,h:.7,bx:-.8,by:.1,mund:'schrei',auf:.12,l:1,li:1}};
  e=greif(e,'H',pl(H,[-rx,.0,-.03]),[-.2,-1,.35]);e=greif(e,'V',pl(H,[-.030,-.060,-.045]),[-.2,-1,.2]);
  d=greif(d,'V',mi([.150,.700,-.20],pl(H,[rx,.0,-.03]),re),[-.2,-1,.35]);d=greif(d,'H',mi([.105,.575,-.20],pl(H,[.030,-.060,-.045]),re),[-.2,-1,.2]);
  const arm=[];const teil=o=>mann(o);teil(e);teil(d);const p=pr(H);helmding([p[0],p[1]],p[3]*.098,0,M.sw,.04*sin(v*3));
  // die beiden vorderen Haende liegen sichtbar auf dem Helm
  for(const[o,k]of[[e,'V'],[d,'H'],[e,'H'],[d,'V']]){const r=mann(mit({},o,{nur:1})),J=r.J['a'+k],D=nr(pl(J[2],J[1],-1)),q=k=='V'?1:-1;hand(J[2],D,nr(r.vr(.2,1,0)),r.vr(.35,0,-q*.9),(o.offen||'').includes(k)?.74:.8,M.haut,5,(o.offen||'').includes(k)?1:0)}}
 if(t>=B(56)){verlauf(-30,1330,1110,1960,(x,y)=>clamp((y-1330)/420)*1.5,SW)}
 uhr(t)},
// 12 EINSATZ: weisse Welt, die Maschine reisst hoch; ab Schlag 60 das Spiegelbild von Einstellung 1, von Ost nach West
t=>{const a=SCHNITT[11],u=t-a;welt(0);if(t<B(60)){const[bx,by]=bebe(t,a,56),[cx,cy]=bebe(t,B(59),24);X.translate(bx+cx,by+cy);grund();kam([.04,2.3,-2.5],[.02,2.75,3],-.06+.05*u,1120,540,720);verlauf(-30,-30,1110,330,(x,y)=>clamp(.6-y/520),SW);fokus(540,760,430+80*u,120,11,SW,28);fokus(540,760,560,70,floor(t*10)+3,SW,18);
  for(const[z,s]of[[26,1],[17,2]])for(let i=0;i<11;i++)baum(-20+i*4+2*hash(i+s),z,(z>20?7:5.4)+1.5*hash(i*3+s)-2.2*u,i+s,z>20?'#55545a':SW);
  const q=clamp(u/1.22);flieger({p:[.02+.12*sin(u*2),lerp(1.5,2.75,eo(q)),lerp(2.0,2.7,sin(q*PI))-.7*q],g:PI/2+.03,roll:.12*sin(u*4+.6),nick:.13-.04*q,a:'eins',gast:'drei',t,sitz:1,m:{o:1.1,z:.7,mund:'zahn',li:1},mg:{o:1.45,z:-.6,h:.8,mund:'schrei',auf:.5,li:1}});
  laub(540,1700-260*u*0,1500,420,70,17,t*1.5,130);for(let i=0;i<26;i++){const w=hash(i*3)*TAU,r=(700+1100*hash(i))*(u*.9+.3),x=540+cos(w)*r,y=900+sin(w)*r*.8+380*u*u,s=26+30*hash(i*5),k=i+u*9*(hash(i)-.5);form(kv([[x-s*cos(k),y-s*sin(k)],[x-s*.35*sin(k),y+s*.35*cos(k)],[x+s*cos(k),y+s*sin(k)],[x+s*.35*sin(k),y-s*.35*cos(k)]]),i%3?M.sw:M.grau,3)}return}
 const v=t-B(60),s=v+.42,[bx,by]=bebe(t,B(60),30),z=5.2+3.55*s;X.translate(bx,by);grund();kam([1.0,5.7,z],[-.3,5.5,z-10],-.05,1020,540,800);himmel(800);
 grenze(t,{turm:9,lz:-7,lx:5,kahl:1,dun:'#c9c7c2'});for(let i=-14;i<15;i++)lin3([i*1.5,0,.3],[i*1.5,0,z-.5],.05,SW);lin3([-60,0,2.4],[60,0,2.4],.12,SW);
 // Westseite der Mauer: Zeichnungen, damit man sieht, auf welcher Seite man ist
 const g=(x,y)=>pr([x,y,.05]),li=(P,w,c=SW)=>{const q=P.map(p=>g(...p));if(!q.some(p=>p[2]<.5))ink(q,w*q[0][3],c,2)};for(const dx of[0,-12.5]){const h=[];for(let i=0;i<=24;i++){const w=i/24*TAU;h.push([-3.4+dx+.062*16*sin(w)**3,1.75+.062*(13*cos(w)-5*cos(2*w)-2*cos(3*w)-cos(4*w))])}const q=h.map(p=>g(...p));if(!q.some(p=>p[2]<.5))form(kv(q.slice(0,24)),{f:GR,l:SW},5);li([[1.2+dx,.7],[1.9+dx,2.3],[2.6+dx,.8],[3.3+dx,2.4],[4.1+dx,.9]],.16);for(const[x,k]of[[6,1],[7.1,.85]]){li([[x+dx,.5],[x+dx,1.5*k]],.12);li([[x-.5+dx,1.7*k],[x+dx,1.2*k],[x+.5+dx,1.7*k]],.11);const p=g(x+dx,1.85*k);if(p[2]>.5)form(kreis(p[0],p[1],.27*p[3]),M.hell,6)}}
 {const zu=(p,d)=>atan2(-(z-p[2]),1.0-p[0])+d,P2=[4.6-.5*s,9.3-.55*s,-8.3+5.0*s],P1=[-.35+.22*s,6.75-.12*s+.1*sin(s*2),-1.9+4.3*s+.35*s*s*.5];
  flieger({p:P2,g:zu(P2,.1),roll:.2,nick:0,a:'zwei',t:t+2,sitz:1,m:{o:.9,z:.2,mund:'schrei',auf:.3,l:1,li:1}});
  flieger({p:P1,g:zu(P1,.0),roll:-.07+.05*sin(s*2.4),nick:-.05,a:'eins',gast:'drei',t,sitz:1,m:{o:.95,z:.2,mund:'zu',l:1,li:1},mg:{o:1.25,z:-.6,h:.6,mund:'schrei',auf:.35,l:1,li:1}})}
 if(v<.35)fokus(540,560,560+900*v,90,3,SW,16);
 {const e=1+.12*exp(-v*9);X.save();X.translate(330,1570);X.scale(e,e);X.translate(-330,-1570);fuell(ek([[56,1470],[630,1455],[646,1650],[46,1668]]),SW);riesig('WEST',226,1622,170,WS);pfeilZ(143,1608+10*schlag(t,5),125,WS);X.restore()}},
// 13 Todesstreifen bei Nacht, schraeg von oben, still: zwei grosse Schatten gleiten ueber das Lichtband; oben der Grenzer, wie vorher
t=>{const a=SCHNITT[12],u=t-a;welt(1);grund(SW);kam([-5+.5*u,25,-43],[0+.5*u,0,-10],-.07,1330,540,820);
 fr(bodenF(-160,0,160,200),SW);for(let i=0;i<9;i++)haus(-62+i*14,-62+i*14+11,8+6*hash(i+1),22+hash(i)*8,36,i,{an:.3});for(let i=0;i<16;i++)baum(-46+i*6+hash(i)*3,7+hash(i*3)*6,4+2.5*hash(i*7),i,SW);
 mauer(0,3.6,1);fr(bodenF(-160,-30,160,0),'#3a3940');for(const z of[-2.2,-3.6])lin3([-70,0,z],[70,0,z],.07,GR);
 // Lichtband aus sich ueberlappenden Lichtkreisen
 const LZ=-3.4;for(const[rx,rz,c]of[[9.4,9.0,ton(.5,WS)],[8.2,7.4,WS]])for(let i=-5;i<6;i++){const q=[];for(let j=0;j<32;j++)q.push([i*11+rx*cos(j*.19635),0,-12.4+rz*sin(j*.19635)]);fr(q,c,0)}
 for(const z of[-10.2,-14.6])lin3([-70,0,z],[70,0,z],.1,GR);
 const sc=(cx,cz,w,s)=>{const f=[cos(w),0,sin(w)],r=[-sin(w),0,cos(w)],Q=(x,y)=>pl(pl([cx,.02,cz],r,x*s),f,y*s),T=[[-4,.8],[4,.8],[4,-.9],[.3,-1.0],[.24,-4.0],[1.4,-4.3],[1.4,-5.2],[-1.4,-5.2],[-1.4,-4.3],[-.24,-4.0],[-.3,-1.0],[-4,-.9]].map(p=>Q(...p)),q=fl3(T);if(q)fuell(ek(q),SW);const o=[];for(let i=0;i<14;i++)o.push(Q(.75*cos(i*.4488),.5+1.3*sin(i*.4488)));fr(o,SW,0)};
 const s=u/3.05;sc(lerp(-4,13.5,s),-11.2+.4*sin(u*1.3),.06,1.5);sc(lerp(-19,-2.2,s),-12.4+.4*sin(u*1.1+1),-.05,1.5);
 // Laternen: Mast, Arm, Lichtkegel
 for(let i=-5;i<6;i++){const x=i*11,h=6.6,P=pr([x,h-.2,LZ-1.7]),q=[];for(let j=0;j<32;j++)q.push(pr([x+5.6*cos(j*.19635),0,-5.6+1.0*sin(j*.19635)]));const l=q.reduce((m,p)=>p[0]<m[0]?p:m),r=q.reduce((m,p)=>p[0]>m[0]?p:m);fuell(ek([[P[0]-9,P[1]],[P[0]+9,P[1]],r,l]),ton(.3,WS,18))}
 for(let i=-5;i<6;i++){const x=i*11,h=6.6;lin3([x,0,LZ],[x,h,LZ],.5,WS);lin3([x,0,LZ],[x,h,LZ],.26,SW);lin3([x,h,LZ],[x,h+.2,LZ-1.7],.34,WS);const p=pr([x,h-.05,LZ-1.7]),e=new Path2D;e.ellipse(p[0],p[1],p[3]*.85,p[3]*.36,0,0,7);X.strokeStyle=SW;X.lineWidth=6;X.stroke(e);fuell(e,WS)}
 // Stacheldrahtzaun und Hinterlandmauer
 for(let x=-36;x<37;x+=3){lin3([x,0,-25.5],[x,2.6,-25.5],.2,WS);lin3([x,2.6,-25.5],[x+.5,3.1,-25.8],.16,WS)}for(const y of[.6,1.2,1.8,2.4])lin3([-60,y,-25.5],[60,y,-25.5],.07,GR);
 mauer(-30,2.9,0);fr(bodenF(-160,-46,160,-30),SW);for(let i=0;i<9;i++)krone(-26+i*6.2,-35.5-1.5*hash(i),3.5,2.6+hash(i*3),i,i%2);
 // Breiter Kasten ueber den Haeusern: derselbe Grenzer, kein Stern mehr im Fenster
 const e=t-B(66);panel([[40,262],[1040,246],[1040,504],[40,528]],e,[0,-420,.03],()=>{const bz=e>.75&&e<.9;posten(t,{f:1380,cx:540,cy:408,m:{o:bz?.05:.62,by:.95}})},{w:14,rand:WS})},
// 14 Wiese vor dem Reichstag: ausrollen, auf Schlag 71 springen alle drei hoch, dann liegen sie sich in den Armen
t=>{const a=SCHNITT[13],u=t-a,j=t-B(71);welt(0);const[bx,by]=bebe(t,B(71),34);X.translate(bx,by);grund();const nah=ss(clamp((t-B(73.4))/.7));
 kam([.0+.15*sin(u*.6),lerp(1.5,1.72,nah),lerp(-.9,.3,nah)],[0,lerp(2.1,1.95,nah),8],0,1120,540,lerp(760,700,nah));fokus(540,470,360+30*schlag(t,5),64,2,SW,17);verlauf(-30,-30,1110,300,(x,y)=>clamp(.75-y/360)*.8,SW);
 reichstag(58);for(let i=0;i<8;i++){const s=i%2?1:-1;baum(s*(17+i*2.6),40-2*hash(i),7+2*hash(i),i,SW)}
 fr(bodenF(-80,-2,80,57),WS,0);lin3([-80,0,56],[80,0,56],.2,SW);for(let i=0;i<260;i++){const z=.5+24*hash(i*3)**2.1,x=(hash(i*7)-.5)*(3+z*1.5),p=pr([x,0,z]);if(p[2]<.6)continue;const s=p[3]*.17;ink([[p[0]-s*.3,p[1]],[p[0]-s*.7,p[1]-s]],max(2,s*.15),i%3?SW:GR,1);ink([[p[0],p[1]],[p[0]+s*.45,p[1]-s*1.2]],max(2,s*.15),i%3?SW:GR,1)}
 const ro=1-exp(-u*2.1),lz=lerp(12.5,7.6,ro),lz2=lerp(19,10.5,ro),hop=.12*abs(sin(u*11))*exp(-u*3),raus=j>-.02;
 flieger({p:[2.9,1.04+hop,lz2],g:PI/2+.18,roll:.02,nick:.03,a:'zwei',t:t*(j>0?0:1),sitz:-1,leer:raus?1:0,m:{o:.9,z:0,mund:'grins',li:1}});flieger({p:[-2.3,1.04+hop*.8,lz],g:PI/2-.12,roll:-.02,nick:.03,a:'eins',gast:raus?0:'drei',t:t*(j>0?0:1),sitz:1,leer:raus?1:0,m:{o:.9,z:0,mund:'grins',li:1},mg:{o:1.2,z:-.4,h:.5,mund:'schrei',auf:.3,li:1}});
 for(const[x,z]of[[-1.7,lz],[-3.1,lz],[2.2,lz2],[3.6,lz2]]){const p=pr([x,0,z]);staub(p[0],p[1],u-.02,8,x*5,p[3]*.42)}
 verlauf(-30,1380,1110,1960,(x,y)=>clamp((y-1380)/900)*.8,SW);
 if(!raus)return;
 const vor=eo(clamp(j/.75)),arm=ss(clamp((t-B(73.2))/.45)),hu=k=>{const q=(t-B(71))/.6105+k,n=q%1;return(1-arm)*(q>0?.78*4*n*(1-n):0)+arm*.05*abs(sin((t-B(73))*5.14+k))},zz=lerp(5.6,2.75,vor);
 const O=(w,x,k,mm)=>({x,y:hu(k),z:zz+(w=='drei'?-.14:.08)*arm,h:2.15,g:PI/2+(w=='eins'?-1:w=='zwei'?1:0)*.42*arm,a:w,t:t+k,wind:.4,offen:'VH',p:PO({r:.02,k:.03,aV:[.25,.15],aH:[.25,.15],bV:[.45*(1-arm)*min(1,hu(k)*2)+.06,-.75*(1-arm)*min(1,hu(k)*2)],bH:[-.1,-.2-.8*(1-arm)*min(1,hu(k)*2)]}),s:{aV:[2.55+.18*sin(t*9+k),2.8],aH:[2.55-.18*sin(t*9+k),2.8]},m:mm});
 const xs=lerp(1.12,.64,arm);let e=O('eins',-xs,0,{freude:1,mund:'schrei',auf:.4,l:1,li:-1,z:0}),z=O('zwei',xs,-.12,{freude:1,mund:'schrei',auf:.6,l:1,li:1,z:0}),d=O('drei',0,-.05,{o:1.15,z:-.9,h:.8,mund:'schrei',auf:.35,l:1,li:1,by:-.2,freude:arm>.5?1:0});
 if(arm>0){const Jd=mann(mit({},d,{nur:1})).J,ziel=(o,k,q,pol)=>{const f=greif(o,k,q,pol);o.p['a'+k]=arm>.999?f.p['a'+k]:[0,1].map(i=>lerp(o.p['a'+k][i],f.p['a'+k][i],arm));o.s['a'+k]=arm>.999?f.s['a'+k]:[0,1].map(i=>lerp(o.s['a'+k][i],f.s['a'+k][i],arm));o.d=0};
  const S1=pl(Jd.aH[0],[0,.1,-.12]),S2=pl(Jd.aV[0],[0,.1,-.12]);
  for(const[o,s]of[[e,-1],[z,1]]){const na2=s<0?(Jd.aV[0][0]<0?Jd.aV[0]:Jd.aH[0]):(Jd.aV[0][0]>0?Jd.aV[0]:Jd.aH[0]);const J=mann(mit({},o,{nur:1})).J,inn=abs(J.aV[0][0])<abs(J.aH[0][0])?'V':'H',aus=inn=='V'?'H':'V';ziel(o,inn,pl(na2,[-s*.16,-.08,.26]),[-.1,-1,.4])}
  for(const[o,s]of[[e,-1],[z,1]]){const J=mann(mit({},o,{nur:1})).J,k=(Jd.aV[0][0]*s>0)?'V':'H',sh=abs(J.aV[0][0])<abs(J.aH[0][0])?J.aV[0]:J.aH[0];d.s['a'+k]=[lerp(d.s['a'+k][0],2.86+.1*sin(t*8+s),arm),lerp(d.s['a'+k][1],2.95+.12*sin(t*8+s),arm)]}}
 // Helme fliegen hoch
 if(j<2.3)for(const[i,x,v0,m]of[[0,-1.5,5.6,M.sw],[1,.15,6.6,M.sw],[2,1.6,5.9,M.hell]]){const q=j-.03*i,y=2.4+v0*q-3.6*q*q,p=pr([x+.35*(i-1)*q,y,3.1]);if(y>.6)helmding([p[0],p[1]],p[3]*.21,(i-1.2)*q*2.6,m,.5*sin(q*4+i))}
 mann(e);mann(z);mann(d)},
// 15 November: Menschen auf der Mauer, ein Stueck kippt, Licht bricht durch. Endet weiss im Mauerausschnitt von Bild 1
t=>{const a=SCHNITT[14],u=t-a,tk=B(78),TF=1.221,v=t-tk,hell=t>=B(83);welt(hell?0:1);const[b1,b2]=bebe(t,tk+TF,44);X.translate(b1,b2);grund();MAUERKAM(0);const h=3.6,x0=-.35,x1=1.05;
 const li=ss(clamp(v/1.3)),flut=ei(clamp((t-B(82))/(ENDE-B(82)))),gl=pr([(x0+x1)/2,2.2,0]);if(!hell)himmel(860,.7+.5*li);
 // Lichtkegel: nur ueber und unter der Mauer, nie als Raster ueber den Fugen
 const strahl=()=>{const q=new Path2D;for(let i=0;i<20;i++){const w1=(i+hash(i)*.8)/20*TAU+.035*sin(t*1.3+i),w2=w1+.06+.11*hash(i*3)+.25*flut,R=2600*li;q.moveTo(gl[0],gl[1]);q.lineTo(gl[0]+cos(w1)*R,gl[1]+sin(w1)*R);q.lineTo(gl[0]+cos(w2)*R,gl[1]+sin(w2)*R);q.closePath()}return q};
 if(v>0){X.save();X.clip(ek([[-60,-60],[1140,-60],[1140,pr([3.4,h,0])[1]],[-60,pr([-2.6,h,0])[1]]]));if(!hell)fuell(strahl(),ton(min(.68,.46+.1*schlag(t,6)+.3*flut),WS));X.restore()}
 // Ab Schlag 83 schluckt das Licht Haeuser und Himmel: weisse Welt wie in Bild 1, die Menschen stehen schwarz davor
 if(hell){const e=t-B(83);fokus(gl[0],gl[1],380+260*e,110,floor(t*8)+2,SW,15);fuell(ek([[-60,pr([-4,h,0])[1]],[1140,pr([5,h,0])[1]],[1140,2000],[-60,2000]]),WS);mauer(0,h,1);fr(bodenF(-60,-1.6,60,0),'#55545a');fr(bodenF(-60,-6,60,-1.6),WS,5,SW)}else{grenze(t,{turm:-15,nacht:1,lz:-7,lx:5,ohneOst:1,zaun:0});fr(quad(-30,0,30,h-.28,-.02),ton(lerp(.62,.5,li),SW),0)}
 if(v>0){X.save();const g0=pr([-2.6,0,-1.7]),g1=pr([3.4,0,-1.7]);const P=[[x0-.2-1.6*li,0,-3.2],[x1+.2+1.6*li,0,-3.2],[x1,0,0],[x0,0,0]];fr(P,WS,0);X.restore();
  // Luecke: blankes Licht, mit dunkler Bruchkante
  fr([[x0,0,-.03],[x1,0,-.03],[x1,h+.17,-.03],[x0,h+.17,-.03]],WS,0);for(const x of[x0,x1])lin3([x,0,-.04],[x,h+(hell?.0:.14),-.04],.05,SW);if(!hell){const g=pr([(x0+x1)/2,h+.1,0]);verlauf(g[0]-430,g[1]-400,g[0]+430,g[1]-8,(x,y)=>clamp(1.15-hypot((x-g[0])*.95,y-g[1])/400)*1.25*li,WS)}}
 const M0=M;if(hell){M=mit({},M,{hell:M.sw,grau:M.sw,haut:{f:SW,l:WS}})}
 // Menschen auf der Krone, links und rechts der Luecke
 [[-2.05,0],[-1.42,1],[-.82,2],[1.5,3],[2.1,4],[2.72,5],[3.35,6]].forEach(([x,i])=>{const ju=.17*abs(sin((t-.16)/.6105*PI*(i%2?1:.5)+i)),w1=2.45+.25*sin(t*5+i*2),eins=i%3==1;mann({x,y:h+.14+ju,z:.1*(i%2),h:1.95+.2*hash(i),g:PI/2+(x<.4?-1:1)*.35,a:['eins2','zwei2','drei2'][i%3],t:t+i,wind:.6,offen:'VH',p:PO({r:.05*sin(t*4+i),k:-.02,aV:[.3,.2],aH:[.3,.2],bV:[.1+.5*ju,-.9*ju],bH:[-.06,-.1-2*ju]}),s:{aV:[eins?.5:w1,eins?.6:2.7],aH:[2.5-.2*sin(t*5+i),2.8]},m:{freude:1,mund:i%2?'schrei':'grins',auf:.4,l:1,li:x<.4?-1:1}})});
 M=M0;
 // Das Stueck wackelt, kippt nach vorn und schlaegt auf Schlag 80 auf
 if(v>-.62){const q=v/TF,w=v<0?.03*sin(t*34)*clamp((v+.62)/.5):min(1.52,1.52*pow(q,2.3)+(q>1?.05*exp(-(q-1)*6)*sin((q-1)*22):0)),F0=(x,y,d=0)=>[x,y*cos(w)+d*sin(w),-(y*sin(w))-d*cos(w)-.04],D=.26;
  const V=[F0(x0,0),F0(x1,0),F0(x1,h+.16),F0(x0,h+.16)],o=[F0(x0,h+.16),F0(x1,h+.16),F0(x1,h+.16,D),F0(x0,h+.16,D)],R=[F0(x0,0,D),F0(x1,0,D),F0(x1,h+.16,D),F0(x0,h+.16,D)];
  if(v<0){const e=.05*clamp((v+.62)/.6);fr([[x0-e,0,-.03],[x1+e,0,-.03],[x1+e,h+.16,-.03],[x0-e,h+.16,-.03]],WS,0);fr(V,WS,6,SW);fr(V,ton(.62,SW),0)}else{const g=w>1.2?'#c9c7c2':WS;fr(R,g,12,SW);if(w<=1.2)fr(R,ton(.62,SW),0);fr(o,GR,9,SW);for(const y of[.9,2.1,3.0])lin3(F0(x0+.15,y,D),F0(x1-.25,y+.12,D),.035,SW);if(w>1.2){const e=[...Array(9)].map((_,i)=>F0(x0+.2+i*.125,1.1+.9*hash(i*3),D+.01));for(let i=0;i<8;i++)lin3(e[i],e[i+1],.03,SW)}}
  if(v>TF){const p=pr([x0+.1,0,-3.3]),p2=pr([x1-.1,0,-3.3]);staub(p[0]-60,min(p[1],1760),v-TF,14,3,210);staub(p2[0]+60,min(p2[1],1760),v-TF,14,8,210)}
  // Brocken fliegen beim Aufschlag
  if(v>TF&&v<TF+1)for(let i=0;i<14;i++){const e=v-TF,w2=-PI*(.15+.7*hash(i*3)),r=(500+700*hash(i))*e,x=540+(hash(i*9)-.5)*520+cos(w2)*r*.6,y=1640+sin(w2)*r+1100*e*e,s=12+22*hash(i*5),k=i+e*7;form(ek([0,1,2,3,4].map(j=>[x+s*(.7+.5*hash(i+j))*cos(k+j*1.257),y+s*(.7+.5*hash(i+j))*sin(k+j*1.257)])),M.grau,4)}}});
