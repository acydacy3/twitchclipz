// Einstellungen 1 bis 8. Jede ist eine reine Funktion der Zeit, SZ[i](t).
const SZ=[],ST0=SCHNITT,hell=(a,b,x)=>lerp(a,b,clamp(x));
const schluss=(u,d)=>clamp(u/d);
// Hut aufgesetzt: kr Neigung nach vorn, rl schief, dy hoeher, dx seitlich
const HU=(x={})=>mit({kr:.17},x);
// Ort am Hutrand in der Welt: seite -1/+1 (Figur links/rechts), Kopfmitte hc, Kopfmass
const KM=.094*1.06,kopfort=o=>lokv(o).lok([.014,.883,0]);
const steuerrad=(x,y,r,w)=>{const m=ma('#8a5a34','#54341f');for(let i=0;i<8;i++){const a=w+i/8*TAU,c=cos(a),s=sin(a);ink([[x,y],[x+c*r*1.25,y+s*r*1.25]],r*.13,SW,2);ink([[x,y],[x+c*r*1.25,y+s*r*1.25]],r*.075,m.f,2)}for(const[q,w1]of[[.18,SW],[.105,m.f]]){X.strokeStyle=w1;X.lineWidth=r*q;X.stroke(kreis(x,y,r))}form(kreis(x,y,r*.2),m,r*.04,r*.05)};
// 1 Steuerhaus bei Nacht: vorn der Mann mit dem Strohhut, vor der Scheibe die Rohre des Forts
SZ.push(t=>{const u=t/3.21,w=.34*sin(t*2.5+.9),z=1+.05*u;X.save();X.translate(540,640);X.scale(z,z);X.rotate(.008*sin(t*1.3));X.translate(-540,-640);lichtvon(-.7,-.6);
 himmel([N0,N2,'#3a57ad'],900);sterne(26,300,3,t);festung(-60,1140,250,960,{c:'#26306e',k:'#101742',rh:40,zi:7});
 for(const[x,y,r]of[[610,330,26],[760,345,28],[470,345,26]]){scharte(x,y,r);kanone(x,y-4,r*.7,x,y+6,r,{vorn:1})}
 wasser(880,1100,t,['#1a2660','#0c1438']);
 const st=[0,1,2,3,4].reduce((s,k)=>s+(t<SEK(k)?0:elastic((t-SEK(k))*3+.02,1,1,6)),0),vr=ss(seg(t,0,.5));kanone(1120,300,120,lerp(985,905,vr)-9*st,lerp(450,478,vr)+6*st,lerp(118,140,vr)+8*st,{vorn:1});kanone(-60,250,130,lerp(70,140,vr)+7*st,lerp(410,436,vr)+6*st,lerp(130,156,vr)+8*st,{vorn:1});
 nebel(760,t,{r:110,a:.72,c:'#3d57a8',h:'#8fb4ee',sd:3,v:26});nebel(900,t,{r:130,a:.9,c:'#25377f',h:'#6f93da',sd:8,v:-20});
 // Fensterrahmen
 const ho=ma('#3a2c4c','#1f1730');for(const x of[-30,338,720,1060])form(ek([[x-22,90],[x+22,90],[x+22,980],[x-22,980]]),ho,6,10);form(ek([[-60,60],[1140,60],[1140,118],[-60,118]]),ho,6,14);form(ek([[-60,930],[1140,930],[1140,1010],[-60,1010]]),ho,6,16);recht(-60,-60,1200,124,'#171029');recht(-60,1010,1200,980,'#150f2a');for(let i=0;i<9;i++)recht(-60,1010+i*110,1200,5,'#090716');
 // Mann am Rad, ohne Hut, im Schatten
 welt('dunkel');kb(760,215,640);lage(()=>{let o={x:0,y:0,z:0,g:PI/2+.55,a:'steuer',oben:1,t,p:KP(),m:{o:.7,bx:.3},kd:[-.35+.1*sin(t),0]};o=greif(o,'V',wp(330,905,-.16),[-.1,-1,.6]);o=greif(o,'H',wp(150,905,-.16),[-.1,-1,.6]);mann(o);steuerrad(240,985,118,t*.25+.5*sin(t*2.2))},{ton:['#0b1136',.28],saum:[-5,-4,'#7fa6ee',.8]});
 // er
 welt('lampe');const a=.7705,dr=eo(seg(t,a-.06,a+.16)),li=ss(seg(t,a,a+.2)),la=[250+220*sin(w)*.6,120];kb(1960,640,525);
 let o={x:0,y:0,z:0,g:PI+.50-.2*dr,a:'smalls',t,p:KP({k:-.02*dr}),hut:HU({kr:.13}),m:{o:.82,zu:t>1.55&&t<1.72?sin(PI*(t-1.55)/.17):0,bx:lerp(-.25*dr,.55,ss(seg(t,SEK(3)-.06,SEK(3)+.1))-ss(seg(t,SEK(4)+.1,SEK(4)+.3))),z:.35,schatten:lerp(.9,.42,li),l:.1}};const gk=o.g;o.kd=[lerp(-.25,1.38,dr),lerp(0,.02,dr)];o=kreuz(o,{um:1});
 lage(()=>mann(o),{ton:['#101a5c',lerp(.44,.10,li)],nach:A=>{const g=A.createRadialGradient(330,480,40,420,560,620);g.addColorStop(0,`rgba(255,215,130,${.04+.22*li})`);g.addColorStop(.5,`rgba(255,180,90,${.08*li})`);g.addColorStop(1,'rgba(255,170,80,0)');A.fillStyle=g;A.fillRect(0,0,W,HO)},saum:[[9,7,'#ffd27a',.6+.38*li],[-7,3,'#8fb8ff',.75]]});
 laterne(200,70,1.15,w,1);X.restore();rahmen()});
