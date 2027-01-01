// Folge 01 „Minenfeld“. Bilder nach SZENEN.md, Zeiten nur aus zeiten.js. L[i] Satz, G(i,j) Untertitelgruppe. Klopfen liegt auf dem Takt der Musik (Anker: Satz 7, ab Satz 19 „Nichts.“).
import{T3,V,X,W,H,cam,PI,v3,hdr,bas,mat,add,setze,bild,male,kamera,auf,Schein,Kegel,bildT,mix,farbe,takt,SCHLAG,buehne,melde,Staub,folge}from'../gemeinsam/technik.js';
import{Mensch}from'../gemeinsam/figur.js';
import{WS,wiese,lichtkegel,ringe,spur,Klotz,KL,Fernglas,klopf,zuege,bauch,WIND}from'../gemeinsam/wiese.js';
import{FL}from'../../../brueder/szenen/ps2/welt.js';
import{zeige}from'../gemeinsam/anzeige.js';
const{sin,cos,exp,max,min,abs,floor}=Math,G=(i,j=0)=>GR[i][j],S=WS,A1=L[6],TK=(t,n=1)=>takt(t,A1,n);
const A=Mensch('A'),U=Mensch('uniformA'),F=Mensch('freund'),G1=Mensch('grenzer'),G2=Mensch('grenzer',{haar:'#a8824e',braue:'#8a6a3a',bart:1,kinn:.20});melde(A,U,F,G1,G2);
const kl=Klotz(),gl=Fernglas(),st=Staub(S);S.add(kl,gl);
const zw=(t,...T)=>T.reduce((m,k)=>m*(1-max(0,1-abs(t-k)/.08)),1);               // Zwinkern
const NACHT={d:[-.55,.9,.55],c:'#c9dcff',s:2.5,h:1.35,rc:'#9cc4ff',r:2.3,rr:[.3,.7,-.5],w:3.4};
const licht=(z,o={})=>S.l.setz({...NACHT,z:[0,.3,z],a:[-.9,1.1,z+1.7,2.6,'#ffcf9a',7],...o});
const aus=()=>{kl.visible=gl.visible=false;st.visible=false;S.pf.visible=false};
// Mann mit Klotz im Gras. z Weltlage, T Klopfzeiten, o zusaetzliche Haltung, kx/kz Griff im Figurenraum
const mann=(t,z,T,o={})=>{const q=klopf(t,T,o.ruhe,o.halt),kz=o.kz??.47,kx=o.kx??-.235,y=o.kh??(KL+q.h);A.position.set(o.x||0,0,z);A.pose(bauch({t,k:[kx,y,kz],...o}),t);kl.visible=true;kl.position.set((o.x||0)+kx,y,z+kz);kl.rotation.set(0,.12,0);return{...q,pos:[(o.x||0)+kx,0,z+kz]}};
const schlagbild=(q,frei=1,k=1)=>{ringe(q.pos,q.s,frei);st.setz(q.pos,q.s,k)};
// Wegweiser WEST wie im Reel, nur Grafik
S.pf=new T3.Group();S.add(S.pf);
const vor=()=>{const T=bildT(512,192,(x)=>{x.clearRect(0,0,512,192);x.font='168px F';x.textAlign='center';x.lineJoin='round';x.strokeStyle='rgba(10,10,24,.9)';x.lineWidth=20;x.strokeText('WEST',256,154);x.fillStyle='#ffb545';x.fillText('WEST',256,154)},1,1,0);S.wt=add(S.pf,new T3.PlaneGeometry(13,4.9),bas(T,{transparent:true,color:hdr('#fff',1.5),fog:false,depthWrite:false}),[0,3.1,44],[0,PI,0]);S.wt.renderOrder=3;Schein(S.pf,hdr('#ff9a48',1),[0,2,80],[90,26],.55)};
// ---------- 1 (Satz 1-2): nah, der Klotz stoesst auf, Staub, warten
const T0=[TK(.2),TK(.84),TK(1.45)];
const b1=(t,u)=>{aus();wiese({zaun:1,turm:1});buehne([A,S]);farbe({vig:.42,leucht:.7});const z=5,w=ss(seg(t,1.75,2.25)),au=ss(seg(t,2.25,2.6));
 const q=mann(t,z,T0,{halt:t>1.4?9:.16,duck:.15,kopf:[.10+.03*sin(t*2)-.10*au,-.30+.16*au,.05],g:{offen:lerp(1.05,.08,w)+au*1.0,blick:[lerp(-.55,.1,au),lerp(-.6,.15,au)],braue:[.5,lerp(-.3,-.7,w)+.5*au],mund:t>2.3?'o':'',mo:.22}});schlagbild(q);
 kamera(t,[lerp(-.98,-.86,ss(u/3)),lerp(.66,.58,u/3),z+lerp(2.25,1.98,ss(u/3))],[-.10,lerp(.30,.33,u/3),z+.30],lerp(37,34,u/3),.02+.35*exp(-max(0,q.s)*9)*(q.s<1?1:0),0,.17);
 licht(z,{a:[-1.0,.9,z+1.9,3.4,'#ffd2a0',7]});male(S,t);return{ort:'MINENFELD',ortgross:1}};
