// Koepcke: gemeinsame Zeichnungen. Jeder Stil liefert einen Adapter A: poly(p,farbe) ell(x,y,rx,ry,farbe) limb(p,farbe,breite) ink(p,breite,farbe) push(x,y,rot,s) pop()
const I=12.9;window.DUR=17.2;
const CAP=[[0,'DREI KILOMETER'],[.72,'ÜBER DEM REGENWALD.'],[2.35,''],[2.52,'SIE SITZT NOCH'],[3.24,'ANGESCHNALLT'],[3.82,'IN IHRER SITZBANK.'],[5.2,''],[5.28,'NUR DAS FLUGZEUG'],[6.1,'IST WEG.'],[7.2,'EIN BLITZ'],[7.64,'HAT ES ZERRISSEN.'],[8.94,'SIE IST SIEBZEHN.'],[10.34,'UNTER IHR'],[10.74,'DREHEN SICH'],[11.2,'DIE BAUMKRONEN.'],[12.6,''],[14.12,'AM NÄCHSTEN MORGEN'],[15.22,'ÖFFNET SIE'],[15.78,'DIE AUGEN.']];
// Hoehenschild weg, wenn das Gesicht gross im Bild ist
const nah=t=>t>2.35&&t<4.3;
const hoehe=t=>t<2.3?3000-t*60:t<10.2?2860-(t-2.3)*150:Math.max(0,1670*(1-Math.pow(clamp((t-10.2)/2.7),1.5)));
const bez3=(a,b,c,n=8)=>[...Array(n+1).keys()].map(i=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]});
const kapp=t=>{const u=t-I;return u>0&&u<.9?[1,1].map((_,i)=>46*Math.exp(-u*5)*vn(u*34+i*40)):[0,0]};
// Haarstraehnen in Windrichtung w (Winkel im Figurenraum)
function haar(A,x,y,r,w,t,col,n=8,L=1.5){for(let i=0;i<n;i++){const a=w+(i/(n-1)-.5)*2.5,q=w+(i/(n-1)-.5)*1.1+.18*Math.sin(t*13+i*1.9),l=r*(L+.35*hash(i+3)),sx=x+Math.cos(a)*r*.72,sy=y+Math.sin(a)*r*.72,ex=sx+Math.cos(q)*l,ey=sy+Math.sin(q)*l,nx=-Math.sin(q)*r*.34,ny=Math.cos(q)*r*.34,mx=(sx+ex)/2+nx*.6*Math.sin(t*11+i),my=(sy+ey)/2+ny*.6*Math.sin(t*11+i);A.poly([[sx-nx,sy-ny],[mx-nx*.7,my-ny*.7],[ex,ey],[mx+nx*.7,my+ny*.7],[sx+nx,sy+ny]],col)}}
// Dreiersitzbank von vorn, sie sitzt rechts. wind = Winkel, in den Haar und Gurte wehen
function bank(A,p,t,{wind=-Math.PI/2,girl=1,open=1,look=[0,0],mouth=1,fl=1}={}){const we=(x,y,l,k)=>{const q=wind+.35*Math.sin(t*12+k);return bez3([x,y],[x+Math.cos(q)*l*.5+Math.sin(t*15+k)*14,y+Math.sin(q)*l*.5],[x+Math.cos(q+.3*Math.sin(t*9+k))*l,y+Math.sin(q+.3*Math.sin(t*9+k))*l])};
 for(const x of[-230,230])A.poly([[x-16,100],[x+16,100],[x+26,176],[x+52,190],[x-52,190],[x-26,176]],p.metal);A.poly([[-270,104],[270,104],[270,126],[-270,126]],p.metal);
 for(const i of[-1,0,1]){const x=i*190;A.poly([[x-88,-200],[x-70,-256],[x+70,-256],[x+88,-200],[x+88,50],[x-88,50]],p.seat);A.poly([[x-58,-250],[x+58,-250],[x+54,-168],[x-54,-168]],p.cloth);A.ink([[x-56,-140],[x,-132],[x+56,-140]],6);A.ink([[x-56,-70],[x,-62],[x+56,-70]],6);A.poly([[x-92,30],[x+92,30],[x+96,108],[x-96,108]],p.seat2);if(!(girl&&i==1)){A.limb(we(x-70,46,150,i*3),p.belt,12);A.limb(we(x+66,46,130,i*3+1),p.belt,12)}}
 for(const x of[-285,-95,95,285])A.poly([[x-13,-50],[x+13,-50],[x+13,64],[x-13,64]],p.metal);
 if(!girl)return;const x=190,s=Math.sin(t*9)*fl,s2=Math.sin(t*9+1.7)*fl;
 haar(A,x,-184,64,wind,t,p.hair,8,1.35);
 for(const k of[-1,1]){const q=k<0?s:s2;A.limb([[x+k*30,78],[x+k*(42+10*q),156],[x+k*30+26*q,236]],p.skin,34);A.ell(x+k*30+30*q,252,26,17,p.shoe)}
 A.limb([[x,-130],[x,-104]],p.skin,34);A.poly([[x-52,-116],[x-20,-124],[x,-104],[x+20,-124],[x+52,-116],[x+46,-20],[x+78,88],[x-78,88],[x-46,-20]],p.dress);A.ink([[x,-100],[x+2,-40],[x,20]],5);
 A.poly([[x-80,34],[x,44],[x+80,34],[x+80,56],[x,68],[x-80,56]],p.belt);A.poly([[x-22,36],[x+22,36],[x+22,74],[x-22,74]],p.buckle);
 for(const k of[-1,1]){const q=k<0?s2:s,e=[x+k*(104+8*q),-150+10*q],h=[x+k*(112+22*q),-242];A.limb([[x+k*50,-104],e,h],p.skin,26);for(let j=-1;j<=1;j++)A.limb([h,[h[0]+k*4+j*15,h[1]-28]],p.skin,10)}
 A.ell(x,-184,58,62,p.skin);A.poly([[x-60,-186],[x-56,-226],[x-22,-252],[x+24,-252],[x+57,-226],[x+60,-186],[x+34,-214],[x+4,-210],[x-30,-216]],p.hair);
 for(const k of[-1,1]){if(open<.15)A.ink([[x+k*23-13,-178],[x+k*23,-172],[x+k*23+13,-178]],6);else{A.ell(x+k*23,-180,15,16*open,p.white);A.ell(x+k*23+look[0]*6,-180+look[1]*6,6.5,6.5,p.ink)}}if(mouth==1)A.ell(x,-146,11,12,p.mund);else A.ink([[x-12,-146],[x,-149],[x+12,-146]],6)}