// 2 Drei Offiziere gehen an Land, der Hut bleibt an Bord
SZ.push(t=>{const b=ST0[1],u=(t-b)/3.053,[sx,sy]=bebe(t,b,10);X.save();X.translate(sx,sy);lichtvon(-.6,-.7);himmel([N0,N2,'#4763b8'],820);sterne(34,420,5,t);mond(800,300,74);
 for(let i=0;i<9;i++){const x=-40+i*130,h=110+90*hash(i*3+1),y=640;form(ek([[x,y],[x,y-h],[x+60,y-h-46],[x+124,y-h],[x+124,y]]),ma('#1a2560','#10183f'),6,0);for(let k=0;k<4;k++)if(hash(i*7+k)>.45)recht(x+18+(k%2)*52,y-h+22+floor(k/2)*46,20,26,'#ffcf6b')}
 recht(0,636,W,300,grad(0,636,0,930,['#3a2f55','#241c3c']));for(let i=0;i<7;i++)ink([[0,650+i*i*7],[W,650+i*i*7]],3+i,'#150f2a',2);
 // Steg
 const q=ek([[470,1130],[940,1130],[700,690],[610,690]]);form(q,ma('#6b5068','#3f2e48'),9,0);X.save();X.clip(q);for(let i=0;i<13;i++){const v=pow(i/13,1.5);ink([[440,690+440*v],[960,690+440*v]],3+7*v,SW,2)}X.restore();for(const s of[-1,1]){ink([[655+s*46,690],[705+s*236,1130]],7,SW,2);for(const v of[.05,.3,.62,1])ink([[lerp(655+s*46,705+s*236,v),lerp(690,1130,v)],[lerp(655+s*46,705+s*236,v),lerp(690,1130,v)-60-120*v]],5+5*v,SW,2);ink([[655+s*46,630],[705+s*236,950]],8,'#c9a86a',2)}
 // Maenner
 welt('nacht');kam([0,1.55,-3.2],[0,.45,3.2],0,1500,640,800);const gg=(x,z,i)=>{const ph=(t*1/.6105+i*.37)*PI,sw=sin(ph)*.42,ho=i==1;return{x,y:.02*abs(cos(ph)),z,g:-PI/2+.06*i,a:'offz',t,p:PO({r:.03,k:.02,bV:[sw+.06,sw-.18*max(0,-cos(ph))],bH:[-sw+.06,-sw-.18*max(0,cos(ph))],aV:[-sw*.6,-sw*.6+.3],aH:ho?[.2,.5]:[sw*.6,sw*.6+.3]}),kd:[i==0?.5*sin(t*1.6):i==2?-.6:0,0]}};
 const zz=u*3.1;lage(()=>{for(const[x,z,i]of[[.50,.5,2],[-.30,.1,0],[.13,-.75,1]].sort((a,b)=>b[1]-a[1]))mann(gg(x*.9,z+zz*(1+.05*i),i))},{saum:[[-5,-4,'#ffd98a',.9],[5,-3,'#9fc0ff',.8]]});
 const lp=pr([.36,.34+.02*sin(t*9),-.75+zz*1.05]);laterne(lp[0],lp[1]-20,lp[3]/900,.14*sin(t*5),1);
 // Kiste mit Hut im Vordergrund
 const k=ma('#5b4358','#33253c');form(ek([[-40,1000],[520,960],[600,1060],[600,2000],[-40,2000]]),k,11,40);form(ek([[-40,1000],[520,960],[600,1050],[-40,1110]]),ma('#7a5b66','#4f3a4a'),9,0);for(let i=1;i<6;i++)ink([[-40,1110+i*150],[600,1050+i*152]],8,SW,2);
 recht(600,1130,480,800,grad(0,1130,0,1920,['#2a2150','#120c28']));for(let i=0;i<8;i++)ink([[600,1150+i*105],[1080,1150+i*105]],7,'#0c0819',2);form(ek([[590,1118],[1100,1118],[1100,1150],[590,1150]]),k,7,8);
 schein(290,960,360,'#ffd76b',.38+.10*puls(t));welt('lampe');fuell(kreis(310,1040,262,44),'rgba(10,8,30,.6)');hut([285,1092],258,ACHS(.35,.30,-.03),{kr:.0});
 X.restore();rahmen()});