// ---------- 2 (Satz 3-4): Lage, dann naeher, dann nach Westen
const ZU=[[4.3,5.2],[5.4,6.2],[6.7,7.5],[7.8,8.7],[9.0,9.9]];
const b2=(t,u)=>{aus();wiese({zaun:1,turm:1,pflock:1,oben:'#0c1a4a'});buehne([A,S]);const zg=zuege(t,ZU),z=4.6+zg.w,nr=ZU.filter(q=>t>q[0]).length%2,HU={jahr:'MAI 1975',gross:1,seit:G(2),zahl:0};
 const q=mann(t,z,[TK(5.25),TK(6.45),TK(7.6),TK(8.75)],{hinten:t>=L[3],p:zg.p,nr,li:[.25,zg.lh,zg.lz],duck:.25*(1-zg.p),kopf:[.05,.12*sin(t*1.1),0],g:{offen:zw(t,4,7.3),blick:[.4*sin(t*1.3),-.1],braue:[.2,-.4],mund:''}});schlagbild(q);
 const such=v3(-7+4*sin(t*.7+1),0,3+3*sin(t*.5));lichtkegel(such,1.7,.8);
 if(t<G(2,3)){const k=ss(seg(t,G(2),G(2,3)+.2));farbe({vig:.45});kamera(t,[lerp(-1.6,-3.0,k),lerp(1.3,4.1,k),z+lerp(3.2,6.6,k)],[lerp(-.1,-.6,k),lerp(.5,.35,k),lerp(z,2.1,k)],lerp(44,50,k),.04);licht(z,{w:7});male(S,t);return HU}
 if(t<L[3]){const k=seg(t,G(2,3),L[3]);farbe({vig:.42});kamera(t,[lerp(1.9,1.35,ss(k)),lerp(.95,.72,k),z+lerp(2.3,1.95,k)],[.0,lerp(.36,.40,k),z-.10],lerp(40,36,k),.03);licht(z,{a:[1.0,1.0,z+1.7,3.0,'#ffd2a0',7],rr:[-.3,.7,-.5]});male(S,t);const p=A.k.getWorldPosition(v3());return{...HU,marken:t>G(2,4)?[[[p.x,p.y+.38,p.z],'A',1]]:[]}}
 {const k=ss(seg(t,L[3],L[4]));S.pf.visible=true;S.wt.position.set(-6.2+9*(1-k),1.7,44);farbe({vig:.42,ton:[1.06,1,.95]});S.him.U.w.value.set('#ff9a5a').multiplyScalar(1.2);kamera(t,[lerp(.9,.55,k),lerp(1.15,1.45,k),z-lerp(2.9,3.3,k)],[.05,lerp(.75,1.0,k),z+2.2],lerp(46,50,k),.03,0,.17);licht(z,{d:[.4,.8,-.7],rc:'#ffb070',r:2.6,rr:[0,.5,-.8],a:[.9,1.0,z-1.5,2.2,'#bcd4ff',7]});male(S,t);return HU}};
// ---------- 3 (Satz 5-6): Schnitt durch die Erde
const T3_=[TK(G(5,1)+.25),TK(G(5,3)+.45),TK(G(5,3)+1.05),TK(G(5,4)+.5)],MZ=[6.88,8.02,9.10,10.05,5.0,3.9];
const b3=(t,u)=>{aus();wiese({zaun:1,schnitt:1});buehne([A,S]);farbe({vig:.38,leucht:.75});const z=5.9,vo=.10*ss(seg(t,G(5,2),G(5,3)));
 const q=mann(t,z,T3_,{kz:.44+vo,duck:.2,kopf:[.12,.10,0],g:{offen:zw(t,12.3),blick:[.2,-.5],braue:[.3,-.5],mund:''}});schlagbild(q,t<L[6]-.9?1:0);S.wellen(z+.44+vo,q.s);
 const gl=MZ.map((m,i)=>{const an=i<4?eo(seg(t,G(4,1)+i*.22,G(4,1)+i*.22+.2)):eo(seg(t,G(4,1)+.5,G(4,1)+.8)),tr=i==0&&q.i>=1?max(0,1-abs(q.s-.45)/.35):0;return an*(.55+.25*sin(t*6+i))*(t<L[5]?1:.55)+tr});S.setzMinen(MZ,gl);
 const k=ss(seg(t,L[4],G(4,1)+.5)),k2=ss(seg(t,L[5]-.25,G(5,1)+.25)),cz=lerp(lerp(6.3,8.05,k),6.14,k2);kamera(t,[-7.2,lerp(.75,.62,k2),cz],[0,lerp(-.34,-.20,k2),cz],lerp(33,27,k2),.02+.12*exp(-q.s*8));
 S.l.setz({...NACHT,z:[0,.3,z],d:[-.8,.8,.2],a:[-2.2,1.3,z+.9,4.5,'#ffcf9a',8],b:[-2.0,-.3,cz+.3,3.0,'#ffdcb0',6],w:3.6,rr:[0,.8,-.3]});male(S,t);return{jahr:'MAI 1975',zahl:0}};
