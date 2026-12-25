const cv=document.getElementById('c'),X=cv.getContext('2d',{willReadFrequently:false}),W=1080,H=1920;window.DUR=16.8;const G=11.08;
const K='#15171a',C='#f0e5ca',R='#d6321d',R2='#a92214',C2='#d5c7a4',K2='#2a2e33';
let rs=7;Math.random2=()=>{rs=(rs*1103515245+12345)&0x7fffffff;return rs/0x7fffffff};const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return[c,c.getContext('2d')]};const[LC,L]=mk();
let tw=0,seedN=0;
// Papierlage: Formen werden zu EINEM Schnittstueck vereint, dann Schere + Schatten
function paper(fn,{sh=1,cut=true}={}){seedN++;L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='source-over';L.clearRect(0,0,W,H);L.save();fn(L);L.restore();X.save();X.setTransform(1,0,0,1,0,0);
 const b=(hash(seedN*3.3+tw*1.7)-.5);X.translate(b*3,(hash(seedN+tw*2.3)-.5)*3);
 X.translate(540,960);X.scale(1.03,1.03);X.translate(-540,-960);X.filter=(cut?'url(#cut) ':'')+(sh?`drop-shadow(${7*sh}px ${10*sh}px ${6*sh}px rgba(0,0,0,.38))`:'')||'none';X.drawImage(LC,0,0);X.restore()}
const P=(c,p,f)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=f;c.fill()};
const ci=(c,x,y,r,f,n=26)=>P(c,[...Array(n).keys()].map(i=>{const a=i/n*TAU,q=r*(1+.012*(hash(i+r)-.5)*2);return[x+Math.cos(a)*q,y+Math.sin(a)*q]}),f);
const bg=f=>{X.setTransform(1,0,0,1,0,0);X.fillStyle=f;X.fillRect(0,0,W,H)};
// kantige Scherenschnitt-Hand. Handgelenk = 0,0, zeigt nach +x. curl[4], thumb 0..1
function hand(c,x,y,rot,s,f,{curl=[0,0,0,0],spread=.13,thumb=.2,flip=1,arm=900,cuff=null,slit=null}={}){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s*flip);
 P(c,[[-arm,-62],[-20,-50],[-20,50],[-arm,74]],f);
 P(c,[[-34,-52],[40,-86],[186,-92],[206,-40],[204,44],[180,96],[60,92],[-34,52]],f);
 const F=[[190,-68,150,46],[204,-24,176,48],[200,24,166,46],[178,68,128,42]];
 F.forEach(([bx,by,len,w],i)=>{let a=(i-1.5)*spread,px=bx-24,py=by,ww=w;const cu=curl[i],seg=[len*.5,len*.34,len*.3],k=[.25,1.25,1.05];
  for(let j=0;j<3;j++){a+=cu*k[j]*1.05;const nx=px+Math.cos(a)*(seg[j]+(j?0:24)),ny=py+Math.sin(a)*(seg[j]+(j?0:24)),n=[-Math.sin(a),Math.cos(a)],w2=ww*(j==2?.62:.9);P(c,[[px+n[0]*ww/2,py+n[1]*ww/2],[px-n[0]*ww/2,py-n[1]*ww/2],[nx-n[0]*w2/2+Math.cos(a)*(j==2?0:3),ny-n[1]*w2/2],[nx+Math.cos(a)*(j==2?16:6),ny+Math.sin(a)*(j==2?16:6)],[nx+n[0]*w2/2,ny+n[1]*w2/2]],f);if(j)ci(c,px,py,ww*.5,f,10);px=nx;py=ny;ww=w2}
  });
 const ta=-1.15+thumb*1.0;let px=52,py=-62;for(let j=0;j<2;j++){const a=ta+j*(.35+thumb*.8),l=j?74:92,w=j?46:58,n=[-Math.sin(a),Math.cos(a)],nx=px+Math.cos(a)*l,ny=py+Math.sin(a)*l,w2=w*(j?.6:.86);P(c,[[px+n[0]*w/2,py+n[1]*w/2],[px-n[0]*w/2,py-n[1]*w/2],[nx-n[0]*w2/2,ny-n[1]*w2/2],[nx+Math.cos(a)*(j?14:4),ny+Math.sin(a)*(j?14:4)],[nx+n[0]*w2/2,ny+n[1]*w2/2]],f);if(j)ci(c,px,py,w*.52,f,10);px=nx;py=ny}
 if(slit){c.strokeStyle=slit;c.lineWidth=5;for(let i=0;i<3;i++){c.beginPath();c.moveTo(150+6*i,-46+46*i);c.lineTo(196,-46+46*i);c.stroke()}}
 if(cuff){P(c,[[-150,-84],[-64,-76],[-64,80],[-150,92]],cuff);P(c,[[-arm,-88],[-176,-88],[-176,94],[-arm,102]],cuff)}c.restore()}