// 3 Zwei Panels: er setzt den Hut auf, die Mannschaft wirft die Leinen los; darunter das Rad
SZ.push(t=>{const b=ST0[2],b12=B(12),b13=B(13),b11=B(11);recht(0,0,W,HO,N0);recht(0,0,W,HO,ton(.3,N2,18));
 panel([[40,40],[612,40],[572,1096],[40,1096]],t-b+.1,[-700,0],()=>{himmel([N1,N3],1100);for(let i=0;i<12;i++)ink([[-20,90+i*92],[640,80+i*92]],5,N1,2);lichtvon(-.7,-.6);const auf=eo(seg(t,b12-.42,b12)),dy=lerp(-.95,0,auf),p=t>b12?exp(-(t-b12)*9):0;schein(300,520,620,'#ffcf6b',.22+.35*p);if(p>.05)strahlen(300,420,16,t*.2,`rgba(255,215,110,${.5*p})`);
  welt('lampe');kb(1640,312,560);let o={x:0,y:0,z:0,g:PI/2,a:'smalls',t,p:KP({k:.02-.04*p}),hut:HU({kr:lerp(-.12,.17,auf),dy:dy+.05*p}),m:{o:.8,by:lerp(-.5,0,auf),z:.35,schatten:.55*auf,l:.15}};const hc=kopfort(o),hy=(.40-dy)*KM;
  o=greif(o,'H',[hc[0]+KM*1.0,hc[1]+hy-.006,-.075],[0,-1,.9]);o=greif(o,'V',[hc[0]-KM*1.0,hc[1]+hy-.006,-.075],[0,-1,.9]);o.w={V:{r:[1,0,0],s:[0,1,-.1]},H:{r:[1,0,0],s:[0,1,-.1]}};o.hv=.16;lage(()=>mann(o),{saum:[[7,6,'#ffe3a0',.8],[-6,2,'#7fa6ff',.6]]})},{w:15});
 panel([[660,40],[1040,40],[1040,1096],[620,1096]],t-b11,[600,0],()=>{himmel(['#101a52',N3,N4],1100);sterne(9,300,9,t);lichtvon(.6,-.7);recht(600,700,500,420,'#2a2146');for(let i=0;i<5;i++)ink([[600,730+i*80],[1060,720+i*80]],5,'#130d24',2);
  form(ek([[730,1000],[740,830],[820,830],[830,1000]]),ma('#39406a','#1c2144'),8,16);form(kreis(780,826,52,20),ma('#4c5588','#2a3160'),7,0);
  const th=seg(t,b12-.05,b12+.5),w=ei(clamp(th*1.3));welt('nacht');kb(820,850,330);let o={x:0,y:0,z:0,kd:[.35,0],g:PI-.45,a:'mann2',t,p:KP({r:.12+.1*sin(t*3)-.25*w,bV:[.25,.05],bH:[-.25,-.35]}),m:{o:.7,z:.3}};const hx=lerp(770,720,w),hy=lerp(690,470,w);o=greif(o,'V',wp(hx,hy,-.05),[-.2,-1,.4]);o=greif(o,'H',wp(hx+40,hy+26,-.12),[-.2,-1,.4]);
  lage(()=>mann(o),{saum:[[-6,5,'#a8c8ff',.85]]});const g=mann(mit({},o,{nur:1})).J,p1=pr(g.gV),p2=pr(g.gH),sl=12*sin(t*8);const seil=ma('#d9b877','#8f6c3a');const R=w<.02?[[p2[0]+6,p2[1]],[p1[0],p1[1]],[745,790],[738,860]]:[[p2[0]+6,p2[1]],[p1[0],p1[1]],[lerp(745,660,w),lerp(790,560,w)+sl],[lerp(738,600,w),lerp(880,640,w)]];ink(R,26,SW,2);ink(R,15,seil.f,2);ink([[p2[0]+6,p2[1]],[930,760],[960,1000],[1000,1100]],26,SW,2);ink([[p2[0]+6,p2[1]],[930,760],[960,1000],[1000,1100]],15,seil.f,2);welt('nacht');for(const k of['V','H']){const e=pr(g['g'+k]);}},{w:15});
 panel([[40,1136],[1040,1136],[1040,1880],[40,1880]],t-b+.25,[0,700],()=>{const v=max(0,t-b13),w=v*v*1.5+(v>1?0:0),[sx,sy]=bebe(t,b13,14);X.save();X.translate(sx,sy);himmel([N1,N2],1900);recht(0,1130,W,420,'#2b3a86');for(let i=0;i<9;i++)recht(0,1140+i*48,W,4,'#131b4a');lichtvon(-.6,-.7);form(ek([...[...Array(21)].map((_,i)=>[540-430*cos(i/20*PI),1760-430*sin(i/20*PI)]),[970,1900],[110,1900]]),ma('#151b45','#0a0e2a'),12,0);rad(540,1760,350,w*1.6);wasser(1740,1900,t,['#2c4aa0','#101a4c'],{n:16,v:20+120*min(1,v),hell:.3,h:'#bfe0ff'});if(v>0){gischt(860,1740,v,16,3,230);gischt(230,1740,v+.3,12,9,190)}X.restore()},{w:15})});