// ---------- 4 (Satz 7, 8a): frueher, in Uniform am selben Zaun
const b4=(t,u)=>{aus();wiese({zaun:1,turm:1,oben:'#4a3a6a',mitte:'#c8704e',unten:'#ffbe78',warm:'#ffd08a',wk:1.2,nebel:'#b8745a',nah:12,fern:90});buehne([U,S]);S.lampe.visible=false;S.wald.visible=true;
 const se=ss(seg(t,G(6,1)-.05,G(6,1)+.45)),X0=10.5,Z0=1.9,at=sin(t*2.2),vo=t>=L[7];U.position.set(X0,0,Z0);U.rotation.y=lerp(-.35,.04,se);
 const hy=mix([0,1.655,.165],[0,1.27,.27],se),hd=i=>{const s=i?-1:1;return{p:[s*(.047),hy[1],hy[2]+.01],s:[0,0,1],z:[-s,0,0],y:[s*.55,-.80,-.25],zu:.62,e:[s*.8,-.8,-.1]}};
 U.pose({P:[0,.95,0],C:[0,1.38+.004*at,0],atem:at,br:[lerp(.03,-.02,se),0,0],hr:[lerp(.02,.03,se),vo?.30*sin((t-L[7])*1.5):0,0],f:[[.13,.09,.03],[-.13,.09,-.03]],g:{offen:lerp(.2,.95,se)*zw(t,18.3,19.7),blick:[vo?.4*sin((t-L[7])*1.5):0,.05],braue:[-.2,.5],mund:''},h:[hd(0),hd(1)]},t);
 gl.visible=true;U.updateMatrixWorld(true);gl.position.copy(U.localToWorld(v3(hy)));gl.quaternion.copy(U.quaternion);gl.rotateX(.25*se);
 const b=exp(-u*6);farbe({vig:.42,leucht:.7+.5*b,ton:[1.10,1,.88],blitz:u<.045?.5:u<.09?.2:0,hell:1+.2*b});
 if(!vo)kamera(t,[X0+lerp(-.35,-.10,ss(u/2)),lerp(1.46,1.50,u/2),Z0+lerp(2.5,2.1,ss(u/2))],[X0,1.44,Z0],lerp(38,36,u/2),.03+.5*b,0,.02);
 else{const k=ss(seg(t,L[7],G(7,2)));kamera(t,[X0+lerp(1.3,.9,k),lerp(.45,1.05,k),Z0+lerp(3.3,3.0,k)],[X0,lerp(.95,1.12,k),Z0],lerp(50,46,k),.03,0,-.02)}
 S.l.setz({z:[X0,1,Z0],d:[-.7,.55,.75],c:'#ffc78c',s:3.0,h:1.35,a:[X0+1.4,1.6,Z0+1.8,2.4,'#ffd9b0',7],rc:'#ffb070',r:2.4,rr:[.4,.6,-.5],w:3});male(S,t);const p=U.k.getWorldPosition(v3());
 return{ort:'FRÜHER',ortseit:G(6)+.1,ortgross:1,marken:t>G(6,1)+.25?[[[p.x+(vo?.46:.33),p.y+(vo?.02:.02),p.z],'A',1]]:[]}};
// ---------- 5 (Satz 8b): zurueck ins Gras, das Suchlicht streicht ueber ihn
const b5=(t,u)=>{aus();wiese({zaun:1,turm:1});buehne([A,S]);const z=8,m=G(7,3)+.45,q=t-m,nah=exp(-q*q*3),du=ss(seg(t,m-.55,m-.20));
 A.position.set(0,0,z);A.pose(bauch({t,duck:lerp(.1,1,du),li:[.27,0,.36],re:[-.27,0,.38],kopf:[lerp(.05,-.06,du),lerp(.0,.55,du),lerp(0,.18,du)],g:{offen:lerp(1,1.2,du)*zw(t,21.9),blick:[lerp(0,-.5,du),.35],braue:[.8,-.8],mund:du>.5?'':'o',mo:.3}}),t);kl.visible=true;kl.position.set(-.36,.045,z+.50);kl.rotation.set(0,.5,PI/2);
 const p=v3(-.2+q*3.3,0,z+.25+q*1.1);lichtkegel(p,1.25,1.15);farbe({vig:.42,leucht:.75});kamera(t,[lerp(1.15,.85,ss(u/2)),lerp(.92,.70,u/2),z+lerp(2.75,2.45,u/2)],[.02,.34,z+.05],lerp(40,38,u/2),.03+.05*nah);licht(z,{a:[1.0,1.0,z+1.7,2.2,'#ffcf9a',7],rc:'#ffe9b8',r:1.8+1.6*nah});male(S,t);return{jahr:'MAI 1975',zahl:0,gefahr:.15+.80*exp(-q*q*(q<0?2.2:5))}};
// ---------- 6 (Satz 9): der Freund
const b6=(t,u)=>{aus();wiese({zaun:1});buehne([A,S],[F,S]);const zg=zuege(t,[[L[8]-.2,L[8]+.62],[L[8]+.72,L[8]+1.5]],.26),za=6.1+.25*ss(seg(t,L[8],L[9])),z=2.9+zg.w;
 mann(t,za,[],{ruhe:.02,kh:KL,duck:.35,kopf:[0,.12,0],g:{offen:zw(t,23),blick:[-.3,.1],braue:[.2,-.3]}});
 F.position.set(.62,0,z);F.pose(bauch({t,p:zg.p,nr:u>.7,duck:.05,li:[.24,zg.lh,zg.lz],re:[-.24,.10*sin(PI*seg(t,L[8]+.3,L[8]+.8)),.34],kopf:[-.05,-.16,0],g:{offen:1.1*zw(t,23.3),blick:[-.1,.1],braue:[.6,-.6],mund:'z',mo:.2}}),t);
 const k=ss(seg(u,0,1.1));farbe({vig:.42});kamera(t,[lerp(1.55,1.45,k),lerp(.95,.66,k),lerp(8.3,z+2.15,k)],[lerp(.1,.55,k),lerp(.30,.38,k),lerp(5.6,z+.10,k)],lerp(40,35,k),.03);licht(z,{z:[.6,.3,z],a:[1.5,1.0,z+1.7,lerp(.6,3.4,k),'#ffd2a0',7],s:lerp(1.5,2.6,k)});male(S,t);return{jahr:'MAI 1975',zahl:0}};
