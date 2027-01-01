// Zwei Orte zugleich: oben der Pilot, unten der Platz. Auf 8,2 sprengt die Landung den Rahmen.
const aus=k=>FACK.map(()=>k),stop=(a,t,d=.18)=>clamp((t-a)/d),RA='#fbf6e6';
const verschoben=(dx,dy,fn)=>{X.save();X.translate(dx,dy);fn();X.restore()};
const KK=(t,cx,cy,f)=>kam([.74-.03*t,1.80+.012*sin(t*9),-1.20+.02*t],[.10,1.14,.55],.025*sin(t*1.3)-.02,f,cx,cy);
const innen=(t,w,cx=520,cy=850,f=1180,o={})=>{M=kanzM();lichtvon(.5,-.8);KK(min(t,2.4),cx,cy,f);KA.cr=cos(.025*sin(t*1.3)-.02);KA.sr=sin(.025*sin(t*1.3)-.02);kanzel(t,w,o);if(w<1)schein(540,cy-560,900,'#a9c8ff',.35)};
// Lage am Boden, eine Fackel geht an
const eine=t=>{const u=t-SC[1],an=t<AN?0:eo(clamp((t-AN)/.16)),hb=ss(clamp((t-AN-.1)/.5));M=an?warmM():nachtM();lichtvon(.8,-.5);kam([.42-.03*u,1.5,-2.15+.08*u],[.13,1.62,0],.015,1420,500,1090);platz(t,aus(0),{ohneLeute:1});
 const zi=[.34,1.34+.10*hb,-.3],d=[.16,1,-.05],K=pr(pl(zi,nr(d),.5));if(an){schein(K[0],K[1],1100*an,'#ff8a2a',.8);schein(K[0],K[1],460*an,'#ffd27a',.8);X.globalAlpha=.16;strahlen(K[0],K[1],14,t*.25,'#ffc266');X.globalAlpha=1;if(t-AN<.3)fokus(K[0],K[1],260+500*(t-AN),60,4,'#fff1cf',16)}
 const b0={x:-.12,y:0,z:0,g:PI/2-.5,h:1.75,a:'helfer',oben:1,p:PO({r:.03,k:.02-.1*hb}),s:{},w:{V:{r:d},H:{r:d}}};let b=greif(b0,'V',pl(zi,nr(d),-.02),[-.2,-1,.6]);b=greif(b,'H',pl(zi,nr(d),.15),[-.1,-1,.5]);
 mann(mit(b,{t,wind:.5,hv:.07,m:{o:an?.75:.5,z:.35,bx:an?.7:.2,by:an?-.5:.1,mund:'zu',li:-1},extra:(J,zu)=>zu(pr(J.gV)[2]+.02,()=>fackel(pl(zi,nr(d),-.16),d,an,t,{l:.58,g:.34,b:1.15,sd:1,wind:.3+.25*(t<AN+.3?0:1)}))}));
 {const w=C.w0;C.w0=an?'#ffe3b8':'#5b74bf';const L=[];for(let i=0;i<30;i++)L.push([-60+1200*hash(i*3),1600+50*sin(i*1.3)+(i/30)*300,110+60*hash(i*7),0]);ballen(L,7);C.w0=w}
 flocken(t,90,[-6,-2,1],[[-2.5,3],[-.5,3.6],[-1.5,5]],8,.016,'#eaf3ff',.05);tempo(.3,9,8,t,1500,'#eaf3ff',9)};
const viele=t=>{M=nachtM();lichtvon(-.5,-.8);const k=ss(clamp((t-4.25)/.85)),an=FACK.map((a,i)=>i?stop(a,t,.12):1),o=[lerp(7.6,.5,k),lerp(1.85,41,k),lerp(-16.8,-9,k)];kam(o,[lerp(2.2,0,k),lerp(1.5,0,k),lerp(3,1,k)],-.03+.22*k,lerp(1000,920,k),520,lerp(1090,1010,k));
 platz(t,an,{wind:.45,fg:lerp(.7,.62,k),ms:lerp(60,115,k),pr:lerp(4.2,4.9,k)});for(let i=0;i<8;i++){const q=RING[FOLGE[i]],e=pr([q[0],1.9,q[1]]);if(e[2]>1)schein(e[0],e[1],lerp(230,210,k),'#ff8a2a',.55*an[i])}
 flocken(t,150,[-9,-3,2],[[o[0]-9,o[0]+9],[o[1]-16,o[1]+5],[o[2]+1,o[2]+24]],8,.035,'#eaf3ff',.05);tempo(.35,12,18,t,1700,'#eaf3ff',10)};