// 4 Halbschatten, sein Schatten waechst an der Wand, der Hut rutscht
SZ.push(t=>{const b=ST0[3],u=(t-b)/3.663,a=B(17),[sx,sy]=bebe(t,a,12);X.save();X.translate(540+sx,700+sy);X.scale(1+.07*u,1+.07*u);X.translate(-540,-700);lichtvon(.75,-.3);recht(-60,-60,1200,2040,'#6b3a34');recht(-60,-60,1200,2040,rgrad(760,1150,60,1300,['#d98a46','#8e4a38','#3a1c33','#1a0f28']));for(let i=-1;i<9;i++)ink([[i*150,-60],[i*150+10,2000]],8,'rgba(20,8,26,.8)',2);for(let i=0;i<16;i++)ink([[i*150%1100+20,90+i*117],[i*150%1100+90,100+i*117]],5,'rgba(20,8,26,.55)');
 const E0=ACHS(.45,.02);X.save();X.globalAlpha=.94;const gs=lerp(330,520,ss(u)),gx=lerp(330,250,u),gy=lerp(560,520,u);lage(()=>{const o={kr:.17,rl:t>a?-.16*(1-ss(seg(t,a+.45,a+.8))):0};fuell(ek([[gx-gs*1.7,2000],[gx-gs*1.55,gy+gs*1.5],[gx-gs*.5,gy+gs*.85],[gx+gs*.5,gy+gs*.85],[gx+gs*1.55,gy+gs*1.5],[gx+gs*1.7,2000]]),N0);fuell(kv([[gx-gs*.5,gy-gs*.4],[gx-gs*.46,gy+gs*.35],[gx,gy+gs*.76],[gx+gs*.46,gy+gs*.35],[gx+gs*.5,gy-gs*.4]]),N0);hut([gx,gy],gs,E0,o)},{ton:['#150b2a',1]});X.restore();
 const ru=eo(seg(t,a,a+.10))*(1-ss(seg(t,a+.45,a+.85))),fa=ss(seg(t,a+.10,a+.34)),ab=ss(seg(t,a+1.35,a+1.9)),F_=fa*(1-ab);welt('lampe');kb(1930,560,600);let o={x:0,y:0,z:0,g:PI/2-.30,a:'smalls',t,p:KP({k:.02+.05*ru,r:.01*sin(t*2)}),hut:HU({kr:.17+.06*ru,rl:.24*ru,dy:.10*ru,dx:.05*ru}),m:{o:.78+.22*ru,bx:-.5+.9*ru,by:-.1*ru,z:.35+.2*ru,h:.6*ru,schatten:.72,l:-.05,auf:.1*ru,schweiss:seg(t,a+.5,a+2)}};
 const hc=kopfort(o),zi=[hc[0]+KM*.98,hc[1]+KM*(.40-.10*ru-.30*ru)-.012,-.10];if(F_>.01){const z0=[hc[0]+.20,hc[1]-.34,-.10];o=greif(o,'H',mi(z0,zi,F_),[0,-1,.9]);o.w={H:{r:[1,0,0],s:[0,1,-.15]}};o.offen='';o.hv=.16}
 lage(()=>mann(o),{nach:A=>{const g=A.createLinearGradient(250,0,760,0);g.addColorStop(0,'rgba(16,8,42,.86)');g.addColorStop(.42,'rgba(16,8,42,.55)');g.addColorStop(.62,'rgba(16,8,42,.05)');g.addColorStop(1,'rgba(255,190,90,.12)');A.fillStyle=g;A.fillRect(0,0,W,HO)},saum:[[-10,4,'#ffcf7a',.95],[6,0,'#6f8fe0',.5]]});
 X.restore();rahmen()});
