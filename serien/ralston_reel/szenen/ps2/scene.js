// Reel "Aron, 2003", Stil PS2. Schnitte, Texte, Schlaege nur aus ../lang.js. window.render(t) ist reine Funktion der Zeit.
import{T3,V,W,H,X,cam,PI,v3,hdr,bild,NORM,male,kam,auf,Schein,setze,mat,bas,cyl,box,add}from'../../../brueder/szenen/ps2/technik.js';
import{Aron,Kind,KM,mit,unterarm}from'./figur.js';
import{R,SL,BL,WA,WU,WI,DU,Flasche,Tropfen,Ratte,Wolke}from'./ort.js';
import*as AN from'./anzeige.js';
const{sin,cos,exp,max,min,abs,floor,pow}=Math,C=SCHNITT;
const mix=(a,b,u)=>Array.isArray(a)?a.map((x,i)=>mix(x,b[i],u)):a+(b-a)*u,ms=(a,b,u)=>mix(a,b,ss(clamp(u)));
const stoss=(t,k,d=6)=>t<SEK(k)?0:exp(-(t-SEK(k))*d),ab=(t,k,d)=>clamp((t-SEK(k))/d),farbe=(o={})=>Object.assign(bild,NORM,o);
const fm=(a,b,u)=>'#'+new T3.Color(a).lerp(new T3.Color(b),clamp(u)).getHexString(),blinz=(t,o)=>t%2.9<.10?.04:o;
const A=Aron(),K=Kind(),FL=Flasche(),TR=Tropfen(SL),RA=Ratte();SL.add(FL,RA);
const B0=SL.bl.position.clone(),hell=new T3.Color();
const nur=(S,...L)=>{for(const m of[A,K]){m.visible=L.includes(m);if(m.visible){S.add(m);m.position.set(0,0,0);m.rotation.set(0,0,0)}}};
// Schlucht auf Anfang: nichts bleibt vom vorigen Bild stehen
const buehne=(o={})=>{const S=SL;S.bl.position.copy(B0);S.bl.rotation.set(0,0,0);S.bl.visible=o.block!==0;S.wa.forEach(w=>w.position.set(0,0,0));S.ri.forEach(r=>r.visible=false);S.ha.forEach(r=>r.visible=false);S.licht.visible=S.licht2.visible=S.stirn.visible=false;S.hk.visible=S.sl.visible=!!o.seil;S.su.material.opacity=S.su2.material.opacity=0;FL.visible=TR.visible=RA.visible=false;S.st.lege(-1);S.ko.L.forEach(q=>q.visible=false);S.pt.visible=o.pt!==0;S.sp.intensity=0;S.fu.lege(-1,[0,0,0]);S.sims.visible=!!o.sims;S.bo.visible=true;
 S.fog.color.set(o.nebel||'#6f5f86');S.fog.near=o.nah??2.6;S.fog.far=o.weit??13;S.background.copy(hell.set(o.him||'#ffe0aa').multiplyScalar(o.hk||2.2));S.l.h.color.set(o.h0||'#ffe8c6');S.l.h.groundColor.set(o.h1||'#5c4c74')};