// ---------- 7 (Satz 10): zwei Grenzer an anderer Stelle
const b7=(t,u)=>{aus();wiese({posten:1});buehne([G1,S],[G2,S]);S.posten.setz(t);const la=ss(seg(t,G(9,2)-.1,G(9,2)+.25)),er=1-la;
 [[G1,29.62,.95,0],[G2,30.52,-.95,1]].forEach(([m,x,ry,i])=>{const s=i?-1:1,hp=la*.022*abs(sin(t*13+i*1.1)),ne=la*(i?-.22:.10);m.position.set(x,0,.05);m.rotation.y=ry;m.pose({P:[0,.95,0],C:[0,1.38+hp,ne*.28],br:[ne,0,.02*sin(t*3+i)],hr:[ne*.9+(i?0:.05*sin(t*6)*er),0,0],schulter:[hp*1.3,hp*1.3],atem:sin(t*3),f:[[.13,.09,.02],[-.13,.09,-.02]],g:{offen:lerp(1,.35,la)*zw(t,24.1+i*.3),blick:[0,.05],braue:[lerp(.1,.9,la),.3],mund:la>.3?'l':i?'':'o',mo:la>.3?.75+.25*sin(t*13+i):.18+.16*sin(t*17)},
  h:[{p:[.245,.80,.05+.04*la*sin(t*13)],frei:1,y:[.05,1,-.10],z:[-1,0,0],zu:.35,e:[.5,-.2,-.9]},{p:[-.245,.80,.05],frei:1,y:[-.05,1,-.10],z:[1,0,0],zu:.35,e:[-.5,-.2,-.9]}]},t)});
 farbe({vig:.48,leucht:.8,ton:[1.05,1,.96]});kamera(t,[lerp(29.75,30.0,ss(u/2.4)),1.42,lerp(4.3,3.9,ss(u/2.4))],[30.07,1.16,0],40,.03,0,.02);S.l.setz({z:[30,1,0],d:[.3,.9,-.9],c:'#ffd79a',s:2.0,h:.85,a:[30.1,1.9,2.2,2.0,'#ffc890',6],b:[30.3,3.9,-1.0,10,'#ffd28a',7],rc:'#ffcf8a',r:3.2,rr:[.1,.8,-.5],w:3});male(S,t);return{ort:'ANDERSWO AN DER GRENZE',ortseit:L[9]}};
// ---------- 8 (Satz 11): ganz leise aufsetzen
const T8=TK(G(10,2)+.45);
const b8=(t,u)=>{aus();wiese({zaun:1,turm:1});buehne([A,S]);const z=9,fa=seg(t,L[10]+.25,T8),h=.20*(1-ss(fa))+.006*sin(t*23)*(1-fa)*seg(t,26.6,27),s=t-T8;
 const q=mann(t,z,[],{kh:KL+h,duck:.35,li:[-.055,0,.475],lzu:.12,kopf:[.16,-.34,.03],g:{offen:lerp(1.15,.75,fa)*zw(t,27.3),blick:[-.55,-.65],braue:[.3,-.9],mund:'z',mo:.12}});ringe(q.pos,s>0?s*1.6:-1);
 farbe({vig:.45});kamera(t,[lerp(-1.0,-.88,ss(u/2.5)),lerp(.62,.50,u/2.5),z+lerp(1.95,1.72,ss(u/2.5))],[-.10,.27,z+.34],lerp(39,36,u/2.5),.02,0,.14);licht(z,{a:[-1.0,.9,z+1.8,3.2,'#ffd2a0',7]});male(S,t);return{jahr:'MAI 1975',zahl:0,gefahr:.30+.38*fa+.05*sin(t*19)*fa-.35*ss(seg(s,.1,.4))}};
// ---------- 9 (Satz 12): er hebt sich, Licht, sofort wieder runter
const b9=(t,u)=>{aus();wiese({zaun:1,turm:1});buehne([A,S]);const z=9.6,ho=ss(seg(u,-.1,.32))*(1-ei(seg(u,.46,.66))),q=t-G(11,1)-.20;
 const P=bauch({t,duck:.3+.7*ss(seg(u,.5,.66)),li:[.26,0,.30],re:[-.26,0,.30],kopf:[.02-.3*ho,.1,0],g:{offen:lerp(1.0,1.3,ss(seg(u,.3,.45)))*zw(t,29.55),blick:[.6*clamp(-q*2,-1,1),.5],braue:[1,-.6],mund:u>.3?'o':'',mo:.5}});P.C=mix(P.C,[0,.62,-.10],ho);P.P=mix(P.P,[0,.30,-.44],ho);P.br=[lerp(P.br[0],.85,ho),0,0];P.hr[0]+=.42*ho;A.position.set(0,0,z);A.pose(P,t);kl.visible=true;kl.position.set(-.34,.045,z+.52);kl.rotation.set(0,.4,PI/2);
 const p=v3(3.0+q*9,0,z+6-q*5);lichtkegel(p,1.5,1.2);S.ke.k.value=.55;farbe({vig:.42,leucht:.85});kamera(t,[2.0,.58,z+2.15],[.0,.56,z-.10],44,.04+.10*exp(-max(0,u-.62)*6)*(u>.62),0,.05);st.setz([0,0,z+.1],u-.64,1.5);licht(z,{a:[1.2,1.0,z+1.6,2.6,'#ffd2a0',7],rc:'#ffe9b8',r:2.8,rr:[-.3,.8,-.4]});male(S,t);return{jahr:'MAI 1975',zahl:0,gefahr:.3+.68*ho+.25*ss(seg(u,.5,.7))*(1-seg(u,.8,1.1))}};