// 5 ERSTER EINSATZ: der Nebel reisst auf, drueben liegt der zweite Dampfer. Sein Griff um ihr Handgelenk
const tuchAm=(s=1,k='H')=>(J,zu,q)=>{const a=J['a'+k],p=pr(mi(a[1],a[2],.55));zu(pr(a[2])[2]+.035*q.h,()=>{buendel(p[0],p[1]-q.h*p[3]*.018,q.h*p[3]/1000*s,.12)})};
SZ.push(t=>{const b=ST0[4],v=t-b,u=v/3.053,b23=B(23),auf=eo(clamp(v/.55)),[sx,sy]=bebe(t,b,34);lichtvon(-.55,-.75);himmel(['#16246a','#3f62c4','#9cc6f4'],1000);wasser(940,1900,t,['#3f66c4','#101a4c'],{n:30,h:'#bfe0ff'});X.save();X.translate(sx,sy);sterne(14,240,11,t);strahlen(560,520,18,t*.06,`rgba(190,222,255,${.16+.4*exp(-v*5)})`);
 // zweiter Dampfer, dicht daneben
 X.save();X.translate(lerp(90,0,eo(clamp(v/.8)))+6*sin(t*1.6),5*sin(t*2));const w=ma('#8fa3d8','#54689f'),d=ma('#54669f','#2c3a72');form(ek([[520,160],[1200,140],[1200,205],[520,215]]),w,9,14);for(const x of[560,770,980])form(ek([[x-14,205],[x+14,205],[x+14,760],[x-14,760]]),w,7,10);recht(590,215,500,420,'rgba(22,32,90,.55)');
 welt('grau');kb(640,0,0);const L=[[640,470,'mann4',PI/2+.5,.96,1],[1010,430,'frau2',PI/2+.5,.95,1],[930,520,'junge',PI/2+.5,.72,1.2]];for(const[x,y,a,g,h,kf]of L){KB.cx=0;const p=wp(x,y);mann({x:x/640,y:0,z:.5,g,a,h,kf,t,...{}, x:0,y:-(y-0)/640*1+.885-h*.885,p:KP({r:.02*sin(t*2+x)}),m:{o:.95,h:.5,bx:-.5,l:.1},...{x:x/640}})}
 form(ek([[500,700],[1200,690],[1200,1500],[540,1500]]),d,10,30);for(let i=0;i<5;i++)ink([[520,800+i*110],[1200,792+i*110]],7,'#1a2456',2);reling(640,540,1100,{m:w,h:80,a:150});X.restore();
 // unser Deck
 const k=ma('#6a5566','#3c2c44');form(ek([[-60,1130],[500,1110],[560,2000],[-60,2000]]),k,11,0);for(let i=0;i<6;i++)ink([[-60,1230+i*110],[540,1210+i*112]],7,'#241a30',2);
 // die beiden
 welt('nacht');const zi=ss(seg(v,.02,.5)),zug=ss(seg(v,.55,1.5)),hx=lerp(lerp(560,520,zi),455,zug),hy=lerp(lerp(700,640,zi),690,zug),wx=lerp(820,690,zug),wy=lerp(330,405,zug)-60*sin(PI*zug);kb(1020,0,0);
 let f={x:wx/1020,y:-wy/1020,z:.06,g:PI-.55,a:'frau',h:.95,t,wehen:1.4,p:KP({r:.10-.06*zug}),s:{},kd:[.62,.05],m:{o:.95,h:.35,z:.15,bx:-.6,l:.25*zug},extra:tuchAm(1.25,'H')};f.y+=.885-.95*.885;
 f=greif(f,'H',pl(pl([f.x,0,0],[.02,.0,-.15]),[0,.60+f.y,0]),[-.5,-1,.35]);f=greif(f,'V',wp(hx+34,hy-4,-.06),[0,-1,.3]);f.offen='V';f.w={V:{r:[0,0,1],s:[0,-1,0]}};
 let o={x:265/1020,y:-400/1020,z:0,g:.55,a:'smalls',t,p:KP({r:.10+.05*zi-.10*zug}),hut:HU({kr:.15}),m:{o:.85,bx:.35,z:.25,schatten:.35,l:.3*zug},kd:[-.48,.03]};
 const jf=lokv(f).J.aV,hg=mi(jf[2],jf[1],.12);o=greif(o,'V',pl(hg,[0,0,-.012]),[0,-1,.35]);o=greif(o,'H',wp(150,760,.1),[-.5,-1,.6]);const gd=nr(pl(jf[2],jf[1],-1));o.w={V:{r:[gd[0]*cos(o.g),gd[1],0].map(x=>x||0),s:[.25,-.7,-.6]}};o.hv=.10;
 const ki=seg(t,b23-.42,b23),kx=lerp(1010,845,ss(ki)),ky=lerp(620,690,ss(ki))-110*sin(PI*ki);
 lage(()=>{const ch=()=>{if(ki>0)mann({x:kx/1020,y:-ky/1020+.885-.56*.90,z:-.1,g:PI-.7,a:'kind',h:.56,kf:1.35,t,wehen:2,p:KP({aV:[.3+1.2*sin(PI*ki),.6],aH:[.2+1.2*sin(PI*ki),.5]}),kd:[.55,0],m:{o:1,h:.5,l:.4,bx:-.5,by:-.3}})};mann(f);mann(o);ch()},{saum:[[6,6,'#e8f4ff',.9],[-5,3,'#ffd98a',.5]]});
 // Nebel fliegt auseinander
 if(v<1){for(const s of[-1,1])for(let i=0;i<4;i++){X.save();X.globalAlpha=1-ss(seg(v,.08,.5));X.translate(s*1250*eo(clamp((v+.05)/.5)),0);nebel(180+i*330,t,{r:250,n:5,dx:0,c:'#a9c6f2',h:'#f2f9ff',p:'#7fa3df',sd:i*3+s,v:10,a:.96});X.restore()}}
 X.restore();if(v<.12){X.globalAlpha=1-v/.12;recht(0,0,W,HO,'#eaf5ff');X.globalAlpha=1}rahmen()});