const schwebt=t=>{SL.pt.position.set(.05*sin(t*.7),.10*sin(t*.5),.05*cos(t*.6))};
// ---------- Haltungen am Block. HG = eingeklemmte rechte Hand
const HG=[-.12,1.375,.17],klemm=(o={})=>({p:HG,z:[.0,-.75,-.65],zu:.10,e:[.05,-1,-.25],...o});
const FUSS=[[.58,.09,.06],[.30,.09,.10]];
const steh=(o={})=>({P:[.43,.95,-.02],C:[.42,1.375,.02],br:[.05,-.12,0],f:FUSS,...o,h:[o.l||{p:[.70,.98,.12],frei:1,zu:.35},klemm(o.r)]});
// linke Hand umfasst den eigenen rechten Unterarm
const fasst=(p,u=.5,zu=.8)=>{const a=unterarm(p,u);return{p:a.p.toArray(),s:a.d.toArray(),y:[.35,-1,.25],z:[0,.1,-1],zu,e:[.9,-.9,.3]}};
const greif=(a,b,u)=>u<=0?a:u>=1?b:{...b,p:mix(a.p,b.p,ss(u)),zu:mix(a.zu,b.zu,ss(u))};
// ---------- 0: der Block ruckt, sitzt fest, er reisst am Arm
const s0=(t,u)=>{buehne({nebel:'#54477a',nah:2.2});nur(SL,A);farbe({vig:.34,leucht:.55,ton:[1.06,1,.95]});const q=t-SEK(1),fest=ss(clamp(q/.05)),r=(1-fest),zk=.5+.5*sin(q*TAU/.6105-PI/2),zug=q>0?pow(zk,2)*(.55+.45*seg(t,1.3,3)):0,s=stoss(t,1,6),gr=clamp((q-.08)/.26);
 SL.bl.position.y+=r*(.040+.020*sin(t*23));SL.bl.position.x+=r*.02*sin(t*31);SL.bl.rotation.z=r*(.10+.05*sin(t*19));
 const p=steh({P:[.48+.05*zug,.95,-.02],C:[.465+.07*zug-.02*r,1.375-.03*zug,.03],br:[.06+.05*zug,-.16,-.14*zug+.05*r],hr:[-.02+.10*zug-.10*r,-.16*(1-.5*zug)-.16*r,.05*zug],g:q<0?{offen:1.3,blick:[-.75,-.25],braue:[1.1,-.5],mund:'o',mo:.55}:{offen:lerp(1.0,.5,zug),blick:[lerp(-.75,.1,ss(seg(t,1.5,1.9))*(1-ss(seg(t,2.5,2.7)))),-.1],braue:[.2-.5*zug,-.3+1.3*zug],mund:'p',mo:.35+.6*zug},l:{},f:[[.70,.09,.02],[.36,.09,.12]]});
 p.h[0]=greif({p:[.66,1.18,.34],zu:.2},fasst(p,.62),gr);A.stell(p,t);
 SL.st.lege(q,[-.34,1.36,.30],.55,1.1);SL.ko.lege(t,q<0?.9:.45+.3*zug,[-.30,1.42,.30],.4,1.3);schwebt(t);
 SL.licht.visible=true;SL.licht.k.value=.10+.10*s;SL.licht.set(v3(.95,4.4,.4),v3(.25,.5,.25),.10,.62);
 const k=ss(u);kam(t,[.20+.05*k,1.20,1.70-.17*k],[.175,1.33,0],52,.55*s+.10*r+.05*zug,.045-.02*k);SL.l.setz({z:[.2,1.3,0],d:[.35,1,.75],c:'#ffe9c4',s:3.3,h:1.15,a:[.55,1.75,1.0,2.4,'#fff0d8',5],b:[-.5,1.9,-1.6,7,'#8fa4ff',6],rc:'#ffe2b0',r:1.7,rr:[.4,.8,-.3],w:2.2});male(SL,t)};
// ---------- 1: steil hinauf, bis er ein Punkt ist, dann die leere Hochebene
const mitte=y=>(R.wand(y,0,-1)+R.wand(y,0,1))/2;
const s1=(t,u)=>{const T=4.28;if(t<T){const k=seg(t,C[1],T),e=ei(k)*.82+k*.18,y=lerp(3.0,27,e);buehne({weit:60,nah:9,nebel:'#7a6a92'});nur(SL,A);farbe({vig:.5,leucht:.6,zug:.22*k,zp:[.5,.5]});const z=.5+.5*sin(t*11),p=steh({P:[.45,.95,-.02],C:[.44,1.375,.0],br:[-.10,-.10,0],hr:[-.62,.05,0],g:{offen:1.15,blick:[0,.7],braue:[.9,-.9],mund:'o',mo:.5+.2*z},l:{p:[.78,1.62+.06*z,.30],zu:.1,z:[0,.6,.8]}});A.stell(p,t);SL.licht.visible=true;SL.licht.k.value=.16;SL.licht.set(v3(.6,16,.3),v3(.30,.2,.1),.9,.55);schwebt(t);
  const m=mitte(min(y,29));kam(t,[lerp(.30,m,ss(clamp((y-3)/8))),y,.62-.3*e],[lerp(.25,.16,k),.9,.03],lerp(56,44,k),.10*k,.10*k);SL.l.setz({z:[.2,1,0],d:[.25,1,.35],c:'#ffe6bc',s:3.4,h:1.0,a:[.5,4,.6,8,'#ffe9c0',12],b:[0,12,0,26,'#ffe2b4',20],rc:'#ffe2b0',r:1.2,rr:[0,1,0],w:2.6});male(SL,t);AN.decke(ei(seg(t,T-.18,T)),'255,246,222')}
 else{const k=seg(t,T,C[2]),e=1-pow(1-k,2.2),L=R.LICHTP;farbe({vig:.25,leucht:.35,hell:1.02+.9*pow(1-seg(t,T,T+.35),2),ton:[1.03,1,.96]});WU.wo.forEach((w,i)=>{w.position.x=(hash(i)-.5)*420+t*3});kam(t,[L.x+lerp(0,2,e),lerp(7,58,e),L.z+lerp(.8,26,e)],[L.x+lerp(0,1,e),lerp(0,24,ss(clamp((e-.10)/.9))),L.z-lerp(.4,64,ss(clamp(e*1.05)))],lerp(52,60,e),0,lerp(.16,0,e));male(WU,t);AN.decke(1-seg(t,T,T+.28),'255,246,222')}};