// Portraet, Kopfradius etwa 200
function kopf(A,p,t,{open=1.1,look=[0,0],mouth=1,wind=-1.2,brow=1,neck=1,lang=1}={}){if(lang)haar(A,0,-20,200,wind,t,p.hair,11,1.15);
 if(neck){A.limb([[0,150],[0,300]],p.skin,112);A.poly([[-300,1100],[-250,520],[-190,340],[-70,286],[0,350],[70,286],[190,340],[250,520],[300,1100]],p.dress);A.ink([[0,360],[4,570],[0,1000]],10)}
 for(const k of[-1,1])A.ell(k*190,20,30,46,p.skin);A.poly([[-192,-40],[-176,-150],[-96,-216],[0,-226],[96,-216],[176,-150],[192,-40],[178,70],[120,168],[50,218],[0,228],[-50,218],[-120,168],[-178,70]],p.skin);
 if(p.blush)for(const k of[-1,1])A.flat?A.flat(k*122,78,36,22,p.blush):0;
 A.poly([[-200,-20],[-212,-130],[-150,-236],[-20,-272],[110,-250],[196,-166],[206,-20],[176,-90],[120,-140],[60,-116],[10,-150],[-50,-112],[-120,-140],[-172,-90]],p.hair);
 for(const k of[-1,1]){const x=k*78;if(open<.15)A.ink([[x-44,2],[x,18],[x+44,2]],14);else{A.ell(x,0,46,44*open,p.white);A.ell(x+look[0]*16,look[1]*14,24,24,p.iris);A.ell(x+look[0]*16,look[1]*14,12,12,p.ink);A.ell(x+look[0]*16-9,look[1]*14-10,6,6,p.white);A.ink([[x-50,4-10*open],[x-26,-40*open],[x,-48*open],[x+26,-40*open],[x+50,4-10*open]],15)}A.ink([[x-k*42,-86-brow*18],[x,-92-brow*10],[x+k*48,-76]],16,p.brow)}
 A.ink([[4,24],[-14,62],[8,72]],9);if(mouth==1){A.ell(0,138,34,38,p.mund);A.ell(0,116,22,9,p.white)}else if(mouth==2)A.ink([[-42,132],[0,150],[42,130]],13);else A.ink([[-36,142],[0,136],[36,142]],13);
 A.ink([[-150,96],[-128,104],[-110,100]],7,p.mund);A.ink([[110,100],[128,104],[150,96]],7,p.mund)}
