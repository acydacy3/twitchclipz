// Protokoll: die Nacht auf den Monitoren der Kuestenwache. Bernstein = Menschen und Licht, Tuerkis = Meer, Land, Technik, Rot = Gefahr.
// Nachleuchten ist echt: das Bild von vor 0,07 s und 0,16 s wird schwach mitgezeichnet, also bleibt alles eine reine Funktion der Zeit.
const W=1080,H=1920,cv=document.getElementById('c'),X=cv.getContext('2d');
const AM='#ffa032',AH='#ffd694',TL='#4fd8c8',TD='#1c7f7c',RT='#ff4433',BG='#03100f',WE='#f3fff9';
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
const S=mk(W,H),G1=mk(270,480),G2=mk(90,160),N=GR[6].length-1;
const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
const ln=(c,p,s,w=3,zu)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));zu&&c.closePath();c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke()};
const fl=(c,p,f)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()};
const kr=(c,x,y,r,f,s,w=4)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}};
const tx=(c,s,x,y,z,f,al='left')=>{c.font=z+'px F';c.textAlign=al;c.fillStyle=f;c.fillText(s,x,y)};
const uhr=m=>{const h=Math.floor(m/60),n=Math.floor(m%60);return String(h).padStart(2,'0')+':'+String(n).padStart(2,'0')};
const redet=t=>UT.some(u=>t>=u[0]&&t<u[2]-.06);

// ---------- Schiff von der linken Seite: Bug links, 1000 breit, y=0 Wasserlinie ----------
const RUMPF=[[0,-84],[26,-30],[52,20],[40,62],[62,100],[104,128],[928,128],[962,104],[978,40],[992,-20],[1000,-84]];
const RI0=548,RI1=806,RISS=[...Array(15).keys()].map(i=>[lerp(RI0,RI1,(i+.55*(hash(i+70)-.5)*(i%14?1:0))/14),64-Math.sin(i/14*Math.PI)*8-10*hash(i+4)]);
const SCH=[...Array(11).keys()].map(i=>96+i*86.4);// Schotten
const RO=25,RH=9.6;// Decks mit Menschen
const reihe=r=>{const y=-104-r*RH;return{y,a:r<4?118:r<9?150+(r-4)*2:r<20?186+(r-9)*3.2:252+(r-20)*26,b:r<4?984:r<10?962:r<16?934:r<21?898:838-(r-21)*8}};
// genau 4229 Menschen, gleichmaessig auf alle Decks verteilt
const LEUTE=(()=>{const R=[...Array(RO).keys()].map(reihe),g=R.reduce((s,r)=>s+r.b-r.a,0),o=[];let rest=0;R.forEach((r,k)=>{const e=(r.b-r.a)/g*4229+rest,n=k==RO-1?4229-o.length:Math.round(e);rest=e-n;for(let i=0;i<n;i++)o.push([r.a+(i+.5+.5*(hash(i*3.3+k*91)-.5))*(r.b-r.a)/n,r.y,k,hash(i*1.9+k*57)])});return o})();
if(LEUTE.length!=4229)throw Error('Menschen: '+LEUTE.length);
const mensch=(c,x,y,h)=>{c.moveTo(x+h*.13,y-h*.86);c.arc(x,y-h*.86,h*.13,0,TAU);c.rect(x-h*.17,y-h*.68,h*.34,h*.38);c.rect(x-h*.13,y-h*.32,h*.11,h*.32);c.rect(x+h*.02,y-h*.32,h*.11,h*.32)};
// an(k,x) -> Helligkeit 0..1 je Deck
function schiff(c,t,z,o={}){const {an=()=>1,flut=0,sicht=[-1e4,1e4,-1e4,1e4],riss=1}=o;const px=1/z;
 fl(c,RUMPF,'#051a1a');
 // Aufbauten
 const ka=[];for(let r=0;r<RO;r++){const q=reihe(r);ka.push([q.a-7,q.y+1],[q.a-7,q.y-RH+1])}for(let r=RO-1;r>=0;r--){const q=reihe(r);ka.push([q.b+7,q.y-RH+1],[q.b+7,q.y+1])}fl(c,ka,'#061514');
 for(let r=0;r<RO;r++){const q=reihe(r);c.fillStyle=rgba(TL,z>2?.5:.16);c.fillRect(q.a-6,q.y,q.b-q.a+12,Math.max(px*1.5,.5))}
 const gr={};for(const p of LEUTE){if(p[0]<sicht[0]||p[0]>sicht[1]||p[1]<sicht[2]||p[1]>sicht[3]+10)continue;const h=clamp(an(p[2],p[0],p[3])),k=Math.round(h*4)*3+Math.floor(p[3]*3);(gr[k]=gr[k]||[]).push(p)}
 for(const k in gr){const h=Math.floor(k/3)/4,v=k%3;c.beginPath();c.fillStyle=h<.05?rgba(TL,.20+.06*v):v==2?rgba(AH,.3+.7*h):rgba(v?'#ffa032':'#f08a2a',.25+.75*h);
  if(z>2.2)for(const p of gr[k])mensch(c,p[0],p[1]-.3+.22*Math.sin(t*2.2+p[3]*40)*(p[3]>.6),7.2+1.4*p[3]);else for(const p of gr[k])c.rect(p[0]-1.5,p[1]-6.6,3,5.4);c.fill()}
 ln(c,ka,rgba(TL,.75),2.5*Math.max(px,.5),1);
 // Schornstein ohne Zeichen, Mast
 const sg=an(RO-1,770,.5);fl(c,[[716,-342],[738,-440],[806,-440],[812,-342]],rgba(AM,.16+.34*sg));ln(c,[[716,-342],[738,-440],[806,-440],[812,-342]],AM,4*Math.max(px,.6));ln(c,[[732,-414],[808,-414]],rgba(AM,.7),3);ln(c,[[330,-344],[330,-392]],TL,3);ln(c,[[312,-374],[348,-374]],TL,3);
 // Boote
 for(let i=0;i<13;i++){const x=214+i*54;c.beginPath();c.roundRect(x,-101,40,13,6);c.fillStyle='#061514';c.fill();c.strokeStyle=rgba(AM,.35+.55*an(0,x,.5));c.lineWidth=2.4;c.stroke()}
 // Rumpf innen: Abteilungen und Wasser
 c.save();c.beginPath();RUMPF.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();
 for(let i=0;i<10;i++){const a=SCH[i],b=SCH[i+1],m=(a+b)/2,dr=m>RI0-10&&m<RI1+10,s=dr?flut*1.35-.05*Math.abs(m-677)/86:clamp((flut-.55)*1.7-.22*(Math.min(Math.abs(m-RI0),Math.abs(m-RI1))/86-.5));const h=clamp(s)*146;if(h>1){const y=128-h,p=[[a,130]];for(let k=0;k<=8;k++)p.push([lerp(a,b,k/8),y+2.6*Math.sin(t*5+k*1.3+i*2)+1.6*Math.sin(t*8.3-k*2)]);p.push([b,130]);const gw=c.createLinearGradient(0,y,0,128);gw.addColorStop(0,rgba(TL,.72));gw.addColorStop(Math.min(1,26/Math.max(27,h)),rgba(TL,.44));gw.addColorStop(1,'rgba(18,96,104,.55)');fl(c,p,gw);ln(c,p.slice(1,-1),'#c9fff6',3);for(let k=0;k<4;k++){const u=(t*.6+hash(k+i*9))%1;kr(c,lerp(a+8,b-8,hash(k*7+i)),lerp(126,y+8,u),1.8,rgba('#d6fff8',.55*(1-u)))}}
  // Strahl durch das Leck
  if(dr&&riss){for(let k=0;k<16;k++){const u=(t*1.5+hash(k+i*17))%1,x0=lerp(a+6,b-6,hash(k*3+i)),y0=62,y=y0+u*u*70+u*8,x=x0+(hash(k+5)-.5)*50*u;if(y<130-h*.6+8){ln(c,[[x,y],[x+(hash(k+5)-.5)*8,y+9]],'#d6fff8',2.6)}}}}
 for(const x of SCH)ln(c,[[x,-18],[x,128]],rgba(TL,.75),3);ln(c,[[60,-18],[985,-18]],rgba(TL,.75),3);ln(c,[[50,55],[980,55]],rgba(TL,.22),2);c.restore();
 ln(c,RUMPF,TL,4.5*Math.max(px,.6),1);
 if(riss){const p=.75+.25*Math.sin(t*9);const o_=[...RISS,...RISS.slice().reverse().map(([x,y],i)=>[x+5*(hash(i+3)-.5),64+Math.sin(i/14*Math.PI)*(9+13*hash(i+31))])];fl(c,o_,'#1a0504');fl(c,o_,rgba(RT,.25+.35*p));ln(c,o_,RT,6.5,1);
  // Sog von aussen
  for(let k=0;k<26;k++){const u=(t*1.1+hash(k*7))%1,x=lerp(RI0-20,RI1+20,hash(k+60)),y=lerp(200,78,ss(u));c.globalAlpha=Math.sin(u*Math.PI)*.9;ln(c,[[x,y],[x,y+16]],TL,3);c.globalAlpha=1}}}