// ---------- 2: ziehen, druecken, mit der Schulter
const s2=(t,u)=>{const b=t<SEK(11)?0:t<SEK(13)?1:2,z=sin(t*31),kr=b==0?ss(seg(t,C[2],C[2]+.25)):b==1?ss(seg(t,SEK(11)-.05,SEK(11)+.14)):ss(seg(t,SEK(13),SEK(13)+.14))*(1-.75*ss(seg(t,SEK(14.25),SEK(14.9)))),x=.008*z*kr;buehne({nebel:'#4c4272',nah:2.4,weit:11});nur(SL,A);farbe({vig:.42,leucht:.55});let p;const gz={offen:.38+.1*(1-kr),blick:[-.6,.1],braue:[-.5,1.3*kr],mund:'p',mo:.5+.5*kr};
 if(b==0){p=steh({P:[.58+x,.86,.06],C:[.50+.10*kr+x,1.29,.08],br:[-.10,-.95,-.10*kr],hr:[-.10,.35,.06],sb:.02,g:gz,l:{},f:[[.22,.09,.34],[.62,.09,-.10]],fz:[[-.8,0,.4],[-.6,0,.7]],kp:[[-.6,.4,.8],[-.4,.2,.8]]});p.h[0]=fasst(p,.45)}
 else{const lb=b==1?[.17,1.66,.36]:[.16,1.60,.38],hn={p:lb,y:b==1?[.45,-1,.25]:[.6,-.8,.35],z:[-.85,.05,-.45],zu:-.06,e:[.9,-.7,.5]};p=b==1?steh({P:[.66-.05*kr+x,.90,.03],C:[.53-.10*kr+x,1.33,.10],br:[.28,-.90,0],hr:[.05,.45,0],g:gz,l:hn,f:[[.92,.09,.20],[.62,.09,-.02]],fz:[[-.8,0,.45],[-.7,0,.6]],fuss:0}):steh({P:[.56-.03*kr,.74+.07*kr+x,.10],C:[.40-.03*kr,1.15+.085*kr+x,.18],br:[.34-.12*kr,-.70,.16],hr:[.02+.3*(1-kr),.35,-.05],g:kr>.5?gz:{offen:.5,blick:[-.3,-.5],braue:[.4,-.7],mund:'o',mo:.4},l:hn,f:[[.76,.09,.34],[.34,.09,.02]],kp:[[.2,.2,1],[-.3,.2,1]]})}
 A.stell(p,t);const q=b==0?t-C[2]:b==1?t-SEK(11):t-SEK(13);SL.st.lege(q,b==1?[.05,1.50,.35]:[-.20,1.38,.34],.55,1.1);SL.ko.lege(t,.30+.5*kr,[-.05,1.45,.35],.6,1.3);schwebt(t);SL.licht.visible=true;SL.licht.k.value=.13;SL.licht.set(v3(.9,4.5,.3),v3(.30,.2,.2),.12,.7);
 const s=exp(-q*7),K=[[[.10,1.18,2.55-.15*u],[.12,1.14,0],48],[[.66,1.02,1.95],[.18,1.30,.05],50],[[.12,.52,1.80-.10*u],[.14,1.24,.05],54]][b];kam(t,K[0],K[1],K[2],.30*s+.05*kr,[-.05,.04,-.07][b]);SL.l.setz({z:[.25,1.1,0],d:[.45,1,.65],c:'#ffe2b4',s:3.1,h:.95,a:[.8,1.3,1.5,2.4,'#ffeccc',5],b:[-.4,2.2,-1.5,8,'#8f9cff',6],rc:'#ffdca6',r:2.0,rr:[.3,.8,-.4],w:2.2});male(SL,t)};