// ---------- 10 (Satz 13): Blick zurueck, das Loch im Zaun
const b10=(t,u)=>{aus();wiese({zaun:1,turm:1,wind:.5});const s=G(12,2)-.08;if(t<s){buehne([A,S]);const z=7,dr=ss(seg(t,L[12]+.05,L[12]+.65));mann(t,z,[],{kh:KL,duck:.25,kopf:[lerp(.05,.06,dr),lerp(-.1,1.02,dr),lerp(0,.10,dr)],g:{offen:1.12*zw(t,30.05),blick:[.55*dr,.05],braue:[.8,-.7],mund:'',mo:.3}});farbe({vig:.42});kamera(t,[lerp(1.55,1.75,ss(u/1.4)),lerp(.72,.66,u/1.4),z+lerp(1.95,1.55,ss(u/1.4))],[.02,.36,z+.0],lerp(36,34,u/1.4),.03);licht(z,{a:[1.5,.9,z+1.3,3.0,'#ffd2a0',7]})}
 else{buehne();S.zaun.setz(t,1.6);const k=ss(seg(t,s,L[13]));farbe({vig:.50,leucht:.8});kamera(t,[lerp(.55,.10,k),lerp(.95,.55,k),lerp(4.6,2.0,k)],[0,lerp(.62,.42,k),0],lerp(42,37,k),.04);S.l.setz({...NACHT,z:[0,.5,0],d:[-.4,.7,.9],s:2.9,a:[.4,.9,1.5,2.8,'#ffe0b8',5],b:[0,.9,-2.2,5,'#8fb8ff',6],w:3.2})}male(S,t);return{jahr:'MAI 1975',zahl:0}};
// ---------- 11 (Satz 14-16): dreimal klopfen, drei Blickwinkel, jedes Mal naeher
const T11=[TK(L[13]+.35),TK(L[13]+.95),TK(G(14,1)+.1),TK(G(14,1)+.7),TK(G(15,1)+.05),TK(G(15,1)+.65)],ZV=[[G(14,2)-.05,G(14,2)+.62]];
const b11=(t,u)=>{aus();wiese({zaun:1,turm:1});buehne([A,S],[F,S]);const zg=zuege(t,ZV,.30),z=10.4+zg.w,n=t<L[14]?0:t<L[15]?1:2,vs=n==1?ss(seg(t,L[14],L[14]+.45)):n==2?ss(seg(t,L[15],L[15]+.5)):1,warte=n==1&&t>T11[3]+.3||n==2&&t>T11[5]+.3;
 const q=mann(t,z,T11,{kz:lerp(.36,.49,vs),p:zg.p,li:[.25,zg.lh,zg.lz],duck:.2,ruhe:.07,halt:.17,kopf:[.10,-.22+(warte?.10:0),.03],g:{offen:(warte?1.15:.9)*zw(t,35.6,38.5),blick:[-.5,warte?-.2:-.6],braue:[.3,-.7],mund:n==2?'z':'',mo:.15}});schlagbild(q);
 F.position.set(.45,0,z-2.4);F.pose(bauch({t,duck:.3,kopf:[0,-.1,0],g:{offen:1,braue:[.5,-.5]}}),t);const s=exp(-q.s*9);farbe({vig:.44,leucht:.7});
 if(n==0)kamera(t,[lerp(-2.0,-1.8,u),.62,z+lerp(1.7,1.55,u)],[-.05,.30,z+.05],40,.02+.3*s);
 else if(n==1){const k=seg(t,L[14],L[15]);kamera(t,[lerp(-.35,-.10,k),lerp(.42,.38,k),z+lerp(2.25,2.0,k)],[-.06,.28,z+.25],lerp(33,30,k),.02+.35*s)}
 else{const k=seg(t,L[15],L[16]);kamera(t,[lerp(-1.15,-.95,k),lerp(1.35,1.15,k),z+lerp(1.25,1.15,k)],[-.14,.12,z+.30],lerp(42,37,k),.02+.4*s,0,.05)}
 licht(z,{a:[-1.1,.9,z+1.7,3.0,'#ffd2a0',7]});male(S,t);return{jahr:'MAI 1975',zahl:0}};