// 6 Unter Deck: die Luke geht zu, ein Lichtstreif wandert ueber die Gesichter
SZ.push(t=>{const b=ST0[5],v=t-b,u=v/3.053,zu_=eo(seg(v,.05,.55)),[sx,sy]=bebe(t,b+.5,16);X.save();X.translate(sx,sy);lichtvon(.2,-.9);recht(-60,-60,1200,2040,grad(0,0,0,1900,['#1c1638','#0c0a22']));for(let i=0;i<8;i++)form(ek([[i*160-40,-60],[i*160+108,-60],[i*160+108,2000],[i*160-40,2000]]),ma('#2a2150','#171132'),5,8);form(ek([[-60,120],[1140,120],[1140,190],[-60,190]]),ma('#3d2f5c','#1f1738'),8,12);recht(-60,-60,1200,180,'#120d28');for(let i=0;i<9;i++)recht(i*130-20,-40,8,160,'#050410');
 const lx=lerp(250,760,ss(seg(v,.3,3.0))),br=lerp(360,120,zu_);
 const Q=1330,grp=n=>{welt(n);kb(Q,0,0);const M1=(x,y,z,o)=>mann(mit({x:x/Q,y:-y/Q+.885*(1-(o.h||1)),z,t},o));
  M1(175,430,.5,{g:PI/2-.3,a:'mann3',h:.92,p:KP(),m:{o:.9,by:-.7,bx:.3}});M1(860,440,.5,{g:PI/2+.4,a:'frau2',h:.92,p:KP(),m:{o:.95,by:-.8,bx:-.2,h:.4}});M1(905,735,.25,{g:PI/2+.3,a:'junge',h:.68,kf:1.25,p:KP(),m:{o:1,by:-.6,bx:-.4,h:.6}});M1(105,720,.25,{g:PI/2-.5,a:'junge',h:.66,kf:1.3,p:KP(),m:{o:1,by:-.5,h:.6,bx:.3}});
  let f={x:430/Q,y:-560/Q,z:0,g:PI/2-.22,a:'frau',t,p:KP({k:.05}),kd:[.02+.05*sin(t),-.03],m:{o:.9,by:-.5,bx:.45,h:.35},extra:tuchAm(1.35,'V')},c={x:675/Q,y:-800/Q+.885*(1-.60),z:-.16,g:PI/2+.25,a:'kind',h:.60,kf:1.32,t,p:KP({k:.03}),kd:[-.1,-.05],m:{o:1,by:-.65,h:.6}};
  const P_=wp(600,1040,-.27);f=greif(f,'V',wp(330,1000,-.13),[-.4,-1,.6]);f.w={H:{r:[.5,0,.8],s:oertl(f.g,[0,-.25,1])}};f=greif(f,'H',pl(P_,[-.006,.014,0]),[-.2,-1,.5]);c=greif(c,'V',P_,[-.2,-1,.4]);c.offen='V';c.w={V:{r:[.3,.2,.9],s:[0,1,0]}};f.hv=.12;c.hv=.04;mann(f);mann(c);umfasst(f,'H',c,'V')};
 lage(()=>grp('dunkel'),{ton:['#0a0c2c',.26],saum:[0,-5,'#5f80d8',.9]});
 const sp=ek([[lx-br*.4,120],[lx+br*.4,120],[lx+br*1.5+40,1900],[lx-br*1.5+40,1900]]);X.save();X.clip(sp);fuell(sp,grad(0,120,0,1600,['rgba(255,226,150,.60)','rgba(255,200,110,.10)']));lage(()=>grp('lampe'),{ton:['#ffdf9a',.10],saum:[0,-6,'#fff1c0',.9]});X.restore();ink([[lx-br*.45,128],[lx+br*.45,128]],14,'#fff3c4',2);
 for(let i=0;i<14;i++){const y=(hash(i*3)*1000+t*26*(1+hash(i)))%1000+190,x=lx+(hash(i*7)-.5)*br*2;fuell(kreis(x,y,3+3*hash(i)),'rgba(255,236,180,.7)')}
 if(zu_<1){X.save();X.translate(540,60);X.scale(1,1-zu_*.9);form(ek([[-300,-300],[300,-300],[340,40],[-340,40]]),ma('#5a4260','#33233f'),10,20);X.restore()}
 X.restore();rahmen()});