// Meer: Wasserlinie und ruhige Striche darunter
function meer(c,t,y,a=1,unten=H+100){c.fillStyle=rgba(TD,.13*a);c.fillRect(-2000,y,5000,unten-y);const p=[];for(let x=-40;x<=1130;x+=22)p.push([x,y+5*Math.sin(x*.013+t*1.7)+3*Math.sin(x*.031-t*2.3)]);ln(c,p,rgba(TL,.95*a),5);for(let i=0;i<34;i++){const yy=y+34+Math.pow(hash(i+2),.8)*560,x=(hash(i)*1300+t*(12+20*hash(i+4)))%1300-110,l=30+70*hash(i+8);ln(c,[[x,yy],[x+l,yy]],rgba(TL,.20*a),3)}}
const kam=(c,cx,cy,z,sx=540,sy=900)=>{c.translate(sx,sy);c.scale(z,z);c.translate(-cx,-cy)};
const sichtf=(cx,cy,z,sx=540,sy=900)=>[cx-sx/z-9,cx+(W-sx)/z+9,cy-sy/z-9,cy+(H-sy)/z+9];

// ---------- 0: Schnittzeichnung, Wasser laeuft ein ----------
function s0(c,t){const g=GR[0][1],u=ss(seg(t,g-.25,L[1]-.1)),z=lerp(1.0,1.95,u),cx=lerp(504,640,u),cy=lerp(-90,18,u),sy=lerp(880,900,u);const y0=sy-cy*z;
 meer(c,t,y0);c.save();kam(c,cx,cy,z,540,sy);schiff(c,t,z,{flut:lerp(.30,.86,seg(t,0,L[1])),sicht:sichtf(cx,cy,z,540,sy)});c.restore();
 // eine Beschriftung, mehr nicht
 const X_=x=>540+(x-cx)*z,Y_=y=>sy+(y-cy)*z,a=1-seg(t,L[1]-.35,L[1]-.1),bl=.7+.3*Math.sign(Math.sin(t*11));c.globalAlpha=a*bl;const lx=lerp(X_(677),540,u),ly=lerp(Y_(128)+112,Y_(128)+118,u);ln(c,[[X_(677),Y_(84)],[X_(677),ly-66]],RT,5);tx(c,'LECK',lx,ly,92,RT,'center');c.globalAlpha=1}