// ---------- 12 (Satz 17): im Schnitt, die Mine liegt direkt vor dem Klotz
const b12=(t,u)=>{aus();wiese({zaun:1,schnitt:1});buehne([A,S]);const z=11.4,k=ss(u/1.85),vz=.14*ss(seg(u,.1,1.3));mann(t,z,[],{kz:.38+vz,kh:KL+.10+.010*sin(t*9),duck:.3,kopf:[.14,.08,0],g:{offen:1.1,blick:[.2,-.7],braue:[.6,-.8],mund:'z',mo:.15}});
 const M=[z+.86,z+2.2];S.setzMinen(M,[(.65+.35*sin(u*10))*eo(seg(u,0,.25)),0]);S.wellen(0,99);farbe({vig:.48,leucht:.8});kamera(t,[-7,.42,z+lerp(.42,.52,k)],[0,lerp(.02,-.02,k),z+lerp(.42,.52,k)],lerp(25,21,k),.03);S.l.setz({...NACHT,z:[0,.3,z],d:[-.8,.8,.2],a:[-2.0,1.0,z+.7,3.4,'#ffcf9a',7],b:[-1.5,-.25,z+.95,2.6,'#ff9a50',3],w:2.6,rr:[0,.8,-.3]});male(S,t);return{jahr:'MAI 1975',zahl:0}};
// ---------- 13 (Satz 18): ganz nah, Aufsetzen, alles steht
const T13=G(17,1)+.83;
const b13=(t,u)=>{aus();wiese({zaun:1,wind:t<T13?.15:0});const te=min(t,T13+.55);buehne([A,S]);const z=15.1,fa=seg(t,L[17]+.25,T13),h=.17*(1-ss(fa)),zu=ss(seg(t,T13+.05,T13+.35));
 const q=mann(te,z,[],{kh:KL+h,duck:.45,kopf:[.14,-.30,.03],g:{offen:lerp(1.1,.06,zu),blick:[-.5,-.6],braue:[lerp(.3,.8,zu),-1],mund:'z',mo:.22}});st.setz(q.pos,t-T13<.5?t-T13:-1,.5);
 farbe({vig:.55,leucht:.7,dunkel:.14*zu,satt:.95});const k=ss(seg(t,L[17],T13+.2));kamera(te,[lerp(-.90,-.74,k),lerp(.52,.42,k),z+lerp(1.75,1.48,k)],[-.14,.255,z+.36],lerp(37,33.5,k)-.8*seg(t,T13,L[18]),.015*(t<T13),0,.17);licht(z,{a:[-.95,.8,z+1.6,3.2,'#ffd2a0',6]});male(S,t);return{aus:1}};
// ---------- 14 (Satz 19-20): Nichts. Das Feld liegt hinter ihnen
const SZ=i=>[-.235+.10*vn(i*3.1),15.57-i*.47],b14=(t,u)=>{aus();wiese({zaun:1,turm:1,pflock:1,wind:.4});buehne([A,S],[F,S]);const E=L[19],zg=zuege(t,[[E-.35,E+.4],[E+.45,E+1.15]],.40),z=15.1+zg.w,bl=exp(-u*5),au=ss(seg(u,.05,.45));
 const q=mann(t,z,[],{kh:KL+.05*zg.p,duck:.15,p:zg.p,li:[.25,zg.lh,zg.lz],kopf:[.02-.16*au,-.12,0],g:{offen:lerp(.1,1.25,au),blick:[0,.2],braue:[1,-.2],mund:'o',mo:.55}});ringe([-.235,0,15.57],u*.8);
 const zf=zuege(t,[[L[18]+.3,L[18]+1.0],[E-.2,E+.5],[E+.6,E+1.3]],.34);F.position.set(.40,0,12.9+zf.w);F.pose(bauch({t,p:zf.p,duck:.1,li:[.25,zf.lh,zf.lz],kopf:[-.05,-.1,0],g:{offen:1.1,braue:[.8,-.2],mund:'l',mo:.4}}),t);
 spur(i=>{const[x,zz]=SZ(i),d=u-.08-i*.032;return zz<.7?null:[x,zz,d<=0?0:(.55+.9*exp(-d*4))*(.9+.1*sin(t*3+i))]});
 farbe({vig:.34,leucht:.75+.6*bl,blitz:u<.045?.55:u<.09?.22:0,hell:1+.3*bl});const k=1-exp(-u*2.5),k2=ss(seg(t,E-.3,L[20]));kamera(t,[lerp(lerp(-.74,-2.1,k),-2.5,k2),lerp(lerp(.42,3.9,k),4.7,k2),lerp(lerp(16.58,20.2,k),21.3,k2)],[lerp(-.14,-.15,k),lerp(.255,.1,k),lerp(15.46,lerp(11.6,11.9,k2),k)],lerp(33,52,k),.05+.6*bl,0,lerp(.17,.20,k));licht(z,{w:8,s:2.9,a:[-.9,1.2,z+1.7,3.6,'#ffd9a8',8],b:[-.2,.8,10,4,'#7dffb0',9]});male(S,t,[0,18*bl*sin(u*70)]);return{jahr:'MAI 1975',zahl:0}};