// ausgeschnittene Buchstaben
function word(c,s,x,y,size,f,{t=9,t0=0,st=.035,al='center',from=[0,-160],jit=1.6,track=0,max=820}={}){c.font=size+'px F';let ws=[...s].map(q=>c.measureText(q).width+track),tot=ws.reduce((a,b)=>a+b,0);if(tot>max){size*=max/tot;return word(c,s,x,y,size,f,{t,t0,st,al,from,jit,track:track*max/tot,max:1e9})}
 let px=al=='center'?x-tot/2:x;c.fillStyle=f;c.textAlign='center';c.textBaseline='alphabetic';[...s].forEach((q,i)=>{const u=clamp((t-t0-i*st)/.13);if(u>0){const e=back(u);c.save();c.translate(px+ws[i]/2+from[0]*(1-e),y+from[1]*(1-e));c.rotate(((hash(i*5+size+tw*.0)-.5)*2*jit+(hash(i+tw)-.5)*.5)*Math.PI/180);c.fillText(q,0,(hash(i*9.1+size)-.5)*size*.025);c.restore()}px+=ws[i]})}
// Taucherhelm von der Seite, blickt nach rechts
function helmet(c,x,y,s,f,win,rot=0,bodyF=f){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);P(c,[[-150,110],[110,120],[190,300],[170,900],[-330,900],[-300,260]],bodyF);ci(c,0,0,150,f,22);P(c,[[96,-92],[186,-74],[190,70],[100,92]],f);P(c,[[-40,-188],[120,-196],[126,-140],[-34,-130]],f);P(c,[[112,-204],[150,-208],[152,-128],[116,-132]],win);P(c,[[-196,-36],[-140,-50],[-136,50],[-198,40]],f);
 ci(c,72,-4,74,win,20);c.restore()}
// Schlepper im Profil, aufrecht, Nullpunkt auf der Wasserlinie Mitte
function ship(c,f,win){P(c,[[-420,-40],[-400,-96],[250,-110],[330,-170],[470,-190],[400,60],[330,120],[-350,120],[-410,60]],f);P(c,[[-60,-100],[-50,-250],[210,-260],[230,-112]],f);P(c,[[10,-240],[20,-340],[170,-346],[182,-250]],f);P(c,[[-190,-100],[-176,-300],[-104,-304],[-96,-100]],f);P(c,[[88,-340],[92,-470],[108,-470],[110,-340]],f);P(c,[[40,-420],[160,-428],[160,-412],[40,-404]],f);
 for(const x of[-20,46,112,176])P(c,[[x-20,-226],[x+20,-228],[x+20,-190],[x-20,-188]],win);for(const x of[-300,-200,-100,0,100,200])ci(c,x,-34,17,win,12);P(c,[[-190,-262],[-176,-300],[-104,-304],[-104,-264]],win);
 ci(c,-392,110,44,f,14);P(c,[[-470,60],[-432,56],[-432,166],[-470,170]],f)}
const rays=(c,x,y,n,r0,r1,w,f,ph=0)=>{for(let i=0;i<n;i++){const a=i/n*TAU+ph+hash(i)*.08,q=w*(.6+hash(i+3)*.8);P(c,[[x+Math.cos(a-q)*r1,y+Math.sin(a-q)*r1],[x+Math.cos(a+q)*r1,y+Math.sin(a+q)*r1],[x+Math.cos(a)*r0,y+Math.sin(a)*r0]],f)}};
const shards=[...Array(34).keys()].map(i=>({a:hash(i)*TAU,v:500+hash(i+8)*1300,r:20+hash(i+4)*58,s:(hash(i+6)-.5)*14,k:i%3}));
// ---------- Szenen
function s1(t){ // Hand faellt ins Bild, haengt vor der Schrift
 bg(R);const z=1+t*.045;const sc=c=>{c.translate(540,900);c.scale(z,z);c.translate(-540,-900)};
 paper(c=>{sc(c);P(c,[[-80,-80],[1160,-80],[1160,150],[-80,236]],R2)});
 paper(c=>{sc(c);word(c,'EINE',345,610,380,C,{t:t+.25,from:[0,220],max:460})});
 const d=elastic(t+.10,1,1.5,3.2),sw=.13*Math.sin(t*3.6+.6)*Math.exp(-t*.55);
 paper(c=>{sc(c);word(c,'HAND',540,1300,440,C,{t:t+.16,from:[0,260]})});
 paper(c=>{sc(c);c.translate(800,-60);c.rotate(sw);hand(c,0,lerp(380,560,d),Math.PI/2,1.5,K,{arm:700,curl:[.18,.10,.16,.26].map((q,i)=>q+.07*Math.sin(t*3+i)),spread:.10,thumb:.1})},{sh:1.6});
 if(t>.56)paper(c=>{sc(c);const u=eo(seg(t,.56,.74));c.translate(lerp(-900,0,u),0);P(c,[[150,1362],[930,1338],[924,1508],[144,1524]],K);word(c,'IM WRACK',540,1494,140,C,{})})}
