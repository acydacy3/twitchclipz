const KK=(t,z=0)=>kam([.8-.04*t,1.34+.012*sin(t*9),-1.34+.05*t+z],[.1,1.08,.55],.025*sin(t*1.3)-.02,1120,520,800);
const aus=k=>FACK.map(()=>k),stop=(a,t,d=.18)=>clamp((t-a)/d);
const BOGEN=(t,an)=>t<4.3?an:an;
const SZ=[
t=>{N=1;KK(t);kanzel(t,0);tempo(.42,16,5,t,1900,WS,11,0)},
// Eine Fackel geht an
t=>{const u=t-SC[1],an=t<AN?0:eo(clamp((t-AN)/.16)),hb=ss(clamp((t-AN-.1)/.5));N=1;M=MAT();kam([.42-.03*u,1.5,-2.15+.08*u],[.2,1.5,0],.015,1220,520,760);
 kam([.42-.03*u,1.5,-2.15+.08*u],[.2,1.52,0],.015,1220,520,790);platz(t,aus(0),{ohneLeute:1});
 const zi=[.34,1.34+.13*hb,-.3],d=[.16,1,-.05],K=pr(pl(zi,nr(d),.5));
 if(an){verlauf(-30,-30,1110,1950,(x,y)=>clamp(1.02-hypot(x-K[0],y-K[1])/(700*an)),OR,28);verlauf(-30,-30,1110,1950,(x,y)=>clamp(.9-hypot(x-K[0],y-K[1])/(330*an)),GE,28);if(t-AN<.4)fokus(K[0],K[1],260+500*(t-AN),70,4,WS,16)}
 const b0={x:-.12,y:0,z:0,g:PI/2-.5,h:1.75,a:'helfer',oben:0,p:PO({r:.03,k:.02-.1*hb}),s:{},w:{V:{r:d},H:{r:d}}};let b=greif(b0,'V',pl(zi,nr(d),-.02),[-.2,-1,.6]);b=greif(b,'H',pl(zi,nr(d),.15),[-.1,-1,.5]);
 if(!an)M=mit({},M,{haut:{f:GR,l:SW,s:SW,t:ton(.5,SW),sk:.4}});
 mann(mit(b,{t,wind:.5,hv:.07,m:{o:an?.75:.5,z:.35,bx:an?.7:.2,by:an?-.5:.1,mund:'zu',li:-1},extra:(J,zu)=>zu(pr(J.gV)[2]+.02,()=>fackel(pl(zi,nr(d),-.16),d,an,t,{l:.66,g:.62,b:1.5,sd:1,wind:.3+.25*(t<AN+.3?0:1)}))}));
 flocken(t,90,[-6,-2,1],[[-2.5,3],[-.5,3.6],[-1.5,5]],8,.016,WS,.05);tempo(.3,9,8,t,1500,WS,9)},
// Auf jeden Schlag eine mehr, die Kamera steigt
t=>{N=1;M=MAT();const k=ss(clamp((t-4.25)/.85)),an=FACK.map((a,i)=>i?stop(a,t,.12):1);const o=[lerp(-1.6,.5,k),lerp(1.75,41,k),lerp(-19.5,-9,k)],z=[0,lerp(1.9,0,k),lerp(0,1,k)];kam(o,z,-.03+.22*k,lerp(1000,1180,k),520,lerp(900,760,k));
 platz(t,an,{wind:.45,fg:lerp(.6,1.5,k),pr:lerp(4.2,4.9,k)});flocken(t,150,[-9,-3,2],[[o[0]-9,o[0]+9],[o[1]-16,o[1]+5],[o[2]+1,o[2]+24]],8,.035,WS,.05);tempo(.35,12,18,t,1700,WS,10)},
// Er sinkt, der Schnee steigt, die Lichter verschwinden
t=>{N=1;M=MAT();const u=t-SC[3],k=u/1.8,y=lerp(10.5,3.3,1-pow(1-k,1.4));const [bx,by]=[5*sin(t*31)*k,5*cos(t*37)*k];X.translate(bx,by);kam([-2.2+.5*k,1.6,-21],[-.3,lerp(5.6,4.9,k),0],.03,1010,530,760);
 const an=WEG.map((a,i)=>1-stop(a,t,.16)),W=(vorn)=>{const L=[];for(let i=0;i<54;i++){const a=hash(i*3.3)*TAU,s=clamp((t-5.25-.75*hash(i*7.1))/1.25);if(s<=0)continue;const R=3+12.5*eo(s)*(.5+.6*hash(i*5)),x=R*cos(a),z=R*sin(a);if((z<-3)!=vorn)continue;const r=(.5+2.6*s)*(.6+.6*hash(i*9)),e=pr([x,r*.5+2.4*s*hash(i*11)*(1+s),z]);if(e[2]<1.5)continue;L.push([e[0]+9*sin(t*9+i),e[1],r*e[3],e[2]])}ballen(L.sort((a,b)=>b[3]-a[3]),9)};
 platz(t,an.slice().reverse(),{wind:.5+.7*k,fg:.65,dazu:zu=>{zu([0,0,-3],()=>{W(false);
   // Scheinwerfer im Schnee
   const H=[.9+2.2,y+.9,-2.2],q=pr([-2.6,y+1.0,-2.6]),g1=pr([-6.5,0,-6]),g2=pr([-2.5,0,-8]);fuell(ek([[q[0]-8,q[1]],[q[0]+8,q[1]],g2,g1]),ton(.5,WS,24));
   heli({p:[0,y,0],g:PI-.95,roll:.07*sin(t*2.6),nick:-.05+.03*sin(t*2),t})})}});
 W(true);tempo(.16,26,3,t,2600,WS,15);const we=ss(clamp((t-6.25)/.75));if(we>0){const L=[];for(let i=0;i<26;i++){const r=(140+190*hash(i*3))*we*1.5;L.push([hash(i*5)*1240-80,lerp(2250,1900-1900*((i%7)/6),we),r])}ballen(L.sort((a,b)=>a[1]-b[1]),9,we>.6?ss((we-.6)/.4)*.999:0);voll(`rgba(248,246,240,${ss(clamp((t-6.55)/.45))})`)}},
// Weiss. Leeres Papier, nur er
t=>{const u=t-SC[4],k=ss(clamp(u/.9));N=1;M=MAT();kam([.72-.02*u,1.36,-1.42+.16*u],[.1,1.1,.55],-.01,1120,520,800);kanzel(t,1,{zitter:1});
 const a=document.createElement('canvas');const b=X;voll(`rgba(248,246,240,${.93*k})`);const P=pilot(t,{zitter:1,dreh:.35*sin(u*2.4)});N=0;M=MAT();P.b.a='pilot';const kl=C.kl;C.kl=WS;mann(P.b);P.sitz();C.kl=kl;N=1;M=MAT()},
// Einsatz: das Rad trifft den Schnee
t=>{N=1;M=MAT();const u=t-DROP,k=eio(clamp((u-.28)/.75)),[bx,by]=bebe(t,DROP,42);X.translate(bx,by);kam([lerp(3.6,.6,k),lerp(.62,1.9,k),lerp(-4.3,-17.5,k)],[lerp(1.9,-.9,k),lerp(.95,2.7,k),lerp(-.4,0,k)],lerp(.06,-.015,k),lerp(900,960,k),520,lerp(760,780,k));
 const an=aus(1),s0=clamp(u/.9);
 platz(t,an,{wind:lerp(1.5,1.0,clamp(u/1.6)),fg:.85,nur:i=>i!=0,dazu:zu=>{zu([-7.4,0,8.5],()=>schlitten([-4.6,0,8.5],t),0);zu([0,0,0],()=>heli({p:[0,-.07+.10*exp(-u*5)*cos(u*16),0],g:PI-.9,roll:.02*exp(-u*3)*sin(u*18),t,v:7.4}))}});
 const L=[];for(let i=0;i<46;i++){const a=hash(i*3.3)*TAU,R=.5+9*eo(clamp(u/1.3))*(.35+.75*hash(i*5)),x=2.1+R*cos(a),z=-.6+R*sin(a)*.8,r=(.16+.75*eo(clamp(u/.8)))*(.5+.7*hash(i*9))*(1-.8*clamp((u-.7)/1.1)),e=pr([x,r*.3+.9*sin(PI*clamp(u/1.1))*hash(i*11),z]);if(e[2]<1.2||r<.05)continue;L.push([e[0],e[1],r*e[3],e[2]])}ballen(L.sort((a,b)=>b[3]-a[3]),9);
 if(u<.5){const p=pr([2.1,.25,-.5]);fokus(p[0],p[1],300+900*u,80,6,WS,22*(1-u*1.6));X.globalAlpha=1}
 if(k>.55){X.save();helfer(2.7,-11.6,t,1,9,{g:PI*.62,wind:1.1,fg:.8,wi:1.2});X.restore()}
 flocken(t,110,[-12,-1,1],[[-9,9],[0,7],[KA.o[2]+1.5,KA.o[2]+20]],8,.03,WS,.05);tempo(.06,12,18,t,2400,WS,10)}];
const texte=t=>{const q=TXT.find(q=>t>=q[0]&&t<q[1]);if(!q)return;const[a,,Z]=q,i=TXT.indexOf(q),hell=i==4,g=Z.length>1?118:128;Z.forEach((s,j)=>tafel(s,82,(Z.length>1?1352:1440)+j*140,g,hell?WS:SW,hell?SW:WS,i?t-a-j*.3:1,{rand:hell?WS:SW,max:842}))};
window.render=t=>{t=min(t,ENDE-.001);let i=5;while(t<SC[i])i--;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;voll(SW);X.save();SZ[i](t);X.restore();X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;texte(t)};
document.fonts.load('80px Manga','AÄ').then(()=>window.READY=true);