// ---------- 15 (Satz 21): beide auf den Knien
const knie=(t,i,o)=>({P:[0,.50,-.06],C:[0,.92+.012*o.at,.02],br:[.06-.05*o.auf,0,0],atem:o.at,f:[[.13,.07,-.46],[-.13,.07,-.46]],kp:[[.3,0,1],[-.3,0,1]],fz:[[.05,-.3,-1],[-.05,-.3,-1]],saum:.10,hr:o.hr,g:o.g,h:o.h});
const b15=(t,u)=>{aus();wiese({zaun:1,turm:1,pflock:1,wind:.3});buehne([A,S],[F,S]);spur(i=>{const[x,zz]=SZ(i);return zz<.7?null:[x,zz,.5+.12*sin(t*3+i)]});
 const au=ss(seg(u,0,.55)),af=ss(seg(u,.55,1.05)),sc=ss(seg(u,.95,1.35)),la=ss(seg(u,.25,.6)),si=ss(seg(u,.7,1.7)),z=17.3,at=sin(t*4.5);
 const kp=[-.17,lerp(.98,.84,si)+.006*at,.33];A.position.set(.0,-.20*(1-au),z);A.rotation.y=.30*sc+.06;A.pose(knie(t,0,{at,auf:au,hr:[lerp(.25,-.10,au),.55*sc,0],g:{offen:lerp(.5,1,au)*(1-.25*la)*zw(t,47.4),blick:[lerp(-.3,.4,sc),lerp(-.5,0,sc)],braue:[.5,-.1],mund:'l',mo:.45+.4*la},h:[{p:[.19,.57,.15],z:[-.1,-.15,-1],y:[.25,1,-.05],zu:.2,e:[1,0,-.5]},{p:[kp[0]-.012,kp[1],kp[2]],s:[0,1,0],z:[1,0,.05],y:[-.55,-.35,-.75],zu:.80,e:[-.9,-.6,-.4]}]}),t);
 A.updateMatrixWorld(true);kl.visible=true;kl.position.copy(A.localToWorld(v3(kp)));kl.rotation.set(0,A.rotation.y+.12,0);
 F.position.set(.92,-.26*(1-af),z-.55);F.rotation.y=-.34*sc;const tf=af;F.pose(knie(t,1,{at:sin(t*4.5+1.5),auf:af,hr:[lerp(.4,-.05,af),-.45*sc,0],g:{offen:lerp(.6,1,af)*zw(t,47.9),blick:[-.4*sc,0],braue:[.7,-.2],mund:'l',mo:.35+.5*sc},h:[{p:[.19,.57,.15],z:[-.1,-.15,-1],y:[.25,1,-.05],zu:.2,e:[1,0,-.5]},{p:[-.19,.57,.15],z:[.1,-.15,-1],y:[-.25,1,-.05],zu:.2,e:[-1,0,-.5]}]}),t);
 farbe({vig:.40,leucht:.75,ton:[1.04,1,.97]});kamera(t,[lerp(-.35,.10,ss(u/2.3)),lerp(1.05,1.12,u/2.3),z+lerp(3.0,2.75,ss(u/2.3))],[.42,.74,z-.3],47,.03,0,.03);S.l.setz({...NACHT,z:[.4,.6,z],d:[-.5,.8,.8],a:[-.3,1.5,z+2,3.6,'#ffd2a0',7],b:[.2,.8,z-2.6,4,'#7dffb0',6],w:3.2});male(S,t);return{jahr:'MAI 1975',zahl:0}};
// ---------- 16 (Satz 22): der Klotz bleibt im Gras
const KP=[-.27,0,17.64],b16=(t,u)=>{aus();wiese({zaun:1,turm:1,pflock:1,wind:.25});buehne([A,S]);spur(i=>{const[x,zz]=SZ(i);return zz<.7?null:[x,zz,.55+.12*sin(t*3+i)]});const lo=ss(seg(u,.25,.65)),we=ss(seg(u,.60,1.35)),z=17.3;
 A.position.set(0,0,z-.05);const P=bauch({t,k:[-.235-.06*lo-.16*we,KL+.01+.07*we,.40-.30*we],duck:.0,kopf:[.12,-.22,0],g:{offen:zw(t,49.4),blick:[-.5,-.5],braue:[.3,.2],mund:'l',mo:.2}});P.h[1].zu=lerp(.80,.18,lo);P.h[1].s=lo>.5?undefined:[0,1,0];A.pose(P,t);
 kl.visible=true;kl.position.set(-.235,KL+.01,z+.35);kl.rotation.set(0,.12,0);const gr=S.gr;farbe({vig:.46,leucht:.8});const k=ss(u/2.3);kamera(t,[lerp(-1.15,-.72,k),lerp(.52,.44,k),z+lerp(1.60,1.72,k)],[lerp(-.20,-.16,k),lerp(.20,.24,k),z+.20],lerp(39,36,k),.02,0,.16);licht(z,{a:[-.9,.9,z+1.5,3.8,'#ffd9a0',6],b:[-.3,.7,z-2.2,4,'#7dffb0',6]});male(S,t);return{jahr:'MAI 1975',zahl:0}};
// ---------- 17 (Satz 23): weiter, der Klotz bleibt zurueck
const b17=(t,u)=>{aus();wiese({wind:.3,wk:.9});buehne([A,S],[F,S]);S.pf.visible=true;const a=zuege(t,[[L[22]-.1,L[22]+.6],[L[22]+.65,L[22]+1.35],[L[22]+1.4,L[22]+2.1]],.36),f=zuege(t,[[L[22]+.1,L[22]+.8],[L[22]+.85,L[22]+1.55]],.36);A.position.set(-.05,0,19.1+a.w);A.pose(bauch({t,p:a.p,nr:floor(u/.72)%2,li:[.25,a.lh,a.lz],re:[-.25,0,.34],hinten:1}),t);F.position.set(.95,0,18.6+f.w);F.pose(bauch({t,p:f.p,nr:floor(u/.72+1)%2,li:[.25,f.lh,f.lz],re:[-.25,0,.34],hinten:1}),t);
 kl.visible=true;kl.position.set(.34,KL-.01,17.0);kl.rotation.set(0,.5,.04);farbe({vig:.44,leucht:.75});const k=ss(u/1.72);kamera(t,[.10,lerp(.44,.50,k),lerp(15.45,15.25,k)],[.10,lerp(.42,.50,k),18.4],lerp(46,48,k),.03,0,.15);S.wt.position.set(.1,2.6,44);S.l.setz({...NACHT,z:[0,.3,18],d:[.3,.8,-.8],a:[-.9,.9,15.9,2.6,'#ffd9a0',5],rc:'#ffb070',r:2.8,rr:[0,.5,-.8],w:5});male(S,t);return{jahr:'MAI 1975',zahl:0}};