const sinken=(t,cy=760)=>{M=nachtM();lichtvon(-.6,-.7);const u=t-SC[3],k=u/1.8,y=lerp(9.6,2.4,1-pow(1-k,1.4));X.translate(5*sin(t*31)*k,5*cos(t*37)*k);kam([-2.2+.5*k,6.2,-20.5],[-.3,lerp(4.6,4.2,k),0],.03,1000,530,cy);
 const an=WEG.map((_,i)=>1-stop(WEG[7-i],t,.16)),W_=vorn=>{const L=[];for(let i=0;i<110;i++){const a=hash(i*3.3)*TAU,s=clamp((t-5.25-.5*hash(i*7.1))/1.35);if(s<=0)continue;const R=2+14*s*(.55+.5*hash(i*5)),x=R*cos(a),z=R*sin(a);if((z<-3)!=vorn)continue;const r=(.3+1.25*s)*(.6+.6*hash(i*9)),e=pr([x,r*.5+1.1*s*hash(i*11)*(1+s),z]);if(e[2]<1.5)continue;L.push([e[0]+9*sin(t*9+i),e[1],r*e[3],e[2]])}ballen(L.sort((a,b)=>b[3]-a[3]),8)};an[6]=0;
 platz(t,an,{nur:i=>i!=7,wind:.5+.7*k,fg:.7,ms:58,dazu:zu=>zu([0,0,-3],()=>{W_(false);const q=pr([-2.6,y+1.0,-2.6]),g1=pr([-6.8,0,-6]),g2=pr([-2.2,0,-8]);X.save();X.globalCompositeOperation='screen';fuell(ek([[q[0]-8,q[1]],[q[0]+8,q[1]],g2,g1]),grad(0,q[1],0,g1[1],['#dbe9ffcc','#9dbdf522']));X.restore();heli({p:[0,y,0],g:PI-.95,roll:.07*sin(t*2.6),nick:-.05+.03*sin(t*2),t});for(let i=0;i<1;i++)schein(q[0],q[1],120,'#eaf3ff',.9)})});
 RING.forEach((q,i)=>{const e=pr([q[0],2,q[1]]),a=an[FOLGE.indexOf(i)];if(i!=7&&e[2]>1)schein(e[0],e[1],170,'#ff8a2a',.5*a)});W_(true);tempo(.16,26,3,t,2600,'#eaf3ff',14);const we=ss(clamp((t-6.25)/.75));if(we>0){const L=[];for(let i=0;i<26;i++)L.push([hash(i*5)*1240-80,lerp(2250,1900-1500*((i%7)/6),we),(140+190*hash(i*3))*we*1.4,0]);ballen(L.sort((a,b)=>a[1]-b[1]),8,we>.6?ss((we-.6)/.4)*.999:0)}voll(`rgba(238,246,255,${ss(clamp((t-6.6)/.4))})`)};
const landung=t=>{M=nachtM();lichtvon(-.6,-.7);const u=t-DROP,k=eio(clamp((u-.28)/.75)),[bx,by]=bebe(t,DROP,42);X.translate(bx,by);kam([lerp(3.6,-.5,k),lerp(.62,3.9,k),lerp(-4.3,-13.6,k)],[lerp(1.7,-.5,k),lerp(.95,1.5,k),lerp(.2,0,k)],lerp(.06,-.015,k),lerp(900,1330,k),lerp(520,540,k),lerp(820,860,k));
 platz(t,aus(1),{wind:lerp(1.5,1.0,clamp(u/1.6)),fg:.85,nur:i=>i!=0&&i!=7,wasBoden:()=>k>.3&&lichtung(.1,-7.6,3.6,1),dazu:zu=>{zu([-4,0,.6],()=>schlitten([-1.25,0,.6],t));zu([0,0,0],()=>heli({p:[4.3*k,-.07+.10*exp(-u*5)*cos(u*16),2.6*k],g:PI-1.2,roll:.02*exp(-u*3)*sin(u*18),t}))}});
 const L=[];for(let i=0;i<90;i++){const a=hash(i*3.3)*TAU,R=1.3+8.5*eo(clamp(u/1.3))*(.35+.75*hash(i*5)),x=2.1+2*k+R*cos(a),z=-.6+2.6*k+R*sin(a)*.8,r=(.12+.5*eo(clamp(u/.8)))*(.5+.7*hash(i*9))*(1-clamp((u-.75)/.6)),e=pr([x,r*.3+.9*sin(PI*clamp(u/1.1))*hash(i*11),z]);if(e[2]<2.6||r<.05||u<.7&&z<.6&&abs(x-2.1)<1.6)continue;L.push([e[0],e[1],min(150,r*e[3]),e[2]])}ballen(L.sort((a,b)=>b[3]-a[3]),8);
 if(u<.5){const p=pr([2.1,.25,.2]);fokus(p[0],p[1],300+900*u,80,6,'#f4f9ff',22*(1-u*1.6))}
 if(k>.3)helfer(.1,-7.6,t,1,9,{g:PI*.62,wind:-.9,fg:.8,wi:1.2});RING.forEach((q,i)=>{const e=pr([q[0],2,q[1]]);if(i&&i!=7&&e[2]>3)schein(e[0],e[1],150,'#ff8a2a',.5)});if(k>.55){const e=pr([.1,2,-7.6]);schein(e[0],e[1],330,'#ff8a2a',.55)}
 {const w=C.w0;C.w0=hexm('#a9c2f2','#ffe3b8',k);const L=[],h=40+60*sin(PI*k);for(let i=0;i<30;i++)L.push([-60+1200*hash(i*3),h+1700+60*sin(i*1.3)+(i/30)*300,110+60*hash(i*7),0]);ballen(L,7);C.w0=w}
 flocken(t,110,[-12,-1,1],[[-9,9],[0,7],[KA.o[2]+1.5,KA.o[2]+20]],8,.03,'#eaf3ff',.05);tempo(.06,12,18,t,2400,'#eaf3ff',10)};