// ---------- 3: Messer gegen Fels, je Schlag ein Funke, auf 20 haelt er inne
const TP=[.075,1.90,.395],DK=v3(-.62,-.36,-.62).normalize();
const s3=(t,u)=>{const b=(t-SEK(0))/.6105,n=floor(b+1e-4),f=b-n,still=t>=SEK(19.42),d=seg(t,C[3],SEK(20)),off=still?.30*eo(seg(t,SEK(19),SEK(19.42)))*(1-.55*ss(seg(t,SEK(19.9),SEK(20.5)))):.30*(f<.46?eo(f/.46):1-ei((f-.46)/.54)),l=still?t-SEK(19):f*.6105,ho=ss(seg(t,SEK(19.8),SEK(20.2)));
 buehne({nebel:fm('#4c4272','#121a3c',d),nah:2.0,weit:9,him:fm('#ffc98a','#1a2a66',d),hk:lerp(2.2,1.2,d),h0:fm('#ffe0b8','#8ea8e8',d),h1:fm('#5c4c74','#1a1c3c',d)});nur(SL,A);farbe({vig:.45,leucht:.7,ton:mix([1.05,1,.94],[.92,1,1.12],d)});
 const tip=v3(TP).add(v3(.07*vn(n*3.3),.05*vn(n*5.1+4),0)),hp=tip.clone().addScaledVector(DK,-off*.8).add(v3(off*.10,off*.55,off*.1)),dir=DK.clone().add(v3(.0,off*1.1,0)).normalize();
 A.stell(steh({P:[.50,.95,.0],C:[.47-.02*(1-off*3),1.385,.05],br:[.04,-.50,.0],hr:[lerp(-.12,-.10,ho),lerp(.10,.62,ho),.14*ho],g:still?{offen:lerp(.8,1.3,ho),blick:[lerp(-.6,.5,ho),lerp(.5,.8,ho)],braue:[lerp(-.2,1.1,ho),lerp(.8,-.4,ho)],mund:'',mo:.2}:{offen:.62,blick:[-.75,.5],braue:[-.3,1.1],mund:'p',mo:.35+.3*(1-off*3)},l:mit(hp,dir,[.55,-.80,.10],[.9,-.8,.2])}),t,{messer:1,lampe:ss(seg(t,SEK(17.6),SEK(18)))*.55});
 const sp=min(tip.z,.42);SL.fu.lege(l,[tip.x-.005,tip.y,sp+.01],[.5,.6,.9],1.0);SL.st.lege(l<.6&&n<20?l*1.3:-1,[tip.x,tip.y,sp+.03],.22,.7);SL.ko.lege(t,still?0:.5*exp(-l*3),[tip.x,tip.y-.02,sp+.04],.16,1.0);schwebt(t);
 const s=exp(-l*9)*(still&&t>SEK(19.5)?0:1),k=ss(seg(t,SEK(19.6),SEK(20.6)));kam(t,mix([.16+.05*u,1.74,1.46-.14*u],[.46,1.66,1.02],k),mix([.23,1.76,.1],[.475,1.61,.08],k),lerp(44,40,k),.16*s,.05*(1-k));
 SL.l.setz({z:[.2,1.6,.1],d:[.5,1,.8],c:fm('#ffcf94','#8fb0ff',d),s:lerp(3.0,1.9,d),h:lerp(1.0,.75,d),a:[tip.x+.1,tip.y+.05,sp+.25,.15+2.2*exp(-l*12)*(still&&l>.6?0:1),'#ffe0a0',3],b:[-.2,2.4,-1.4,6,'#7f95ff',6],rc:fm('#ffdca6','#9fc0ff',d),r:2.0,rr:[.3,.8,-.3],w:1.8});male(SL,t)};