// ---------- 18 (Satz 24-25): schwarzer Fluss, ein Licht, dann ein zweites
const U2=new T3.Group();FL.add(U2);{const em=S.vorn.material,g=new T3.PlaneGeometry(14,5,28,10),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,(abs(p.getX(i))<1.9?.02:.16)*vn(i*1.7)-(p.getY(i)>2.1?.6:0));g.computeVertexNormals();setze(U2,g,em,[0,.52,3.1],[-PI/2,0,0],1,0);const h=S.gr[0];const q=new T3.InstancedMesh(h.geometry,h.material,260),o=new T3.Object3D();for(let i=0;i<260;i++){const x=(hash(i)-.5)*9,z=.9+3.2*hash(i+40);o.position.set(x,.44,z);o.rotation.set(0,hash(i+3)*6,0);const a=abs(x-.05);o.scale.set(.3+.25*hash(i+9),(.16+.42*hash(i+11))*(a<1?.45:1),.3);o.updateMatrix();q.setMatrixAt(i,o.matrix)}q.frustumCulled=false;U2.add(q)}
const boot2=FL.boot.clone();FL.add(boot2);const ke2=Kegel(FL,'#ffefc0',.30);boot2.traverse(q=>{if(q.isSprite)q.material=q.material.clone()});const bs2=boot2.children.at(-1);
const b18=(t,u)=>{buehne([A,FL],[F,FL]);FL.ma.visible=false;FL.ri.forEach(r=>r.visible=false);const an=eo(seg(t,G(23,1)+.35,G(23,1)+.6)),an2=eo(seg(t,G(24,1)-.05,G(24,1)+.2)),sw=t-G(23,1);
 A.position.set(-.42,.53,2.25);A.rotation.y=PI;F.position.set(.50,.53,2.50);F.rotation.y=PI;const du=.35*an+.55*an2;A.pose(bauch({t,duck:du,kopf:[-.02,-.15*an2,0],li:[.25,0,.34],re:[-.25,0,.34],hinten:1}),t);F.pose(bauch({t,duck:du,kopf:[0,.2*an-.1,0],li:[.25,0,.34],re:[-.25,0,.34],hinten:1}),t);
 const B=FL.boot,x1=-6.2+.55*sw;B.visible=true;B.position.set(x1,-.05+.10*sin(t*1.5),-26);B.rotation.set(0,.10,.03*sin(t*1.5+1));boot2.position.set(8.6-.6*sw,-.05+.10*sin(t*1.3+2),-40);boot2.rotation.set(0,PI-.12,.03*sin(t*1.4));
 const l1=v3(x1+.6,2.7,-25.4),fw=ss(seg(sw,.2,3.9)),p1=v3(lerp(-6.5,-.6,fw),0,lerp(-15,-5.2,fw)),l2=boot2.localToWorld(v3(.6,2.7,.0)),p2=v3(lerp(7.5,2.6,fw),0,lerp(-24,-15,fw));FL.U.sp.value.copy(p1);FL.U.sr.value=2.6;FL.U.sk.value=.8*an;FL.ke.visible=an>.02;FL.ke.set(l1,p1,.14,2.4);FL.ke.k.value=1.5*an;FL.bs.material.opacity=.95*an;FL.bs.scale.setScalar(3.4*an+.01);FL.spl.position.set(p1.x,1.3,p1.z);FL.spl.intensity=2*an;ke2.visible=an2>.02;ke2.set(l2,p2,.14,2.4);ke2.k.value=1.5*an2;bs2.material.opacity=.95*an2;bs2.scale.setScalar(4*an2+.01);
 farbe({vig:.42,leucht:.8});const k=ss(u/4.3);kamera(t,[lerp(.0,.10,k),lerp(1.50,1.72,k),lerp(5.2,4.7,k)],[0,lerp(1.0,.92,k),-8],lerp(52,48,k),.03);FL.l.setz({z:[0,.6,2.3],d:[-.35,.8,-.9],c:'#c4d8ff',s:2.3,h:1.1,a:[.3,1.6,4.0,1.6,'#9cc0ff',5],rc:'#'+new T3.Color('#8fbcff').lerp(new T3.Color('#ffeebc'),.7*an).getHexString(),r:2.6+1.2*an2,rr:[0,.7,-.6],w:3.4});male(FL,t);return{jahr:'MAI 1975',zahl:0,gefahr:t>G(23,1)+.35?.10+.28*an+.30*an2:null}};
folge([[0,b1],[L[2],b2],[L[4],b3],[L[6],b4],[G(7,2),b5,.30],[L[8],b6],[L[9],b7],[L[10],b8],[L[11],b9],[L[12],b10],[L[13],b11],[L[16],b12],[L[17],b13],[L[18],b14],[L[20],b15],[L[21],b16],[L[22],b17],[L[23],b18]],zeige,vor);