// 7 Von oben: winziges Schiff in der Enge, auf jeden Schlag schiebt sich ein Rohr aus dem Nebel
SZ.push(t=>{const b=ST0[6],v=t-b,u=v/3.053,i0=floor(T0(t)+.001)-31,[sx,sy]=bebe(t,B(31+clamp(i0,0,4)),13);X.save();X.translate(sx,sy);lichtvon(-.3,-.9);himmel(['#0d1440','#1f2f7c','#8fc2f2','#dff3ff'],330);wasser(322,2000,t,['#4f78cc','#1c2f7e','#0c1440'],{n:60,v:26});schein(540,330,520,'#cfeaff',.55);X.globalAlpha=.5;fuell(ek([[500,324],[580,324],[720,1150],[330,1150]]),grad(0,324,0,1150,['#e6f6ff','#9cc6f400']));X.globalAlpha=1;
 // Festung links und Batterie rechts
 festung(-80,400,300,760,{c:'#2a2460',k:'#120f33',rh:30,zi:6});form(ek([[-80,755],[402,755],[330,860],[-80,960]]),ma('#1c1840','#0d0b24'),8,0);for(let j=0;j<2;j++)for(let i=0;i<3;i++){scharte(70+i*118,410+j*150,27);kanone(70+i*118,404+j*150,18,84+i*118,414+j*150,25,{vorn:1,m:EISR,saum:'#b98ab0'})}ink([[200,268],[200,110]],11,SW,2);wimpel(200,112,150,64,t);
 festung(800,1160,372,640,{c:'#2a2460',k:'#120f33',rh:26,zi:5});form(ek([[798,636],[1160,636],[1160,790],[860,720]]),ma('#1c1840','#0d0b24'),8,0);for(let i=0;i<3;i++){scharte(870+i*92,500,22);kanone(870+i*92,496,14,860+i*92,503,20,{vorn:1,m:EISR,saum:'#b98ab0'})}
 nebel(372,t,{r:70,a:.5,c:'#a9cdf2',h:'#f0faff',v:16,sd:2,p:'#7fa6df'});
 // Schiff, winzig
 const y=lerp(960,800,u),s=lerp(.20,.165,u);X.globalAlpha=.55;fuell(ek([[540,y-4],[548,y-4],[640,y+190],[440,y+190]]),grad(0,y,0,y+190,['#cfe6ff','#cfe6ff00']));X.globalAlpha=1;dampfer(560,y+4*sin(t*2.4),s,t,{fl:130,li:'#ffdf7a',lw:12,m:ma('#93a6de','#4a5da0')});schein(588,y-62,70,'#ffd76b',.8);
 // Riesenrohre im Vordergrund
 const R=[[-130,1500,250,330,1010,140,0],[1230,1560,260,800,1040,146,1],[-150,1010,170,262,800,92,2],[1240,1060,180,850,800,96,3],[360,2150,300,500,1480,168,4]];[2,3,0,1,4].forEach(j=>{const[x0,y0,r0,x1,y1,r1,k]=R[j],a=B(31+k),w=t-a+(k?0:.12);if(w<0)return;const e=w>.35?1:elastic(w*3.6+.02,1,.9,6),dx=(x0-x1)*(1-e)*.9,dy=(y0-y1)*(1-e)*.9;kanone(x0+dx,y0+dy,r0,x1+dx,y1+dy,r1,{m:EISR,saum:'#d9a3b8'});X.save();X.globalAlpha=clamp(1-w/.5);for(let q=0;q<7;q++){const c=q/7*TAU+j,d=r1*(.8+w*2.4);fuell(kreis(x1+dx+cos(c)*d,y1+dy+sin(c)*d*.7,r1*.42*(1-w*.8)),q%2?'#8fb0e6':'#c9dffb')}X.restore()});
 nebel(1660,t,{r:150,a:.85,c:'#1d2860',h:'#4c69b4',sd:5,v:20,fuss:300});X.restore();rahmen()});