function s2(t){const u=t-1.55; // Kegel aus Papier, Taucher, Anhaenger
 bg(K);const p=1+u*.03;const sc=c=>{c.translate(540,900);c.scale(p,p);c.translate(-540,-900)};
 const swp=lerp(-.5,0,elastic(u*1.5,1,1.1,3));
 paper(c=>{sc(c);c.translate(330,985);c.rotate(swp-.36);P(c,[[0,-22],[1300,-470],[1300,470],[0,22]],C)});
 const sw=.09*Math.sin(t*3);
 paper(c=>{sc(c);c.translate(800,-40);c.rotate(sw);hand(c,0,560,Math.PI/2,1.12,K,{arm:700,curl:[.2,.12,.18,.3],spread:.1,thumb:.12})},{sh:1.2});
 // Zettel am Handgelenk
 const tg=back(seg(t,2.62,2.84));if(tg>0)paper(c=>{sc(c);c.translate(800,-40);c.rotate(sw);c.translate(-40,560);c.rotate(.5+.35*Math.exp(-(t-2.6)*2)*Math.sin((t-2.6)*13));c.scale(tg,tg);c.strokeStyle=K;c.lineWidth=7;c.beginPath();c.moveTo(20,-10);c.lineTo(-20,64);c.stroke();P(c,[[-72,60],[-20,34],[34,60],[40,300],[-78,300]],R);ci(c,-20,74,11,C,10);c.save();c.translate(-20,254);word(c,'TOT',0,0,72,C,{jit:0});c.restore()},{sh:1.2});
 const hx=lerp(-260,205,eo(seg(u,0,.7)))+8*Math.sin(t*2);
 paper(c=>{sc(c);helmet(c,hx,1010+10*Math.sin(t*1.7),1.35,R,K,-.13+.05*Math.sin(t*1.3),R)},{sh:1.6});
 paper(c=>{sc(c);const bl=t%1.9<.12?.12:1,sq=t>2.6?.55:1;c.translate(hx+118,985+10*Math.sin(t*1.7));c.scale(1,bl*sq);ci(c,-24,0,24,C,14);ci(c,44,0,24,C,14);ci(c,-14,0,10,K,9);ci(c,54,0,10,K,9)},{sh:0});
 paper(c=>{const l=t<2.68?'DER TAUCHER HÄLT SIE':'FÜR DIE EINES TOTEN';word(c,l,540,1500,150,t<2.68?C:C,{t,t0:t<2.68?1.62:2.68,st:.018,from:[0,90]})})}
