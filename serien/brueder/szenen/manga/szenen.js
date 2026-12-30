// Szenen: jede ist eine reine Funktion der Zeit; Schnitte und Texte nur aus zeiten.js
const B=SEK,grund=c=>{fuell(ek([[-140,-140],[1220,-140],[1220,2060],[-140,2060]]),c||hin())},welt=n=>{N=n;M=MAT()};
const riesig=(s,x,y,g,f,l,w=14)=>{X.save();X.font=`${g}px Manga`;X.textAlign='left';X.textBaseline='alphabetic';X.lineJoin='miter';X.miterLimit=3;if(l){X.strokeStyle=l;X.lineWidth=w;X.strokeText(s,x,y)}if(f){X.fillStyle=f;X.fillText(s,x,y)}X.restore()};
const pfeilZ=(x,y,g,f)=>fuell(ek([[x-g*.22,y-g],[x+g*.22,y-g],[x+g*.22,y-g*.45],[x+g*.55,y-g*.45],[x,y+g*.12],[x-g*.55,y-g*.45],[x-g*.22,y-g*.45]]),f);
const gurte=zug=>(J,zu,q)=>{const S0=J.aV[0],S1=J.aH[0],vor=nr(pl(KA.o,mi(S0,S1,.5),-1));for(const[s,g,o]of[[S0,J.gV,S1],[S1,J.gH,S0]]){const a=pl(mi(s,o,.2),vor,.03),e=pl(pl(mi(s,o,.36),q.vr(0,1,0),-.27),vor,.05),m=mi(mi(a,e,.55),g,zug);zu(pr(g)[2]+.004,()=>{for(const[w,c]of[[.034,SW],[.021,GR]]){lin3(a,m,w,c);lin3(m,e,w,c)}})}};
const SZ=[
// 0 Zwei Flieger ueber der Mauer; auf Schlag 1 kippt die Welt von West (hell) nach Ost (dunkel)
t=>{const k=B(1),ost=t>=k,[bx,by]=bebe(t,k,22);welt(ost?1:0);X.translate(bx,by);const z=-5.2-3.55*t;kam([1.0,4.0,z],[-.5,4.45,z+10],.05,1020,540,800);grund();himmel(800);
 riesig(ost?'OST':'WEST',ost?150:96,ost?330:300,ost?340+40*exp(-(t-k)*9):300,ost?WS:SW,ost?SW:WS,20);
 grenze(t,{turm:-15,nacht:1,lz:-7,lx:5});
 flieger({p:[3.5-.5*t,8.0-.74*t,6.8-5.75*t],g:PI/2+.12,roll:.3,nick:.1,a:'zwei',t:t+2,sitz:-1,m:{o:.9,z:.5,li:1}});
 flieger({p:[-1.0+.2*t,6.35-.5*t,3.75-4.95*t],g:PI/2-.16,roll:-.32+.05*sin(t*2),nick:.1,a:'eins',t,m:{o:.9,z:.5,li:1}});
 if(ost&&t-k<.35)fokus(540,560,560+900*(t-k),90,3,WS,16);
 if(!ost){fuell(ek([[60,1470],[560,1455],[575,1650],[50,1668]]),SW);riesig('OST',230,1622,170,WS);pfeilZ(145,1608,125,WS)}},
// 1 Der dritte Bruder im Gebuesch: Funkgeraet, Blick hoch, Schatten gleitet ueber ihn, Stern in den Augen
t=>{const a=SCHNITT[1],u=t-a,hoch=eo(clamp((t-B(6)+.12)/.35)),auf=eo(clamp((t-B(7))/.3));welt(1);grund();
 verlauf(-30,-30,1110,900,(x,y)=>clamp(1.05-hypot(x-560,(y-150)*1.15)/640),WS);
 kam([0,0,0],[0,.62,1],0,1000,540,820);if(u>.45&&u<2.6)flieger({p:[-6+7.4*(u-.45),6.4-.2*u,8.0-1.2*u],g:-.3,roll:-.5,nick:.02,a:'eins',t});
 for(const[x,b,s]of[[70,130,1],[985,150,2],[300,46,3],[800,54,4]]){const q=ek([[x-b*.5,-20],[x+b*.45,-20],[x+b*.6,1500],[x-b*.7,1500]]);form(q,{f:SW,l:GR},4);for(let i=0;i<16;i++)ink([[x-b*.35+hash(i+s)*b*.6,i*95-20],[x-b*.35+hash(i+s)*b*.6+8*sin(i),i*95+30+60*hash(i*3)]],5,'#55545a',1)}
 laub(120,60,620,260,46,3,t,80);laub(960,40,560,240,40,9,t,80);laub(540,900,1300,420,90,21,t,86);
 const fig=()=>{kam([.26-.05*u,.74,-1.42+.07*u],[.0,.5,0],0,1420,540,770);mann({x:0,y:0,z:0,g:1.42,a:'drei',p:{h:[0,.24],r:.2-.12*hoch,k:lerp(.22,-.42,hoch),aV:[lerp(.75,.7,hoch),lerp(2.55,2.1,hoch)],aH:[.7,1.35],bV:[1.95,-.35],bH:[1.6,-.9],f:[0,-.4]},s:{aV:[.55,.12],aH:[.15,-.3],bV:[.35,.1],bH:[.4,.1]},t,wind:.2,w:GRIFF,m:{o:lerp(.55,1.15,hoch)+.5*auf,z:lerp(.2,-.5,auf),h:.3*hoch+.8*auf,by:lerp(1,-1.1,hoch),bx:lerp(-.3,lerp(-.9,.9,clamp((u-.6)/1.6)),hoch),mund:auf>.4?'schrei':'zu',auf:.18*auf,li:1,iris:lerp(.062,.05,auf)},
  extra:(J,zu,q)=>{const g=J.gV,U=nr(q.vr(.12,1,0)),R=nr(q.vr(0,.0,1)),F=nr(q.vr(1,-.12,0)),T=(x,y,z)=>[0,1,2].map(i=>g[i]+R[i]*x+U[i]*y+F[i]*z);zu(pr(g)[2]+.012,()=>{lin3(T(.02,.1,0),T(.02,.36,0),.012,WS);lin3(T(.02,.1,0),T(.02,.36,0),.006,SW);const f=pr(T(.02,.36,0));form(kreis(f[0],f[1],9),M.hell,3);fr([T(-.035,-.09,-.03),T(.035,-.09,-.03),T(.035,.11,-.03),T(-.035,.11,-.03)],SW,9,WS);for(let i=0;i<4;i++)lin3(T(-.02,.09-.02*i,-.031),T(.02,.09-.02*i,-.031),.006,WS)})}})};
 fig();
 // Fluegelschatten: scharfkantig, zieht von links nach rechts unten
 const v=(u-.75)/1.25;if(v>0&&v<1){const cx=lerp(-700,1900,v),cy=lerp(420,900,v),L=(f,r)=>[cx+f*250*.94+r*190*.34,cy+f*250*.34-r*190*.94],q=uni([],[[L(.75,-4),L(.75,4),L(-.8,4),L(-.8,-4)],[L(1,-.35),L(1,.35),L(-3.4,.16),L(-3.4,-.16)],[L(-2.9,-1.1),L(-2.9,1.1),L(-3.6,1.1),L(-3.6,-1.1)]]);X.save();X.clip(ek([[-20,560],[1100,520],[1100,2000],[-20,2000]]));X.clip(q);fuell(q,'rgba(11,10,13,.35)');fuell(q,ton(.62,SW,30));X.restore()}
 laub(60,1160,420,560,46,33,t,105);laub(1030,1150,400,620,46,41,t,105);laub(540,1560,1300,560,110,57,t,120);
 if(u<.62)laut('KRRK',770,560,110,.1,u-.04,WS,SW,.55);
 // Augenstreifen auf Schlag 8
 const e=t-B(8);panel([[40,95],[1040,60],[1040,425],[40,470]],e,[0,-420,-.06],()=>{welt(0);grund();fokus(540,260,330,70,5,SW,20);kam([.0,.893,-1],[0,.893,0],0,5600+420*e,540,268);mann({x:0,y:0,z:0,g:PI/2,a:'drei',p:PO({r:0,k:0}),t,wind:0,nah:1,m:{o:1.5,z:-.5,h:.9,by:-.35,li:1,iris:.085,stern:clamp(e/.12)}});welt(1)},{w:14,rand:WS})},
// 2 1975: Luftmatratze auf dem schwarzen Fluss, der Lichtkegel streift hinter ihnen vorbei (Schlag 13)
t=>{const a=SCHNITT[2],u=t-a,k=B(13),dt=t-k,duck=ss(clamp((t-k+.75)/.4))*(1-ss(clamp((t-k-.55)/.4))),bob=y=>.012*sin(t*2.1+y);
 const sz=lerp(5.2,1.72,ss(clamp((dt+1.9)/1.75))),sx=dt<0?lerp(4.6,.75,eio(clamp((dt+1.9)/1.9))):lerp(.75,-4.4,ei(clamp((dt+.02)/.85))**.6),spot=[sx,0,sz],RS=1.18;
 const Z=()=>{kam([.95-.1*u,1.02,-2.4],[.06,.24,.35],-.03,1640,540,768)},bank=()=>{for(let i=0;i<34;i++)baum(-22+i*1.35,17+hash(i)*2,1.3+1.1*hash(i*3),i,SW)};
 const wasser=()=>{for(let i=0;i<230;i++){const z=-1.9+pow(hash(i*3.1),1.6)*15,x=(hash(i*5.7)-.5)*(4+z*1.5)+.25*sin(t*.8+i)+.12*t,l=(.12+.3*hash(i*7))*(1+z*.12),p=[-1,0,1].map(q=>pr([x+q*l,.012*sin(t*3+i+q*2),z+.03*q*q]));if(p[0][2]>.4&&p[2][2]>.4)ink(p,clamp(p[1][3]*.02,2,13),i%3?lin():GR)}};
 const M0=()=>{const w=.36,L0=-.72,L1=.66,ang=1.98,F=[cos(ang),0,-sin(ang)],R=[-sin(ang),0,-cos(ang)],P=(f,y,r)=>[F[0]*f+R[0]*r,y+bob(f*2),F[2]*f+R[2]*r];
  // Matratze: fuenf Laengskammern, Kopfkissen
  const O=[P(L1,.02,w),P(L1,.02,-w),P(L0,.02,-w),P(L0,.02,w)].map(pr);X.lineJoin='round';const n=6,q=[];for(let i=0;i<n;i++){const r=lerp(-w,w,(i+.5)/n);q.push([r,huell([pr(P(L0,.03,r)),pr(P(L1,.03,r))].map(p=>[p[0],p[1],p[3]*.072]))])}const ue=uni([],q.map(a=>a[1]));X.strokeStyle=lin();X.lineWidth=14;X.stroke(ue);q.sort((a,b)=>pr(P(0,0,b[0]))[2]-pr(P(0,0,a[0]))[2]);q.forEach(([r,h],i)=>{const e=ek(h);X.strokeStyle=SW;X.lineWidth=6;X.stroke(e);fuell(e,(Math.round((r+w)/w*3)%2)?WS:GR)});
  const mm=(a,r,o)=>{const p={h:[0,.48],r:0,k:lerp(-1.62,-1.05,duck),aV:[2.55,3.0],aH:[2.3,2.75],bV:[-.04,-.12+.05*sin(t*3)],bH:[.02,-.05],f:[-1.3,-1.3]};const st=.35*sin(t*3.2+(a=='eins'?0:1.6));if(a=='eins'){p.aV=[2.5+st,2.2+st];p.aH=[2.7,2.95]}else{p.aH=[2.5+st,2.2+st];p.aV=[2.7,2.95]}
   mann(mit({x:F[0]*(a=='eins'?-.42:-.66)+R[0]*r,y:-.48+.15+bob(1),z:F[2]*(a=='eins'?-.42:-.66)+R[2]*r,g:ang,nick:PI/2-.05,a,p,kd:[a=='eins'?.35:0,0],s:a=='eins'?{aV:[.75,.55],aH:[.1,.0]}:{aH:[.75,.55],aV:[.1,0]},t,wind:.3,w:{V:{r:[0,0,1]},H:{r:[0,0,1]}},m:{o:lerp(1,1.35,duck),z:lerp(.2,-.4,duck),h:.7*duck,mund:'zu',bx:.9,li:-1}},o))};
  mm('eins',.17);mm('freund',-.2)};
 const boot=()=>{const x=.75-.25*u,z=11.5,p=pr([x,0,z]),s=p[3];form(ek([[p[0]-s*1.7,p[1]-s*.62],[p[0]+s*1.5,p[1]-s*.5],[p[0]+s*1.3,p[1]],[p[0]-s*1.35,p[1]]]),{f:SW,l:WS},5);form(ek([[p[0]-s*.3,p[1]-s*.55],[p[0]+s*.8,p[1]-s*.5],[p[0]+s*.7,p[1]-s*1.15],[p[0]-s*.15,p[1]-s*1.15]]),{f:SW,l:WS},4);fuell(ek([[p[0]-s*.05,p[1]-s*1.02],[p[0]+s*.55,p[1]-s*1.02],[p[0]+s*.6,p[1]-s*.8],[p[0]-s*.1,p[1]-s*.8]]),GR);return[p[0]-s*.1,p[1]-s*1.35,s]};
 welt(1);grund();Z();const hz=pr([0,0,400])[1];verlauf(-30,-30,1110,hz+10,(x,y)=>clamp((y-hz+430)/430)**2*.62,WS);for(let i=0;i<26;i++)fuell(kreis(hash(i)*1080,hash(i*3)*hz*.6,2+3*hash(i*7)),WS);fuell(ek([[-140,hz],[1220,hz],[1220,2060],[-140,2060]]),SW);bank();const lp=boot();
 const EL=(k,seg=48)=>[...Array(seg)].map((_,j)=>{const w=j/seg*TAU;return pr([spot[0]+RS*k*cos(w)*1.15,0,spot[2]+RS*k*sin(w)])}),e1=EL(1),l=e1.reduce((a,b)=>b[0]<a[0]?b:a),r=e1.reduce((a,b)=>b[0]>a[0]?b:a),be=ek([[lp[0]-6,lp[1]],[lp[0]+6,lp[1]],r,l]);
 wasser();fuell(be,ton(.42,WS));fuell(ek(EL(1.16)),ton(.55,WS));X.save();const el=ek(e1);X.clip(el);welt(0);fuell(el,WS);wasser();X.restore();welt(1);
 X.save();X.translate(lp[0],lp[1]);X.fillStyle='rgba(248,246,240,.25)';X.beginPath();X.arc(0,0,58,0,7);X.fill();form(kreis(0,0,24),M.hell,5);X.restore();
 if(u>0)M0();
 for(let i=0;i<7;i++){const p=pr([-.9+.2*i+.1*t,0,-.75-.1*(i%3)]),s=p[3]*.12;ink([[p[0]-s,p[1]],[p[0],p[1]+s*.18],[p[0]+s,p[1]]],7,WS)}},
// 3 1983: Dachluke. Spannen, zwei Panels, Schuss auf LOS, dann fliegt die Kamera dem Pfeil nach
t=>{const a=SCHNITT[3],u=t-a,v=t-LOS;if(v<0){welt(1);grund();const zug=lerp(.35,1,ss(clamp(u/.75))),zi=zug*.004*sin(t*46)*clamp((u-.6)/1.2);
  kam([-.5+.03*u,.92,-1.5+.05*u],[-.2,.8,0],.03,1330,560,735);verlauf(-30,-30,1110,900,(x,y)=>clamp((y-330)/620)**1.6*.8,WS);
  for(const[x,b,h]of[[-60,330,250],[330,240,170],[640,520,300]])form(ek([[x,1000],[x,820-h*.4],[x+b/2,720-h*.6],[x+b,820-h*.4],[x+b,1000]]),{f:SW,l:GR},4);
  // aufgeklappte Luke hinter ihm
  fr([[-.34,.5,.34],[.36,.5,.34],[.36,1.02,.62],[-.34,1.02,.62]],'#55545a',12,WS);fr([[-.27,.56,.35],[.29,.56,.35],[.29,.96,.57],[-.27,.96,.57]],SW,5,WS);
  mann({x:.3,y:-.14,z:.16,g:1.9,a:'freund',p:PO({aV:[.9,1.6]}),t,oben:1});
  mann({x:0,y:0,z:0,g:2.32,a:'zwei',oben:1,p:PO({r:-.04,k:-.02,aV:[1.72+zi,1.72+zi],aH:[lerp(1.3,-1.62,zug),lerp(1.6,1.72,zug)]}),s:{aV:[.18,.05],aH:[.35,.05]},t,wind:.6,m:{o:.75,z:.9,bx:-.4,mund:u>1.2?'zahn':'zu',li:1,hart:0},w:GRIFF,extra:bogen(zug,1,1,(p,e)=>{const m=mi(p,e,.8),P=[];for(let i=0;i<=16;i++){const k=i/16;P.push([lerp(m[0],.12,k),m[1]-.62*sin(k*PI*.5)+.012*sin(t*9+i)*k,lerp(m[2],-.1,k)])}faden(P,6)})});
  // Dach mit Ziegeln
  const D=(x,s)=>[x,.44-.5*s,-.2-.62*s];fr([D(-3,.0),D(3,.0),D(3,3),D(-3,3)],SW,0);for(let j=0;j<9;j++){const s=.0+j*.16;for(let i=-9;i<9;i++){const x=i*.17+(j%2)*.085;ink([D(x,s),D(x+.02,s+.1),D(x+.085,s+.14),D(x+.15,s+.1),D(x+.17,s)].map(p=>pr(p)),5,GR,2)}}
  fr([[-.42,.4,-.2],[.44,.4,-.2],[.44,.5,-.24],[-.42,.5,-.24]],WS,8,SW);
  // Finger, dann Pfeilspitze
  panel([[40,830],[515,815],[495,1085],[40,1095]],t-B(16),[-700,0,-.1],()=>{welt(0);grund();fokus(280,950,190,50,3,SW,16);const w=.006*sin(t*50);kam([0,0,-1],[0,0,0],-.12,1000,300,960);lin3([.045+w,-.4,0],[.045+w,.4,0],.012,SW);pfeil([.03+w,.0,.02],[-.9,.0,.02],1.6);hand([.2,-.02,0],[-1,.1,0],[0,1,0],[0,0,-1],2.3,M.haut,6);welt(1)},{w:12,rand:WS});
  panel([[545,812],[1010,795],[1010,1072],[525,1085]],t-B(17),[700,0,.1],()=>{welt(0);grund();fokus(650,930,170,50,8,SW,16);const w=5*sin(t*44);X.save();X.translate(w*.6,w);kam([0,0,-1],[0,0,0],-.1,1000,700,935);pfeil([1.2,.02,0],[-.11,.0,0],3.1);const kn=pr([.12,.0,0]);for(let i=0;i<4;i++)ink([[kn[0]+i*13-20,kn[1]-26],[kn[0]+i*13-14,kn[1]+26]],10,RT,2);ink([[kn[0],kn[1]+20],[kn[0]+60,kn[1]+80+8*sin(t*9)],[kn[0]+200,kn[1]+110],[kn[0]+420,kn[1]+90]],9,RT,2);X.restore();welt(1)},{w:12,rand:WS});return}
 // Flug: erst schnell, dann fast still
 const s=v<.55?v*1.55:.85+(v-.55)*.46,z=lerp(-42,-3,clamp(s/1.52)),y=13.6+2.2*sin(clamp(s/1.52)*PI)*.9,[bx,by]=bebe(t,LOS,26);welt(v<.075?0:1);X.translate(bx,by);grund();
 const st=ss(clamp((v-.45)/.5));kam([.5-.12*v,y+.5,z-1.15],[-.04,y-.42,z+1.2],.06-.08*v,1180,560,720);himmel(330,.6);grenze(t,{turm:-21,nacht:1,lz:-14,ohneOst:z>-38,west:.45,lx:4,dazu:zu=>{zu(24,()=>haus(-4.2,5.4,12.4,24,36,3,{an:.55}))}});
 if(v<.6)fokus(600,330,300+500*v,90,5+floor(t*12),WS,20*(1-v/.6));
 const zi=.006*sin(t*37)*(1-st)+.0025*sin(t*23),A=[zi,y,z-.4],E=[-zi,y+.02,z+.42],P=[];for(let i=0;i<=60;i++){const k=i/60,L=k*k*11,am=.05*(1-exp(-L*2))*(.55+.45*st);P.push([.1*k+am*sin(L*4.2-t*13),y-.03-.05*L-.012*L*L+am*.7*cos(L*3.4-t*11),z+.18-L])}
 faden(P.slice(0,60),7);pfeil(A,E,1.25);const kn=pr([0,y,z+.2]);for(let i=0;i<3;i++)ink([[kn[0]+i*7-10,kn[1]-13],[kn[0]+i*7-7,kn[1]+13]],7,RT,2);
 if(v<.4)laut('SSST!',745,985,160,-.1,v-.03,WS,SW,.37)},
// 4 EINSATZ: weisse Welt, dickes rotes Stahlseil, er rast auf uns zu
t=>{const a=DROP,u=t-a,b=t-B(22),[bx,by]=bebe(t,a,46),[cx,cy]=bebe(t,B(22),30);welt(0);X.translate(bx+cx,by+cy);grund();
 const h=1.75,sy=q=>17.6-.25*(q+22),z=-22+8.8*u+.78*u*u,d=kf(u,[[0,3.7],[.58,1.62,x=>x*x*(1.6-.6*x)],[1.25,2.15],[2.3,2.0],[3.06,1.42,ei]]),kz0=z+d,ry=sy(z),sw=.16*sin(u*3.6+.4);
 kam([.33+.05*sin(u*1.7),sy(kz0)-.62+.05*sin(u*9),kz0],[.02,ry-.92,z],.05+.07*sin(u*2.4),1060,540,840);
 const hy=pr([0,-1e3+1e3,kz0-900])[1];verlauf(-30,-30,1110,300,(x,y)=>clamp(.5-y/560),SW);fokus(540,720,430,130,11,SW,26);fokus(540,720,520,80,floor(t*9)+3,SW,18);
 grenze(t,{turm:8,lz:-9,lx:-5,zaun:1});
 const zh=max(-42,z-6.5);stahl([0,sy(zh),zh],[0,ry,z],.055,0);
 const ne=.42+.16*sin(u*5.1),zieh=clamp(u/.35),p={h:[0,.48],r:.02,k:lerp(-.05,.08,zieh)+.04*sin(u*7),aV:[2.98,3.1],aH:[2.98,3.1],bV:[1.25+.2*sin(u*6),-.1+.3*sin(u*6)],bH:[.25+.2*sin(u*6+2),-.95+.2*sin(u*6+1)],f:[.1,-.9]},o={x:0,y:ry-2.3,z,g:-PI/2,h,a:'zwei',p,nick:-ne*.55,kipp:sw,s:{aV:[.12,.1],aH:[.12,.1],bV:[.2,.05],bH:[.15,0]},t,kragen:0,kopfv:.17,wind:-1.3,hv:.09,w:{V:{r:[0,0,1],s:[1,0,0]},H:{r:[0,0,1],s:[1,0,0]}},m:{o:1.25,z:.35,mund:b<0||u>1.9?'schrei':'zahn',auf:.75,li:1,by:-.1}};
 const J=mann(mit({nur:1},o))?.J;if(J){const m=mi(J.gV,J.gH,.5),q=[0,1,2].map(i=>[0,ry-.3,z][i]-m[i]);mann(mit({},o,{x:o.x+q[0],y:o.y+q[1],z:o.z+q[2],extra:(J,zu,q)=>{const a=J.gV,c=J.gH,D=nr(pl(a,c,-1)),A=pl(a,D,.09),C=pl(c,D,-.09),m=mi(a,c,.5),top=[0,ry,z];zu(pr(m)[2]+.004,()=>{lin3(A,C,.062,SW);lin3(A,C,.04,GR);const P=[pl(m,D,.05),pl(m,D,-.05),pl(top,D,-.05),pl(top,D,.05)];fr(P,WS,9,SW);const r=pr([0,ry+.055,z]),R=r[3]*.105;form(kreis(r[0],r[1],R),M.hell,7,R*.3);form(kreis(r[0],r[1],R*.38),M.sw,4);for(let i=0;i<5;i++){const w=i*1.2566-t*30;fuell(kreis(r[0]+cos(w)*R*.68,r[1]+sin(w)*R*.68,R*.12),SW)}})}}))}
 stahl([0,ry,z],[0,sy(kz0+3),kz0+3],.055,60);},
// 5 (Gurte: beide Faeuste ziehen je einen Schultergurt fest, nie ins Leere greifen)
// 5 1989: beide setzen die Helme mit dem roten Stern auf, das dritte Zeichen bleibt grau
t=>{const a=SCHNITT[5],u=t-a,ab=1-ss(clamp((t-a-.12)/(B(27)-a-.12))),[bx,by]=bebe(t,B(27),18),puls=x=>{const q=(t-B(27)-.61)%.6105;return t<B(28)-.01?0:exp(-max(0,q)*7)};welt(0);X.translate(bx,by);grund();
 const v=clamp((t-B(27))/1.9);verlauf(-30,-30,1110,1000,(x,y)=>clamp(.95-y/900)*.85,SW);if(t>B(27))fokus(540,640,520,80,6,SW,22);
 kam([0,1.1,-5.2],[0,2.1,0],0,1150,540,560);flieger({p:[0,1.62,1.6],g:PI/2,roll:.02,nick:.3,a:'eins',t:t*(1),sitz:1,leer:1});
 kam([.03*sin(u),.95,-1.8+.36*ss(v)],[0,.84,0],0,1950,540,690);
 for(const[w,x,s]of[['eins',-.2,1],['zwei',.2,-1]]){const he=ab*.62,run=ss(clamp((t-B(27)-.18)/.4)),A=armIK(mi([.035,.125+he*.094,.034],[.17,-.125,-.02],run),[lerp(.35,-.6,run),lerp(-.15,-.8,run),1]);mann({x,y:0,z:0,g:PI/2+s*.16,a:w,helm:1+he,t:t+x,wind:.15,d:0,extra:gurte(clamp((run-.8)/.2)),p:PO({r:.0,k:lerp(.0,.1,ab),aV:A.w,aH:A.w}),s:{aV:A.s,aH:A.s},w:{V:{r:[1,.2,0],s:[0,0,-1]},H:{r:[1,.2,0],s:[0,0,1]}},hv:.02,m:{o:.85,z:lerp(.65,.2,ab),mund:'zu',li:s}})}},
];
const texte=t=>{TXT.forEach(([a,b,z1,z2,t2,g],i)=>{if(t<a||t>=b)return;const n=N==1,G=g?116:104,y=1180,hell=n&&i>0;tafel(z1,84,y,G,hell?SW:WS,hell?WS:SW,i==0?1:t-a,{rand:hell?SW:WS,max:840});tafel(z2,84,y+(g?142:130),G,WS,RT,t-t2,{rand:hell?SW:WS,max:862})});
 if(t>=ORT[0]&&t<ORT[1])tafel(ORT[2],84,1392,44,WS,SW,t-ORT[0],{rand:WS,max:700});
 for(const[a,b,j]of JAHR)if(t>=a&&t<b){const u=t-a,k=ss(clamp((u-(a>16?.45:.7))/.22)),g=lerp(240,112,k);tafel(j,lerp(108,84,k),lerp(372,232,k),g,N?SW:WS,N?WS:SW,u,{rand:N?SW:WS,r:-.05})}};
const hud=t=>{if(t<SCHNITT[2])return;const e=t-SCHNITT[2],gr=ss(clamp((t-B(27)-.1)/.4)),an=[clamp((t-8.5)/.3),clamp((t-B(24))/.3),0],q=(t-B(28))%.6105,pu=t<B(28)-.01?0:exp(-max(0,q)*6);X.save();const r=lerp(40,78,gr);zeichen(lerp(735,500,gr),lerp(192,212,gr),r*elastic(e*3+.01,1,1.2,5),an,t,{puls:pu*1.6,helm:t>B(27)});X.restore()};
window.render=t=>{t=min(t,ENDE-.001);let i=SCHNITT.length-1;while(t<SCHNITT[i])i--;i=min(i,SZ.length-1);welt(0);X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.textAlign='left';X.save();SZ[i](t);X.restore();X.setTransform(1,0,0,1,0,0);hud(t);texte(t)};
document.fonts.load('80px Manga','AÄ').then(()=>window.READY=true);