// ein Auge, bildfuellend. open 0..1
function auge(A,p,t,{open=1,refl=1}={}){const h=190*open,u=[],l=[];for(let i=0;i<=12;i++){const k=i/12*2-1,b=Math.sqrt(1-k*k*.96);u.push([k*360,30-h*b+20*k]);l.unshift([k*360,30+h*.62*b+20*k+(open<.1?26*b:0)])}
 if(open>.06){A.poly([...u,...l],p.white);if(A.clip)A.clip([...u,...l]);A.ell(0,0,172,172,p.iris);for(let i=0;i<18;i++){const a=i/18*TAU;A.ink([[Math.cos(a)*92,Math.sin(a)*92],[Math.cos(a)*128,Math.sin(a)*128],[Math.cos(a)*160,Math.sin(a)*160]],8,p.iris2)}A.ell(0,0,88,88,p.ink);
  if(refl)for(let i=0;i<7;i++){const a=i/7*TAU+t*.8;A.ell(Math.cos(a)*48,Math.sin(a)*48,20,20,p.leaf)}A.ell(-62,-66,34,26,p.white);if(A.clip)A.unclip()}
 A.ink(u,34);for(let i=1;i<12;i++){const q=u[i],a=-Math.PI/2+(i-6)*.11,d=open<.3?1:-0;const s=open<.3?1:-1;A.ink([q,[q[0]+Math.cos(a)*34,q[1]-s*Math.sin(a)*(s<0?-34:34)*-1],[q[0]+Math.cos(a)*66+ (i-6)*4,q[1]+s*62]],14)}A.ink([...l].reverse(),14);A.ink([[-330,-150-60*open],[-120,-240-60*open],[140,-236-60*open],[340,-140-50*open]],15,p.fold);A.ink([[-380,-330],[-160,-430],[140,-420],[390,-290]],60,p.brow)}
// Turboprop im Profil, Nase rechts. br 0..1 zerbricht hinter der Tragflaeche
function flugzeug(A,p,t,br=0){A.push(-br*260,br*150,-br*.75,1);
 A.poly(br>0?[[-60,-62],[-90,-20],[-52,6],[-84,40],[-60,62],[-250,50],[-430,-6],[-440,-40],[-300,-58]]:[[330,-62],[410,-34],[452,0],[410,34],[300,62],[-60,62],[-250,50],[-430,-6],[-440,-40],[-300,-58]],p.rumpf);A.poly([[-440,-40],[-520,-200],[-440,-204],[-330,-60]],p.fin);A.poly([[-440,-24],[-560,-40],[-556,-18],[-430,8]],p.metal);for(let i=0;i<4;i++)A.ell(-150-i*52,-14,11,13,p.fenster);A.poly([[-300,20],[-90,34],[-86,48],[-250,44]],p.fin);A.pop();
 A.push(br*170,br*90,br*.55,1);if(br>0)A.poly([[-60,-62],[-90,-20],[-52,6],[-84,40],[-60,62],[300,62],[410,34],[452,0],[410,-34],[330,-62]],p.rumpf);A.poly([[340,-54],[404,-32],[416,-8],[352,-10]],p.fenster);for(let i=0;i<6;i++)A.ell(-10+i*52,-14,11,13,p.fenster);A.poly([[-52,34],[404,24],[414,32],[396,42],[300,56],[-54,50]],p.fin);
 A.push(0,0,br*.5,1);A.poly([[-20,20],[150,20],[70,250],[-30,262]],p.metal);for(const[x,y]of[[110,70],[62,170]]){A.poly([[x-60,y-24],[x+60,y-22],[x+84,y],[x+60,y+22],[x-60,y+24]],p.rumpf);const q=Math.abs(Math.sin(t*40+x));A.ell(x+92,y,9,20+64*q,p.prop)}A.pop();A.pop()}
// Baumkronen von oben, wie Brokkoli. r = Radius der gezeichneten Flaeche
function wald(A,p,t,R=1500,g=250){const n=Math.ceil(R/g);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const id=i*31+j*17+400,x=i*g+(hash(id)-.5)*g*.7+(j&1)*g*.5,y=j*g*.88+(hash(id+5)-.5)*g*.6;if(Math.hypot(x,y)>R)continue;const f=Math.abs(x-260*Math.sin(y/520)-90);if(f<105)continue;const r=g*(.56+.18*hash(id+9)),q=[];for(let k=0;k<16;k++){const a=k/16*TAU;q.push([x+Math.cos(a)*r*(k%2?.86:1.06),y+Math.sin(a)*r*(k%2?.86:1.06)])}const c=hash(id+2);A.poly(q,p.w0);for(let k=0;k<5;k++){const a=k/5*TAU+c*6;A.ell(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5,r*.33,r*.33,c>.93?p.w3:p.w1)}A.ell(x-r*.1,y-r*.12,r*.4,r*.4,p.w2)}}
const blatt=(A,x,y,r,s,c)=>{A.push(x,y,r,s);A.poly([[-60,0],[-26,-24],[16,-24],[66,0],[16,24],[-26,24]],c);A.ink([[-56,0],[0,2],[60,0]],5);A.pop()};
// Blaetterregen beim Einschlag
const laub=(A,t,cx,cy,cs,n=46)=>{const u=t-I;for(let i=0;i<n;i++){const a=hash(i)*TAU,k=1-Math.exp(-u*3.2),d=k*(260+hash(i+4)*900),x=cx+Math.cos(a)*d+40*Math.sin(u*4+i),y=cy+Math.sin(a)*d*1.2+u*u*130;blatt(A,x,y,a+u*(3-6*hash(i+7))*Math.exp(-u*.8)*2,.7+hash(i+2)*1.5,cs[i%cs.length])}};