// 8 Die Pfeife: zweimal lang, einmal kurz
const dampfstoss=(x,y,w,d,lang,t)=>{if(w<0||w>d+.7)return;const a=1-ss(seg(w,d,d+.65)),g=eo(clamp(w/.16)),q=new Path2D,L=(lang?1180:470)*g+160*w,hb=lang?120:96;X.save();X.globalAlpha=a;const P=[];for(const s of[-1,1])for(let i=0;i<(lang?11:6);i++){const u=i/(lang?10:5),px=x+s*u*L*.62,r=hb*(.42+.62*u)*(.9+.12*sin(t*23+i*2))*g,py=y-60*w-u*26+14*sin(t*17+i*1.7+s);P.push([px,py,r])}X.lineJoin='round';for(const[p,z,r]of P)fuell(kreis(p,z,r+9),SW);for(const[p,z,r]of P)fuell(kreis(p,z,r),'#fbfdff');for(const[p,z,r]of P)fuell(kreis(p+r*.12,z+r*.34,r*.62),ton(.42,'#a9c6ee',13));X.restore()};
SZ.push(t=>{const b=ST0[7],v=t-b;let an=0,k=-1;PFIFF.forEach(([a,e],i)=>{if(t>=a&&t<e){an=1;k=i}});const P0=k>=0?PFIFF[k][0]:0,sh=an?7*exp(-(t-P0)*2)+2.5:0,sx=sh*sin(t*97),sy=sh*cos(t*83);X.save();X.translate(sx,sy);lichtvon(-.6,-.7);himmel(['#0d1440','#22348a','#4f78cc'],1100);sterne(16,400,15,t);festung(-60,1140,820,1130,{c:'#3a2048',k:'#1a0f2c',rh:24,zi:12});for(let i=0;i<6;i++){scharte(90+i*180,930,21);kanone(90+i*180,926,14,92+i*180,934,20,{vorn:1,m:EISR,saum:'#d9a3b8'})}ink([[930,800],[930,620]],10,SW,2);wimpel(930,622,110,50,t);nebel(1090,t,{r:90,a:.9,c:'#2b3f92',h:'#7fa3e6',sd:4,v:22,fuss:500});recht(0,1180,W,800,'#0e1338');
 if(an)fokus(690,300,330,46,floor(t*12),'rgba(220,236,255,.55)',20);
 // Dach des Steuerhauses, Pfeife aus Messing
 const me=M=>ma('#e0a93e','#8f5c1c');form(ek([[655,560],[725,560],[718,400],[662,400]]),me(),8,14);form(ek([[636,404],[744,404],[744,372],[636,372]]),me(),8,8);form(ek([[648,352],[732,352],[732,196],[648,196]]),me(),9,18);form(kv([[648,200],[660,158],[690,146],[720,158],[732,200]]),me(),8,10);form(kreis(690,138,15),me(),6,4);recht(654,352,72,20,an?'#fff':'#2a1a10');const hb=an?.20:0;bei(690,470,1,.06+hb,()=>form(ek([[-16,-13],[150,-10],[150,10],[-16,13]]),me(),7,7));
 PFIFF.forEach(([a,e],i)=>dampfstoss(690,350,t-a,e-a,i<2,t));
 // er: nur Gesicht, Hut und die Hand an der Leine
 const lx=690+150*cos(.06+hb),ly=470+150*sin(.06+hb),zu=ss(seg(v,.1,.5)),hy=lerp(800,770,zu)+44*hb/.2;welt('nacht');kb(1560,395,770);
 let o={x:0,y:0,z:0,g:PI/2-.42,a:'smalls',t,p:KP({k:-.02}),hut:HU({kr:.15}),kd:[.0,-.10],m:{o:.8,bx:.5,by:-.55,z:.4,schatten:.4,l:.05}};const hx=lx-14;o=greif(o,'H',wp(hx,hy,-.10),[.1,-1,.9]);o.w={H:{r:[0,1,0],s:[.2,0,1]}};o.hv=.2;if(zu<.5)o.offen='H';const gp=pr(lokv(o).J.gH);
 ink([[lx,ly],[lerp(lx,gp[0],.5),lerp(ly,gp[1],.5)+2],[gp[0],gp[1]]],17,SW,2);ink([[lx,ly],[lerp(lx,gp[0],.5),lerp(ly,gp[1],.5)+2],[gp[0],gp[1]]],9,'#e8cf9a',2);ink([[gp[0],gp[1]],[gp[0]+4,gp[1]+70],[gp[0]-3+6*sin(t*6),gp[1]+150]],17,SW,2);ink([[gp[0],gp[1]],[gp[0]+4,gp[1]+70],[gp[0]-3+6*sin(t*6),gp[1]+150]],9,'#e8cf9a',2);
 lage(()=>mann(o),{saum:[[-7,5,'#a8c8ff',.7],[6,6,'#ffe3a0',.6+.3*an]]});X.restore();rahmen()});