function s3(t){ // 60, Schiff kippt und sinkt
 // Kentern zuerst, dann laufen die Stunden: das Schiff LIEGT, waehrend gezaehlt wird
 const LD=5.45,rot=Math.PI*eio(seg(t,4.3,5.15)),deep=seg(t,4.25,5.4);
 bg(C);
 const wl=lerp(760,-300,eio(seg(t,4.4,5.5)));
 const wave=(y,f,a,ph)=>paper(c=>P(c,[[-40,2000],...[...Array(25).keys()].map(i=>[-40+i*48,y+a*(i%2?1:-1)+16*Math.sin(i*.9+Math.floor(t*12)/12*ph)]),[1160,2000]],f));
 // Riesenzahl
  wave(wl,R,20,3);
 const g0=lerp(2350,1370,eio(seg(t,4.5,5.5)));
 const land=t>LD?Math.exp(-(t-LD)*7)*Math.sin((t-LD)*36)*14:0;
 const shp=()=>paper(c=>{c.translate(540+(1-deep)*18*Math.sin(t*2.4),lerp(wl-46,1030,eio(seg(t,4.3,LD)))+land);c.rotate(rot+.05*Math.sin(t*2.6)*(1-deep)+.10*deep+.018*Math.sin(t*1.9)*deep);const zz=1.0+.07*ss(seg(t,5.6,8.4));c.scale(zz,zz);ship(c,K,C)},{sh:1.5});
 if(rot<.12)shp();
 wave(wl+120,R2,18,-4);
 if(rot>=.12)shp();
 // Tiefe: Papierstreifen werden dunkler
 if(deep>0)paper(c=>{for(let i=0;i<4;i++){const y=lerp(2300,1500+i*0,1)}P(c,[[-40,g0],[200,g0-26],[520,g0+14],[840,g0-22],[1130,g0+8],[1130,2050],[-40,2050]],K)});
 if(t>LD)paper(c=>{for(let i=0;i<9;i++){const p=(t*.42+hash(i)*3)%1,x=560+(hash(i+4)-.5)*560+22*Math.sin(p*9+i);ci(c,x,1000-p*560,(9+hash(i+2)*20)*(1-p*.6),C2,10)}},{sh:.5});
 if(t>LD&&t<LD+.9)paper(c=>{const u=seg(t,LD,LD+.75);for(let i=0;i<12;i++){const s=i<6?-1:1,k=i%6;ci(c,540+s*(150+k*50+u*(190+k*40)),g0-14-eo(u)*(60+hash(i)*110),(46-k*3)*(1-u*.8),C2,12)}},{sh:.6});
 // Schrift: KOPFUEBER steht kopf
 if(t<6.02)paper(c=>{const n=Math.round(lerp(1,60,eo(seg(t,4.4,5.2)))),o=ei(seg(t,5.85,6.02));c.translate(0,-o*900);word(c,String(n),540,560,470,t<4.75?R:C,{t:9,jit:.6});if(t>4.86)word(c,'STUNDEN',540,735,170,C,{t,t0:4.86,st:.02,from:[0,90]})});
 if(t>=5.3&&t<6.62)paper(c=>word(c,'LIEGT DAS SCHIFF',540,1510,150,C,{t,t0:5.3,st:.016,from:[0,80]}));
 if(t>=5.95)paper(c=>{c.translate(540,470);c.rotate(Math.PI*eio(seg(t,6.12,6.5)));word(c,'KOPFÜBER',0,82,240,K,{t,t0:5.95,st:.02})});
 if(t>=6.62)paper(c=>word(c,'AUF DEM MEERESGRUND',540,1510,150,C,{t,t0:6.62,st:.014,from:[0,80]}));
 if(t>7.3)paper(c=>{const u=back(seg(t,7.3,7.5));c.translate(830,700);c.rotate(.12);c.scale(u,u);ci(c,0,0,122,K,24);word(c,'30 M',0,32,84,C,{jit:0})})}
function duo(c,which,f,cf,g){ // Haende der grossen Griff-Szene
 const u=g;if(which==0){const x=lerp(-60,250,eio(seg(u,0,1))),y=lerp(1560,1130,eio(seg(u,0,1)));hand(c,x,y,-.44,1.25,f,{arm:900,curl:[.02,.0,.03,.08],spread:.12,thumb:.25,cuff:cf})}}