// ---------- 1: jeder Punkt ein Mensch ----------
function s1(c,t){const u=seg(t,L[1],GR[1][2]+.1),e=eio(u),z=Math.exp(lerp(Math.log(8.2),Math.log(1),e)),cx=lerp(452,504,Math.min(1,(8.2/z-1)/7.2)),cy=lerp(-196,-150,Math.min(1,(8.2/z-1)/7.2)),sy=lerp(930,1010,e);
 const y0=sy-cy*z;if(y0<H)meer(c,t,y0);c.save();kam(c,cx,cy,z,540,sy);schiff(c,t,z,{flut:.86,sicht:sichtf(cx,cy,z,540,sy),riss:1});c.restore();
 const n=Math.round(4229*eo(seg(t,L[1]+.05,GR[1][1]+.75))),d=seg(t,GR[1][1]+.75,GR[1][1]+.95),s=String(n),q=s.length>3?s.slice(0,-3)+'.'+s.slice(-3):s;
 const g=c.createLinearGradient(0,150,0,700);g.addColorStop(0,BG);g.addColorStop(.72,rgba(BG,.93));g.addColorStop(1,rgba(BG,0));c.fillStyle=g;c.fillRect(0,150,W,560);
 tx(c,q,540,510,250+26*Math.sin(d*Math.PI),AH,'center');tx(c,'MENSCHEN AN BORD',540,590,60,AM,'center')}

// ---------- 2: Durchsage, Decks fallen aus, unten steigt das Wasser ----------
const horn=(c,x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,s);fl(c,[[-44,-22],[-14,-22],[30,-58],[30,58],[-14,22],[-44,22]],rgba(f,.22));ln(c,[[-44,-22],[-14,-22],[30,-58],[30,58],[-14,22],[-44,22]],f,7,1);ln(c,[[-14,-22],[-14,22]],f,5);c.restore()};
function s2(c,t){const st=GR[2][2],en=GR[2][3],k=ss(seg(t,en-.1,en+1.3)),z=lerp(1,1.72,k),cx=lerp(504,650,k),cy=lerp(-150,20,k),sy=lerp(1010,1060,k);const y0=sy-cy*z;
 const an=(r,x,h)=>{const ab=st+.08+Math.floor((RO-1-r)/3)*.115;if(t<ab)return 1;if(t<ab+.10)return hash(Math.floor(t*30)+r)>.5?.8:.1;return h>.985?.55:0};
 meer(c,t,y0);c.save();kam(c,cx,cy,z,540,sy);schiff(c,t,z,{an,flut:lerp(.86,1.05,seg(t,L[2],L[3])),sicht:sichtf(cx,cy,z,540,sy)});
 // Notlicht
 if(t>st+1.1){const a=(Math.sin(t*7)>.0?1:.25)*(hash(Math.floor(t*15))>.2?1:.3);for(const x of[250,450,650,850])kr(c,x,-232,5,rgba(RT,a))}c.restore();
 // Tonspur
 const g=c.createLinearGradient(0,200,0,720);g.addColorStop(0,BG);g.addColorStop(.8,rgba(BG,.94));g.addColorStop(1,rgba(BG,0));c.fillStyle=g;c.fillRect(0,200,W,520);
 const w=redet(t)?1:.12;horn(c,150,470,1.55,AM);for(let i=0;i<3;i++){const u=(t*1.3+i/3)%1;c.beginPath();c.arc(170,470,56+u*90,-.62,.62);c.strokeStyle=rgba(AM,(1-u)*w);c.lineWidth=7;c.stroke()}
 const b=[];for(let i=0;i<44;i++){const x=332+i*15.6,tt=t-(43-i)*.035,sp=tt>L[2]&&redet(tt)?1:.05,h=sp*(18+92*Math.abs(vn(tt*13))*(.5+.5*Math.abs(Math.sin(tt*31))))+4;b.push([x,h,i])}c.lineCap='round';for(const[x,h,i]of b){c.strokeStyle=rgba(i>41?AH:AM,.35+.65*i/43);c.lineWidth=8;c.beginPath();c.moveTo(x,470-h);c.lineTo(x,470+h);c.stroke()}
 tx(c,'DURCHSAGE AN BORD',540,310,56,AM,'center')}