// ---------- 4: erster Einsatz. Kopf hoch, Licht faellt auf ihn, sein Schrei laeuft die Waende hinauf
const ringe=(t,y0,v,z0,z1,R0)=>{R0.forEach((k,i)=>{const a=t-SEK(k);const y=y0+v*a;SL.ring(i,y,z0,z1,hdr('#ffe9b4',1.5).getHexString?'#ffe9b4':'#fff',a>0&&a<1.25?1.0*(1-a/1.25):0,.030+.03*a)})};
const s4=(t,u)=>{const q=t-DROP,auf_=eo(clamp(q/.20)),b2=t>=SEK(23.5),ruf=[22,23,24,25].reduce((m,k)=>max(m,t<SEK(k)-.05?0:min(1,(t-SEK(k)+.05)/.08)*clamp(1-(t-SEK(k)-.30)/.2)),0);buehne({nebel:'#6a5a90',nah:3,weit:b2?46:15,him:'#fff0cc',hk:3});nur(SL,A);const bl=exp(-q*5);farbe({vig:.34,leucht:.85,hell:1+.9*bl,blitz:.25*exp(-q*9),ton:[1.07,1.01,.92],zug:b2?0:.10*bl,zp:[.5,.42]});
 A.stell(steh({P:[.46,.95,-.02],C:[.44,1.38,.02],br:[lerp(.05,-.16,auf_),-.08,0],hr:[lerp(.16,-.74,auf_),.02+.04*sin(t*5),.03*sin(t*4)],g:{offen:lerp(.7,1.22,auf_),blick:[.0,lerp(-.3,.85,auf_)],braue:[lerp(0,1.1,auf_),-.7],mund:ruf>.1?'o':'',mo:.35+.75*ruf},l:b2?{p:[.74+.06*sin(t*10),2.02,.22],zu:.02,y:[0,-1,0],z:[0,0,1],e:[1,-.1,.2]}:{p:[.66,1.56,.30],y:[.5,-.8,.1],z:[-.7,.3,-.3],zu:.25,e:[.9,-.9,.2]}}),t,{lampe:.25});
 SL.licht.visible=true;SL.licht.k.value=.42*auf_+.25*bl;SL.licht.set(v3(.62,9,.2),v3(.40,.6,.05),.34,.52);schwebt(t);
 ringe(t,1.7,b2?7.5:3.4,-1.6,b2?1.0:1.3,[21.95,22.45,22.95,23.95,24.45,24.95]);
 if(!b2){const k=ss(seg(t,DROP,SEK(23.5)));kam(t,[.47,lerp(2.22,2.44,k),lerp(.92,.80,k)],[.44,1.575,.07],lerp(40,47,k),.30*exp(-q*6)+.05*ruf,lerp(.10,-.02,k))}else{const k=seg(t,SEK(23.5),SEK(26));kam(t,[lerp(.06,.12,k),.98-.10*k,.95],[.40,2.35+.35*k,-.12],60,.08*ruf,-.05+.05*k)}
 SL.l.setz({z:[.4,1.5,0],d:[.12,1,.30],c:'#fff0cc',s:lerp(1.2,4.4,auf_),h:lerp(.7,1.25,auf_),a:[.5,2.7,.7,1+6*auf_,'#fff0cc',6],b:[-.2,1.3,1.4,2.2,'#9fb0ff',6],rc:'#fff0cc',r:2.4,rr:[0,1,-.2],w:1.6});male(SL,t)};
const SZ=[s0,s1,s2,s3,s4];
window.render=t=>{t=clamp(t,0,ENDE-1e-4);let i=0;while(i<14&&t>=C[i+1]-1e-4)i++;const e=C[i+1]||ENDE;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';if(SZ[i])SZ[i](t,clamp((t-C[i])/(e-C[i])));AN.text(t)};
document.fonts.load('40px F').then(()=>{window.render(0);window.READY=true});