function s4(t){ // Annaeherung und Griff
 const u=t-G,after=u>=0;
 const pal=after&&u<.14?[C,R,K]:[R,C,K];bg(pal[0]); // schwarze Hand ist immer der Koch; ein einziger Lichtwechsel
 const a=seg(t,8.4,G),z=after?1.12+.34*Math.exp(-u*4):lerp(1,1.12,ss(a)),shx=after?46*Math.exp(-u*6)*vn(u*40):0,shy=after?46*Math.exp(-u*6)*vn(u*40+9):0;
 const sc=c=>{c.translate(540+shx,930+shy);c.scale(z,z);c.translate(-540,-930)};
 // Ringe ziehen sich zu
 if(!after)for(let i=0;i<4;i++)paper(c=>{sc(c);const r=lerp(1150-i*210,860-i*205,ss(a))+10*Math.sin(t*6+i);ci(c,560,900,r,i%2?R:R2,30)},{sh:.8});
 else paper(c=>{sc(c);rays(c,560,900,22,lerp(120,260,eo(clamp(u/.4))),1700,.075,pal[0]==R?R2:pal[2],u*.25)},{sh:.6});
 const tr=!after&&t>10.2?(hash(tw)-.5)*8*seg(t,10.2,G):0;
 // Taucher von links unten
 const g1=after?1:kf(t,[[8.4,0],[9.2,.62,eo],[10.9,.86,x=>x],[G,.9]]);
 const jerk=after?46*Math.exp(-u*5)*Math.cos(u*22):0;
 paper(c=>{sc(c);const x=lerp(-420,300,g1)+jerk+tr,y=lerp(1480,1082,g1)-jerk*.4;hand(c,x,y,-.46,1.22,pal[1],{arm:1000,curl:after?[.3,.28,.3,.34]:[.03,.0,.04,.10],spread:.12,thumb:after?.5:.22,cuff:pal[1]==C?C2:pal[1]})},{sh:1.5});
 // Koch von rechts oben
 const kx=after?742+jerk:kf(t,[[8.4,980],[8.9,846,eo],[G-.3,836],[G-.1,868,eio],[G,742,ei]]),ky=after?688-jerk*.3:kf(t,[[8.4,420],[8.9,560,eo],[G-.3,566],[G-.1,540,eio],[G,688,ei]]),kr=after?2.42:kf(t,[[8.4,2.0],[G-.3,1.96],[G-.1,2.2,eio],[G,2.42,ei]]),cu=after?1:kf(t,[[8.4,0],[G-.3,0],[G-.1,-.5,eio],[G,1,ei]]);
 paper(c=>{sc(c);hand(c,kx,ky+(after?0:9*Math.sin(t*2.2)),kr,1.26,pal[2],{flip:1,arm:1100,curl:[.22,.14,.2,.3].map((q,i)=>lerp(q,.86+.05*i,Math.max(0,cu))*(cu<0?1+cu*1.6:1)),spread:after?.05:.11,thumb:lerp(.1,1.0,Math.max(0,cu))})},{sh:1.7});
 // Taucherdaumen wieder ueber die Finger: verschraenkt
 if(after&&u<.9)paper(c=>{sc(c);for(const s of shards){const k=1-Math.exp(-u*3),x=560+Math.cos(s.a)*s.v*k,y=900+Math.sin(s.a)*s.v*k+u*u*500,r=s.r*(1-u*.7),q=s.s*u;P(c,[[x+Math.cos(q)*r,y+Math.sin(q)*r],[x+Math.cos(q+2)*r*.8,y+Math.sin(q+2)*r*.8],[x+Math.cos(q+4)*r,y+Math.sin(q+4)*r]],[C,K,R2][s.k])}},{sh:.8});
 if(!after){if(t<9.75)paper(c=>word(c,t<9.0?'ER GREIFT':'NACH IHR',540,1500,240,C,{t,t0:t<9.0?8.5:9.0,st:.022,from:[0,120]}));
  // Blende schliesst sich um die Luecke
  const ir=ss(seg(t,9.7,G-.05));if(ir>0)paper(c=>{c.fillStyle=K;c.beginPath();c.rect(-20,-20,W+40,H+40);const r=lerp(1300,330,ir);for(let i=26;i>=0;i--){const an=i/26*TAU;c.lineTo(590+Math.cos(an)*r,880+Math.sin(an)*r)}c.fill('evenodd')},{sh:1.2})}}
const clasp=(c,jx,jy,a,b)=>{hand(c,300+jx,1082+jy,-.46,1.22,a,{arm:1300,curl:[.3,.28,.3,.34],spread:.12,thumb:.5,cuff:a==C?C2:a})};
const clasp2=(c,jx,jy,b)=>hand(c,742+jx,688+jy,2.42,1.26,b,{arm:1300,curl:[.86,.91,.96,1.0],spread:.05,thumb:1});
const tug=t=>{let v=0;for(const q of[12.0,12.46,12.86])v+=(t>q?1:0)*(1-Math.exp(-(t-q)*9)*Math.cos((t-q)*20));return v};
function s5(t){ // die Hand zieht: Ruck, Ruck, Ruck
 bg(R);const v=tug(t),jx=46*v,jy=-40*v,z=1.22-.03*v;const sc=c=>{c.translate(540,880);c.scale(z,z);c.translate(-560-jx*.55,-900-jy*.55)};
 paper(c=>{sc(c);rays(c,560,900,20,170,1900,.07,R2,-t*.1)},{sh:.4});
 paper(c=>{sc(c);clasp(c,jx,jy,C)},{sh:1.5});paper(c=>{sc(c);clasp2(c,jx,jy,K)},{sh:1.7});
 paper(c=>{P(c,[[-40,-40],[1120,-40],[1120,330],[-40,392]],K);word(c,'UND DIE HAND',540,300,230,C,{t,t0:11.72,st:.02,from:[0,-120]})});
 if(t>12.3)paper(c=>{const u=eo(seg(t,12.3,12.45));c.translate(0,(1-u)*500);P(c,[[-40,1330],[1120,1270],[1120,2000],[-40,2000]],K);word(c,'GREIFT ZURÜCK',540,1500,300,R,{t,t0:12.36,st:.03,jit:2.2,from:[0,140]})})}