// ---------- 3: die Mutter am Telefon, von schraeg hinten ----------
const kurve=(c,d,f,s,w=6)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(p)}};
const DU='#1c1206',finger=(c,p,w)=>{for(const[b,f]of[[w+11,AM],[w,'#3a240c']]){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=f;c.lineWidth=b;c.lineJoin=c.lineCap='round';c.stroke()}};
function s3(c,t){const u=seg(t,L[3],L[4]),z=lerp(1.0,1.09,ss(u)),nk=.012*Math.sin(t*1.7);
 // warmes Licht der Lampe
 const g=c.createRadialGradient(250,760,20,250,760,760);g.addColorStop(0,'rgba(255,181,71,.34)');g.addColorStop(1,'rgba(255,181,71,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.translate(540,900);c.scale(z,z);c.translate(-540,-900);
 // Fenster und Lampe
 ln(c,[[70,360],[70,880],[330,880],[330,360]],rgba(AM,.35),5,1);ln(c,[[200,360],[200,880]],rgba(AM,.35),5);ln(c,[[70,620],[330,620]],rgba(AM,.35),5);
 kurve(c,'M96 1010 L150 890 L262 890 L316 1010 Z','rgba(255,205,120,.55)',AM,6);ln(c,[[206,1010],[206,1210]],AM,6);
 // Schultern, Strickjacke
 kurve(c,'M150 1960 C150 1480 190 1250 330 1165 C420 1118 470 1108 486 1030 L650 1030 C664 1108 720 1118 800 1165 C930 1240 960 1500 970 1960 Z',DU,AM,8);
 for(let i=0;i<5;i++)ln(c,[[300+i*120,1240+Math.abs(i-2)*22],[270+i*128,1700]],rgba(AM,.16),5);
 c.save();c.translate(570,1040);c.rotate(nk);c.translate(-570,-1040);
 // Hals, Wange im verlorenen Profil, Haar mit Knoten
 kurve(c,'M494 900 L492 1070 C540 1100 610 1100 652 1066 L660 930 Z','#2b1a09',rgba(AM,.8),6);
 kurve(c,'M640 640 C720 640 752 690 754 742 C758 770 776 790 772 806 C764 822 758 822 760 846 C764 900 740 934 690 936 C650 940 620 930 600 900 Z','#3a240c',AM,7);
 kurve(c,'M698 720 C716 800 690 852 640 900 C600 948 520 966 464 934 C380 890 356 780 372 690 C390 570 470 500 566 500 C660 500 712 560 722 640 C726 680 716 700 698 720 Z',DU,AM,8);
 for(let i=0;i<6;i++)kurve(c,`M${690-i*46} ${575-i*9+Math.abs(i-2)*4} C${620-i*36} ${690+i*6} ${560-i*24} ${800+i*6} ${520-i*8} ${862+i*4}`,null,rgba(AM,.38),4.5);
 kurve(c,'M452 846 C396 846 372 890 384 934 C396 984 470 1000 516 972 C560 940 548 868 500 850 C484 844 468 844 452 846 Z',DU,AM,8);kurve(c,'M410 900 C440 870 500 880 516 926 M404 940 C440 976 490 966 510 940',null,rgba(AM,.5),5);
 // Ohr, halb vom Telefon verdeckt
 c.restore();
 // Telefon und Hand: Ruecken des Telefons zum Betrachter, Daumen an der hinteren Kante, vier Finger quer darueber und um die vordere Kante
 c.save();c.translate(716,800);c.rotate(-.30+nk*.6);
 // Unterarm mit Aermel, vor der Schulter
 kurve(c,'M-52 196 C-66 330 -40 560 40 760 L300 760 C250 560 150 380 92 180 Z',DU,AM,8);kurve(c,'M-62 262 C-10 292 70 288 124 256',null,AM,7);
 // Handballen hinter dem Telefon
 kurve(c,'M-60 214 C-86 150 -92 90 -70 40 L60 30 C96 70 112 130 96 200 C50 232 -10 236 -60 214 Z','#3a240c',AM,8);
 c.beginPath();c.roundRect(-58,-168,116,300,20);c.fillStyle='#0b2424';c.fill();c.strokeStyle=TL;c.lineWidth=8;c.stroke();kr(c,-22,-132,11,null,TL,5);ln(c,[[6,-132],[30,-132]],TL,5);
 // Handruecken deckt die untere Haelfte
 kurve(c,'M-70 206 C-96 150 -98 84 -74 40 C-66 24 -40 40 -34 74 C-20 100 30 60 60 72 C92 92 108 140 96 200 C50 232 -10 236 -70 206 Z','#3a240c');
 kurve(c,'M-70 206 C-96 150 -98 84 -76 34 M96 200 C106 160 104 120 88 92',null,AM,8);
 [[118,[ -30,150],[26,128],[70,112],[66,88]],[84,[-40,112],[18,84],[74,66],[68,42]],[44,[-44,72],[14,40],[76,20],[69,-4]],[4,[-40,34],[10,0],[72,-28],[65,-50]]].forEach(([,...p])=>finger(c,p,33));
 // Daumen an der Kante
 finger(c,[[-66,120],[-80,56],[-72,-14],[-60,-46]],35);
 kurve(c,'M-52 160 C-20 176 20 172 52 150',null,rgba(AM,.45),5);c.restore();c.restore();
 // Leitung: erst Freizeichen, dann verbunden
 const v=GR[3][2],q=seg(t,v-.15,v+.12),xs=790,ys=560,ye=300;
 for(let i=0;i<3;i++){const w=(t*1.1+i/3)%1;c.beginPath();c.arc(780,600,40+w*130,-1.35,.15);c.strokeStyle=rgba(TL,(1-w)*.9);c.lineWidth=7;c.stroke()}
 const l=seg(t,GR[3][1],v),pp=[];const wg=s=>{const x=s<.4?lerp(830,900,s/.4):lerp(900,640,(s-.4)/.6),y=s<.4?lerp(520,330,s/.4):330;return[x,y+(s>.4?18*Math.sin(s*46-t*26)*q*Math.sin((s-.4)/.6*Math.PI):0)]};for(let s=0;s<=l;s+=.0125)pp.push(wg(s));if(pp.length>1)ln(c,pp,TL,8);
 if(l>0&&l<1)kr(c,...wg(l),13,WE);
 const an=q>0;c.globalAlpha=l>0?1:.0;c.beginPath();c.roundRect(300,276,330,112,16);c.fillStyle=an?rgba(TL,.9*q):'#06201f';c.fill();c.strokeStyle=TL;c.lineWidth=6;c.stroke();tx(c,'POLIZEI',465,361,84,an?'#03201e':TL,'center');c.globalAlpha=1}

// ---------- 4: Karte. Toskana nach Laenge und Breite, von Hand vereinfacht ----------
const KM=(lo,la)=>[(lo-9.62)*.7315*640+20,(44.06-la)*640+130];
const KUE=[[9.0,44.4],[9.85,44.06],[10.12,43.97],[10.24,43.86],[10.27,43.68],[10.30,43.54],[10.42,43.40],[10.51,43.26],[10.53,43.10],[10.49,42.99],[10.53,42.92],[10.66,42.95],[10.77,42.91],[10.73,42.80],[10.87,42.76],[11.00,42.67],[11.09,42.62],[11.12,42.55],[11.19,42.50],[11.17,42.45],[11.09,42.43],[11.10,42.38],[11.19,42.37],[11.24,42.42],[11.36,42.40],[11.60,42.28],[11.74,42.15],[11.80,42.06],[12.05,41.92],[12.4,41.6],[13.6,41.4],[13.6,44.6],[9,44.8]].map(q=>KM(...q));
const INS=[[10.90,42.355,.034,.056,.25],[10.27,42.78,.15,.055,0],[10.08,42.585,.035,.03,0],[10.31,42.335,.03,.025,0],[11.10,42.25,.022,.02,0],[9.82,43.045,.035,.05,0],[9.90,43.43,.014,.014,0]];
const insel=(c,[lo,la,a,b,r],i,f,s)=>{const m=KM(lo,la),p=[];for(let k=0;k<22;k++){const w=k/22*TAU,q=1+.24*vn(k*.9+i*13)*(1-k/22*.2);p.push([m[0]+Math.cos(w+r)*a*468*q,m[1]+Math.sin(w+r)*b*640*q])}fl(c,p,f);ln(c,p,s,2.6,1)};
const SP=KM(10.945,42.362),MU=KM(11.10,43.80),SPUR=[KM(11.74,42.06),KM(11.55,42.12),KM(11.30,42.20),KM(11.10,42.305),KM(10.985,42.335),SP];
const bogen=u=>{const m=[SP[0]+250,(SP[1]+MU[1])/2],v=1-u;return[v*v*SP[0]+2*v*u*m[0]+u*u*MU[0],v*v*SP[1]+2*v*u*m[1]+u*u*MU[1]]};
function s4(c,t){const a0=GR[4][1],a1=GR[4][3],f=ss(seg(t,a0+.25,a1+.05)),z=Math.exp(lerp(Math.log(4.6),0,f)),fx=lerp(SP[0],540,(4.6/z-1)/3.6*1),fy=lerp(SP[1],780,(4.6/z-1)/3.6),px=1/z;const T=q=>[540+(q[0]-fx)*z,780+(q[1]-fy)*z];
 c.save();kam(c,fx,fy,z,540,780);
 // Raster
 for(let i=-8;i<18;i++){ln(c,[[i*120,-900],[i*120,2400]],rgba(TD,.24),1.6*px);ln(c,[[-900,i*120],[2400,i*120]],rgba(TD,.24),1.6*px)}
 fl(c,KUE,'#0a3331');ln(c,KUE,TL,3.4*Math.max(px,.5),1);INS.forEach((q,i)=>insel(c,q,i,'#0a3331',TL));
 // Radarstrahl mit Nachleuchten, Mitte Kuestenwache Livorno
 const m=KM(10.31,43.55),w=t*1.9;for(let i=0;i<26;i++){c.beginPath();c.moveTo(...m);c.arc(m[0],m[1],1500,w-i*.035-.036,w-i*.035);c.closePath();c.fillStyle=rgba(TL,.17*Math.pow(1-i/26,1.6));c.fill()}ln(c,[m,[m[0]+Math.cos(w)*1500,m[1]+Math.sin(w)*1500]],rgba(TL,.8),4*px);
 // Kursspur zum Felsen
 c.setLineDash([10*px,12*px]);ln(c,SPUR,AM,5*px);c.setLineDash([]);c.restore();
 const s=T(SP),pu=(t*1.5)%1;kr(c,...s,26+pu*70,null,rgba(RT,1-pu),6);
 // kleines Schiff von oben
 c.save();c.translate(...s);c.rotate(-.9);const q=lerp(1.0,1.9,(z-1)/3.6);c.scale(q,q);fl(c,[[34,0],[18,-10],[-28,-10],[-28,10],[18,10]],RT);c.restore();
 const la=1-seg(t,a0+.35,a0+.6);if(la>0){c.globalAlpha=la;tx(c,'GIGLIO',T(KM(10.90,42.355))[0]-20,T(KM(10.90,42.355))[1]+20,54,TL,'center');c.globalAlpha=1}
 tx(c,'SCHIFF',s[0]+lerp(64,-60,f),s[1]+lerp(4,20,f),66,RT,f>.5?'right':'left');
 // nicht an Bord: leerer Platz am Schiff
 const n=seg(t,a0,a0+.12);
 // Leitung vom Schiff zur Mutter
 const l=seg(t,a0+.3,a1);if(l>0){const p=[];for(let u=0;u<=l+.001;u+=.02)p.push(T(bogen(u)));ln(c,p,AM,8);if(l<1)kr(c,...T(bogen(l)),15,AH);else for(let i=0;i<3;i++)kr(c,...T(bogen(1-((t*.8+i/3)%1))),11,AH)}
 if(t>a1){const e=back(clamp((t-a1)/.2)),k=T(MU);kr(c,...k,(34+8*Math.sin(t*6))*e,rgba(AM,.3),AM,6);c.beginPath();mensch(c,k[0],k[1]+34*e,74*e);c.fillStyle=AH;c.fill();tx(c,'MUTTER',k[0]+66,k[1]+22,74*e,AH)}
 else if(t>GR[4][0]&&n>0&&t<a0+.75){// durchgestrichene Figur neben dem Schiff
  const x=s[0]+140,y=s[1]-170;c.globalAlpha=1-seg(t,a0+.5,a0+.75);c.beginPath();mensch(c,x,y+90,190);c.fillStyle=rgba(AM,.85);c.fill();ln(c,[[x-80,y+100],[lerp(x-80,x+80,n),lerp(y+100,y-105,n)]],RT,16);c.globalAlpha=1}
 else if(t<=a0){const x=s[0]+140,y=s[1]-170;c.beginPath();mensch(c,x,y+90,190);c.fillStyle=rgba(AM,.85*seg(t,L[4],L[4]+.12));c.fill()}}

// ---------- 5/6: Blick von achtern. Links = Backbord mit Riss, rechts = Steuerbord ----------
const QR=[[-205,-118],[-208,40],[-196,84],[-150,108],[150,108],[196,84],[208,40],[205,-118]];
const breite=r=>r<9?186:r<12?168-(r-9)*8:120;
const kipp=t=>{const a=GR[5][0]+.1,u=clamp((t-a)/1.9);return 21*(u<1?eio(u)*(1):1)+(t>a+1.9?1.1*Math.exp(-(t-a-1.9)*1.6)*Math.sin((t-a-1.9)*4.2):0)+1.2*Math.sin(t*.9)*.5};
function heck(c,t,wi,fuel){const w=wi*Math.PI/180;c.save();c.rotate(w);
 const D=14,dh=29;const p=[];for(let r=0;r<D;r++){p.push([-breite(r),-118-r*dh],[-breite(r),-118-(r+1)*dh])}for(let r=D-1;r>=0;r--)p.push([breite(r),-118-(r+1)*dh],[breite(r),-118-r*dh]);
 fl(c,p,'#061514');fl(c,QR,'#051a1a');
 for(let r=0;r<D;r++){const b=breite(r),y=-118-r*dh;ln(c,[[-b,y],[b,y]],rgba(TL,.42),2.4);const n=Math.floor(b*2/21);for(const h of[0,1]){c.beginPath();for(let i=0;i<n;i++){const q=hash(i*3.7+r*31);if((q>.62?1:0)!=h||q<.08)continue;mensch(c,-b+(i+.5)*2*b/n,y-1+.5*Math.sin(t*2.5+q*30),21+3*q)}c.fillStyle=h?AH:rgba(AM,.72);c.fill()}}
 ln(c,p,rgba(TL,.9),4,1);
 fl(c,[[-52,-524],[-44,-606],[44,-606],[52,-524]],rgba(AM,.4));ln(c,[[-52,-524],[-44,-606],[44,-606],[52,-524]],AM,5,1);
 // Wasser im Rumpf bleibt waagerecht und sammelt sich rechts
 c.save();c.beginPath();QR.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();c.rotate(-w);const y=lerp(70,-34,fuel),o=[[-500,400]];for(let x=-500;x<=500;x+=25)o.push([x,y+5*Math.sin(x*.03+t*4)]);o.push([500,400]);fl(c,o,rgba(TL,.55));ln(c,o.slice(1,-1),'#c9fff6',4);c.restore();
 ln(c,[[-205,-34],[205,-34]],rgba(TL,.5),3);ln(c,QR,TL,6,1);
 const pu=.75+.25*Math.sin(t*9);ln(c,[[-207,14],[-216,26],[-200,38],[-214,50],[-198,64]],rgba(RT,pu),13);
 c.restore();
 // Strahl vom Riss nach innen
 const R=(x,y)=>[x*Math.cos(w)-y*Math.sin(w),x*Math.sin(w)+y*Math.cos(w)],g=R(-198,40);if(g[1]>-14)for(let k=0;k<18;k++){const u=(t*1.6+hash(k))%1,x=g[0]+u*110,y=g[1]+u*u*50+(hash(k+3)-.5)*22;ln(c,[[x,y],[x+15,y+5*u]],rgba('#d6fff8',1-u*.6),3.4)}}
const GIP=[[-700,0],[-560,-40],[-480,-120],[-400,-150],[-330,-236],[-250,-262],[-180,-330],[-90,-372],[-10,-346],[60,-392],[150,-350],[230,-300],[300,-306],[390,-216],[470,-170],[540,-90],[640,-60],[700,0]];
const insel5=(c,t,a=1)=>{fl(c,GIP,rgba('#0a3331',.9*a));ln(c,GIP,rgba(TL,.8*a),4);for(let j=1;j<4;j++)ln(c,GIP.map(([x,y])=>[x*(1-j*.1)+j*6,y*(1-j*.24)]),rgba(TL,.17*a),3);for(let i=0;i<26;i++){const x=270+hash(i)*250,y=-8-hash(i+9)*62*(1-Math.abs(x-380)/300);kr(c,x,y,3.4+2*hash(i+4),rgba(AM,(.65+.35*Math.sin(t*3+i))*a))}};
function s5(c,t){const w=kipp(t),z=lerp(1.0,1.08,ss(seg(t,L[5],L[6])));c.save();c.translate(540,1090);c.scale(z,z);insel5(c,t);
 // Neigungsmesser: das Schiff selbst ist der Zeiger
 const R=700,an=g=>(g-90)*Math.PI/180;c.beginPath();c.moveTo(0,0);c.arc(0,0,R,an(0),an(w));c.closePath();c.fillStyle=rgba(RT,.17);c.fill();c.beginPath();c.arc(0,0,R,an(-32),an(32));c.strokeStyle=TL;c.lineWidth=5;c.stroke();for(let g=-30;g<=30;g+=5){const l=g%10?24:46,q=an(g);ln(c,[[Math.cos(q)*R,Math.sin(q)*R],[Math.cos(q)*(R-l),Math.sin(q)*(R-l)]],TL,g%10?4:7);}
 ln(c,[[0,-120],[0,-R]],rgba(TL,.6),4);heck(c,t,w,lerp(.35,.6,seg(t,L[5],L[6])));const q=an(w);ln(c,[[Math.cos(q)*622,Math.sin(q)*622],[Math.cos(q)*(R+4),Math.sin(q)*(R+4)]],RT,11);kr(c,Math.cos(q)*(R+20),Math.sin(q)*(R+20),19,RT);c.restore();meer(c,t,1090,1)}
function s6(c,t){const a=L[6]+.15,b=GR[6][N],u=seg(t,a,b),m=Math.min(69,69*(u<1?lerp(u,ss(u),.6):1)),w=lerp(21,25,u)+.6*Math.sin(t*.9),fe=t>=b;
 // Uhr: 69 Striche, einer je Minute
 const cx=540,cy=540,R=305;for(let i=0;i<69;i++){const q=-Math.PI/2+i/69*TAU,an=i<m,neu=an&&m-i<4,l=an?44:22;ln(c,[[cx+Math.cos(q)*R,cy+Math.sin(q)*R],[cx+Math.cos(q)*(R-l),cy+Math.sin(q)*(R-l)]],an?(neu&&!fe?WE:fe?AM:RT):rgba(TD,.8),an?11:6)}
 const bl=fe?1+.10*Math.sin(clamp((t-b)/.3)*Math.PI):1;tx(c,uhr(21*60+45+m),cx,cy+62,176*bl,fe?AH:WE,'center');tx(c,fe?'VERLASSEN!':'NOCH KEIN BEFEHL',cx,cy+142,fe?84:50,fe?AM:RT,'center');
 const Z=.66,sx=400,sy=1262;c.save();c.translate(sx,sy);c.scale(Z,Z);c.save();c.translate(330,0);c.scale(1.15,.62);insel5(c,t,.8);c.restore();heck(c,t,w,lerp(.6,1,u));
 // erste Boote: an Seilen von Steuerbord, dann zum Hafen
 for(let i=0;i<3;i++){const s=b+.05+i*.62,v=clamp((t-s)/.6),rad=w*Math.PI/180,ax=205*Math.cos(rad)+118*Math.sin(rad)+30,ay=205*Math.sin(rad)-118*Math.cos(rad)-20;if(t<s-.01){if(i==0)boot(c,ax+36,ay,t,.5);continue}const y=lerp(ay,-6,ss(v)),x=ax+36+(v>=1?(t-s-.6)*(190-i*25)+(1-Math.exp(-(t-s-.6)*3))*60:0);if(v<1){ln(c,[[ax+6,ay-34],[ax+6,y-20]],AM,3);ln(c,[[ax+66,ay-30],[ax+66,y-20]],AM,3)}boot(c,x,y+(v>=1?4*Math.sin(t*4+i):0),t,1)}
 c.restore();meer(c,t,sy,1)}
function boot(c,x,y,t,a){c.save();c.translate(x,y);c.scale(1.25,1.25);x=y=0;c.globalAlpha=a;c.beginPath();for(let i=0;i<5;i++)mensch(c,x-36+i*18,y-12,30);c.fillStyle=AH;c.fill();fl(c,[[x-60,y-18],[x+60,y-18],[x+44,y+14],[x-44,y+14]],'#4a2c0a');ln(c,[[x-60,y-18],[x+60,y-18],[x+44,y+14],[x-44,y+14]],AM,5,1);c.restore()}

const SZ=[s0,s1,s2,s3,s4,s5,s6],nr=t=>{let i=0;L.forEach((x,k)=>{if(t>=x-1e-6)i=k});return i};
function szene(c,t){c.fillStyle=BG;c.fillRect(0,0,W,H);const i=nr(t);c.save();SZ[i](c,t);c.restore();
 // Kopfzeile: Uhr, Hinweis
 if(i!=6){const s=i==0?21*3600+45*60+7+t:i==2?21*3600+54*60+(t-L[2]):0;const gk=c.createLinearGradient(0,0,0,300);gk.addColorStop(0,rgba(BG,.96));gk.addColorStop(.62,rgba(BG,.82));gk.addColorStop(1,rgba(BG,0));c.fillStyle=gk;c.fillRect(0,0,W,300);
  if(s){tx(c,uhr(s/60),64,190,104,WE);tx(c,':'+String(Math.floor(s%60)).padStart(2,'0'),64+c.measureText(uhr(s/60)).width+6,190,58,TL)}else tx(c,i==1?'13. JANUAR 2012':i==3?'AN LAND':i==4?'KÜSTE DER TOSKANA':'VOR GIGLIO',64,182,64,i==3?AM:TL)}
 tx(c,'REKONSTRUKTION',1016,i==6?182:176,38,rgba(TL,.9),'right')}

// ---------- Roehre: Zeilen, Randabfall, Glas ----------
const ZEI=(()=>{const c=mk(W,H);for(let y=0;y<H;y+=4){c.fillStyle='rgba(0,8,8,.34)';c.fillRect(0,y,W,1.6)}const g=c.createRadialGradient(540,900,520,540,960,1240);g.addColorStop(0,'rgba(0,6,6,0)');g.addColorStop(1,'rgba(0,4,4,.80)');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#010404';c.beginPath();c.rect(0,0,W,H);const r=70,b=14;c.moveTo(b+r,b);c.arcTo(b,b,b,H-b,r);c.arcTo(b,H-b,W-b,H-b,r);c.arcTo(W-b,H-b,W-b,b,r);c.arcTo(W-b,b,b,b,r);c.closePath();c.fill('evenodd');c.strokeStyle='rgba(120,230,215,.20)';c.lineWidth=3;c.beginPath();c.roundRect(b,b,W-2*b,H-2*b,r);c.stroke();const q=c.createLinearGradient(0,0,700,900);q.addColorStop(0,'rgba(190,255,245,.055)');q.addColorStop(.5,'rgba(190,255,245,0)');c.fillStyle=q;c.fillRect(0,0,W,H);return c.canvas})();
const KORN=(()=>{const c=mk(270,480),d=c.createImageData(270,480);for(let i=0;i<270*480;i++){const v=hash(i*1.31)*255;d.data[i*4]=v*.7;d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=13}c.putImageData(d,0,0);return c.canvas})();
const FARB=[RT,AM,AM,AM,AM,RT,RT];
function untertitel(t){const q=UT.find(q=>t>=q[0]&&t<q[2]);if(!q)return;let z=q[1].length<10?132:112;X.font=z+'px F';const b=X.measureText(q[1]).width;if(b>940)z=Math.floor(z*940/b);const f=clamp((t-q[0])/.07);X.font=z+'px F';X.textAlign='center';X.globalAlpha=q[0]<.05?1:.45+.55*f;X.lineJoin='round';X.strokeStyle='#020b0b';X.lineWidth=26;X.strokeText(q[1],540,1494);X.fillStyle=q[3]?FARB[nr(t)]:'#fff';X.fillText(q[1],540,1494);X.globalAlpha=1}
window.render=t=>{t=Math.min(t,ENDE);const i=nr(t);S.setTransform(1,0,0,1,0,0);szene(S,t);X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';
 // kurzer Bildfang am Schnitt
 const d=t-L[i],r=i&&d<.1?Math.round((1-d/.1)*46)*(i%2?1:-1):0;X.fillStyle=BG;X.fillRect(0,0,W,H);X.drawImage(S.canvas,0,r);
 // Unterlage fuer die Schrift
 const g=X.createLinearGradient(0,1330,0,1600);g.addColorStop(0,'rgba(3,16,15,0)');g.addColorStop(.3,'rgba(3,16,15,.72)');g.addColorStop(.75,'rgba(3,16,15,.72)');g.addColorStop(1,'rgba(3,16,15,0)');X.fillStyle=g;X.fillRect(0,1330,W,270);
 X.globalCompositeOperation='lighter';X.imageSmoothingEnabled=true;
 for(const[v,a]of[[.07,.42],[.16,.2]])if(t-v>0){G1.setTransform(.25,0,0,.25,0,0);szene(G1,t-v);X.globalAlpha=a*(i&&d<v?.9:.5);X.drawImage(G1.canvas,0,0,W,H)}
 G1.setTransform(1,0,0,1,0,0);G1.drawImage(S.canvas,0,0,270,480);G2.drawImage(G1.canvas,0,0,90,160);X.globalAlpha=.30;X.drawImage(G1.canvas,0,0,W,H);X.globalAlpha=.42;X.imageSmoothingQuality='high';X.drawImage(G2.canvas,0,0,W,H);
 X.globalAlpha=1;X.globalCompositeOperation='source-over';const o=hash(Math.floor(t*30));X.drawImage(KORN,-o*200,-hash(o*9)*200,W+220,H+220);X.drawImage(ZEI,0,0);
 const h=((t*.23)%1)*2300-200;const q=X.createLinearGradient(0,h,0,h+190);q.addColorStop(0,'rgba(120,255,235,0)');q.addColorStop(.8,'rgba(120,255,235,.04)');q.addColorStop(1,'rgba(120,255,235,0)');X.fillStyle=q;X.fillRect(0,h,W,190);
 untertitel(t);const e=seg(t,ENDE-.3,ENDE-.02);if(e>0){X.fillStyle=`rgba(0,0,0,${e})`;X.fillRect(0,0,W,H)}};
document.fonts.load('40px F').then(()=>{window.READY=true});