// Panelkanten: schraeger Steg bei y = Y
const OB=(Y,d=34)=>[[30,30],[1050,30],[1050,Y-d],[30,Y+d]],UN=(Y,d=34)=>[[30,Y+d+26],[1050,Y-d+26],[1050,1890],[30,1890]];
const papier=()=>{voll(RA);X.globalAlpha=.5;voll(ton(.22,'#d9cfae',16));X.globalAlpha=1};
const SZ=t=>{if(t<SC[1]){papier();panel([[30,30],[1050,30],[1050,1890],[30,1890]],1,[0,0],()=>innen(t,0),{w:6,rand:RA});return}
 if(t<SC[4]){papier();const Y=t<SC[3]?lerp(1920,640,eo(clamp((t-SC[1])/.16))):640,w=t<SC[3]?0:ss(clamp((t-5.6)/1.35));
  panel(OB(Y),1,[0,0],()=>innen(t,w,520,lerp(850,400,eo(clamp((t-SC[1])/.16))),lerp(1180,900,eo(clamp((t-SC[1])/.16)))),{w:6,rand:RA});
  const S=[SC[3],SC[2],SC[1]].find(a=>t>=a),f={[SC[1]]:eine,[SC[2]]:viele,[SC[3]]:q=>sinken(q,1010)}[S];panel(UN(Y),t-S,[0,S==SC[1]?700:0],()=>f(t),{w:6,rand:RA});return}
 if(t<SC[5]){const u=t-SC[4],e=eo(clamp(u/.22)),k=ss(clamp(u/.9));papier();panel([[30,30],[1050,30],[1050,lerp(606,1890,e)],[30,lerp(674,1890,e)]],1,[0,0],()=>{innen(t,1,520,lerp(400,850,e),lerp(900,1240,e),{zitter:1});voll(`rgba(238,246,255,${.9*k})`);const P=pilot(t,{zitter:1,dreh:.35*sin(u*2.4)});mann(P.b);P.sitz()},{w:6,rand:RA});return}
 // Der Rahmen zerspringt
 landung(t);X.setTransform(1,0,0,1,0,0);const u=t-DROP;if(u<.55)for(let i=0;i<14;i++){const a=i/14*TAU+.2,r=760+2300*u,x=540+cos(a)*r*.62,y=960+sin(a)*r,w=i*1.3+u*(i%2?7:-6),L=130+150*hash(i*3);bei(x,y,1,w,()=>{const q=ek([[-L,-22],[L*.8,-30],[L,18],[-L*.9,26]]);X.strokeStyle=SW;X.lineWidth=12;X.stroke(q);fuell(q,RA)})}
};
const texte=t=>{const i=TXT.findIndex(q=>t>=q[0]&&t<q[1]);if(i<0)return;const[a,,Z]=TXT[i],g=Z.length>1?112:120,y=Z.length>1?1364:1498;Z.forEach((s,j)=>tafel(s,76,y+j*146,g,i==4?RA:SW,i==4?SW:RA,i?t-a-j*.3:1,{max:800,r:-.012}))};
window.render=t=>{t=min(t,ENDE-.001);X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';X.save();SZ(t);X.restore();X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;texte(t)};
document.fonts.load('80px Klar','AÄ').then(()=>window.READY=true);