function s6(t){ // gemeinsam nach oben: Licht, Welle, LEBT
 const up=eo(seg(t,13.25,14.4)),br=elastic((t-14.98)*1.2,1,1.4,3.4),end=ei(seg(t,16.2,16.8)),z=1+(t-13.5)*.02;bg(K);
 const sc=c=>{c.translate(540,690);c.scale(z,z);c.translate(-540,-820)};const cy=lerp(1500,690,up);
 if(t>14.9)paper(c=>{sc(c);rays(c,540,cy,26,lerp(560,600,br),lerp(600,1300,eo(seg(t,14.98,15.3))),.034,C,t*.12)},{sh:.6});
 paper(c=>{sc(c);ci(c,540,cy,lerp(120,520,up)+(t>14.98?26*br:0),R,36)},{sh:1});
 const y=lerp(1500,0,up)+10*Math.sin(t*2.4);
 paper(c=>{sc(c);c.translate(0,y);hand(c,400,1010,-1.62,1.08,C,{arm:1100,curl:[.3,.28,.3,.34],spread:.12,thumb:.5})},{sh:1.4});
 paper(c=>{sc(c);c.translate(0,y);const w=t>14.98?.13*Math.sin((t-14.98)*13)*Math.exp(-(t-14.98)*.5):0;c.translate(600,980);c.rotate(w);hand(c,0,-120,-1.52,1.3,K,{arm:1100,curl:t>14.9?[0,0,0,0]:[.34,.3,.36,.42],spread:lerp(.08,.19,seg(t,14.9,15.1)),thumb:lerp(.4,-.05,seg(t,14.9,15.1))})},{sh:1.7});
 const wv=(yy,f,p)=>paper(c=>P(c,[[-40,2000],...[...Array(25).keys()].map(i=>[-40+i*48,yy+17*(i%2?1:-1)+15*Math.sin(i*.9+p*Math.floor(t*12)/12)]),[1160,2000]],f));
 wv(1070,R2,3);wv(1160,K,-4);
 if(t>=14.34)paper(c=>word(c,'DER SCHIFFSKOCH',540,1285,170,C,{t,t0:14.34,st:.018,from:[0,90]}));
 if(t>=14.98)paper(c=>word(c,'LEBT',540,1535,250,R,{t,t0:14.98,st:.03,from:[0,220]}),{sh:1.4});
 if(end>0)paper(c=>ci(c,540,560,end*1700,R,40),{sh:1.5})}
// Papierfaser
const tex=(()=>{const[c,x]=mk();x.fillStyle='#fff';x.fillRect(0,0,W,H);const d=x.getImageData(0,0,W,H),n=d.data;for(let i=0;i<W*H;i++){const px=i%W,py=i/W|0,v=238+20*(Math.random2()-.5)+7*vn(px*.011+5)*vn(py*.009+2);n[i*4]=n[i*4+1]=n[i*4+2]=v}x.putImageData(d,0,0);x.strokeStyle='rgba(60,40,20,.10)';for(let i=0;i<420;i++){x.lineWidth=.8+hash(i)*1.2;x.beginPath();const a=hash(i+.3)*W,b=hash(i+.6)*H,q=hash(i+.9)*TAU;x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(q)*20,b+Math.sin(q)*20,a+Math.cos(q+.6)*46,b+Math.sin(q+.6)*46);x.stroke()}return c})();
window.render=t=>{tw=Math.floor(t*12);seedN=0;t<1.55?s1(t):t<4.22?s2(t):t<8.4?s3(t):t<11.7?s4(t):t<13.5?s5(t):s6(t);X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='multiply';X.drawImage(tex,(hash(Math.floor(t*6))-.5)*0,0);X.globalCompositeOperation='source-over'};
document.fonts.load('40px F').then(()=>{window.READY=true});
