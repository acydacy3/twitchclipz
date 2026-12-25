const cv=document.getElementById('c'),X=cv.getContext('2d'),W=1080,H=1920;const dk=new OffscreenCanvas(W,H),D=dk.getContext('2d');
const INK='#0b1a22',G=11.08; let T=0,tw=0; window.DUR=16.8;
// ---------- Tuschelinie mit leichtem "Leben" (auf Zweien)
let sid=0; const J=(i,a)=>(hash(i*7.3+sid*31.7+tw*3.1)-.5)*2*a;
function poly(p,{f,s=INK,w=9,c=true,j=1.6,sm=true}={}){sid++;X.beginPath();const q=p.map((v,i)=>[v[0]+J(i,j),v[1]+J(i+50,j)]);
 if(sm&&q.length>2){const n=q.length;if(c){X.moveTo((q[n-1][0]+q[0][0])/2,(q[n-1][1]+q[0][1])/2);for(let i=0;i<n;i++){const b=q[(i+1)%n];X.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+b[0])/2,(q[i][1]+b[1])/2)}X.closePath()}else{X.moveTo(...q[0]);for(let i=1;i<n-1;i++)X.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);X.lineTo(...q[n-1])}}
 else{X.moveTo(...q[0]);q.slice(1).forEach(v=>X.lineTo(...v));if(c)X.closePath()}
 X.lineJoin=X.lineCap='round';if(f){X.fillStyle=f;X.fill()}if(s&&w){X.strokeStyle=s;X.lineWidth=w;X.stroke()}}
const rect=(x,y,w,h,o)=>poly([[x,y],[x+w/2,y],[x+w,y],[x+w,y+h/2],[x+w,y+h],[x+w/2,y+h],[x,y+h],[x,y+h/2]],{sm:false,...o});
const ell=(x,y,rx,ry=rx,o={},rot=0)=>poly([...Array(18).keys()].map(i=>{const a=i/18*TAU,u=Math.cos(a)*rx*1.012,v=Math.sin(a)*ry*1.012;return[x+u*Math.cos(rot)-v*Math.sin(rot),y+u*Math.sin(rot)+v*Math.cos(rot)]}),{j:1.1,...o});
// Gliedmasse: dicke Farblinie mit Tuscherand
function limb(p,col,w=26){poly(p,{s:INK,w:w+14,c:false,j:.8});sid--;poly(p,{s:col,w,c:false,j:.8})}
function bez(a,b,c,n=10){return[...Array(n+1).keys()].map(i=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]})}
// Hand: 4 Finger+Daumen; dir=Richtung, curl 0..1
function hand(x,y,dir,s,col,curl=.1,flip=1,spread=.32){X.save();X.translate(x,y);X.rotate(dir);X.scale(s,s*flip);
 const fs=[[-1.5,62],[-.5,74],[.5,70],[1.5,54]];
 const fin=(o)=>fs.forEach(([k,L],i)=>{const a=k*spread*(1-curl*.7),bx=34*Math.cos(a*.6),by=k*15,c=curl*2.3,m=[bx+L*.55*Math.cos(a+c*.35),by+L*.55*Math.sin(a+c*.35)],e=[m[0]+L*.5*Math.cos(a+c),m[1]+L*.5*Math.sin(a+c)];poly([[bx-10,by],m,e],{c:false,...o,j:.5})});
 const th=(o)=>poly([[4,-20],[22,-46-6*(1-curl)],[46+10*curl,-58+34*curl]],{c:false,...o,j:.5});
 const s0=sid;fin({s:INK,w:31});th({s:INK,w:31});ell(16,0,37,33,{f:INK,s:INK,w:12});sid=s0;fin({s:col,w:18});th({s:col,w:18});ell(16,0,33,30,{f:col,s:null});X.restore()}
// ---------- Gesichter
function eyes(x,y,gap,r,look,open,pup=.42,brow=0,bc=INK){for(const k of[-1,1]){const ex=x+k*gap;if(open<.12){poly([[ex-r,y],[ex,y+r*.35],[ex+r,y]],{c:false,w:8});}
 else{ell(ex,y,r,r*open,{f:'#fff',w:7});ell(ex+look[0]*r*.45,y+look[1]*r*.45*open,r*pup,r*pup,{f:INK,s:null});ell(ex+look[0]*r*.45-r*.13,y+look[1]*r*.45*open-r*.15,r*.12,r*.12,{f:'#fff',s:null})}
 poly([[ex-r*1.0,y-r*1.45-k*brow*r*.5],[ex,y-r*1.7],[ex+r*1.0,y-r*1.45+k*brow*r*.5]],{c:false,w:11,s:bc})}}
// Taucher als Strichfigur. Ursprung = Helmmitte, blickt nach rechts
function diver(x,y,rot,o){const{look=[.6,0],open=1,pup=.42,brow=0,mouth='flat',kick=0,sq=0,s=1,hand2=null}=o;X.save();X.translate(x,y);X.rotate(rot);X.scale(s*(1+sq),s*(1-sq));
 const k=Math.sin(kick),k2=Math.sin(kick+2.6),SU='#e2572b',B=[-92,70];
 poly(bez([-60,-60],[-200,-260],[-330,-820]),{c:false,w:20,j:1});sid--;poly(bez([-60,-60],[-200,-260],[-330,-820]),{c:false,w:9,s:'#f4d23c',j:1}); // Versorgungsleine
 const hip=[-250,120];for(const q of[k,k2]){const kn=[hip[0]-85,hip[1]+30*q+18],ft=[hip[0]-175,hip[1]+70*q+10];limb([hip,kn,ft],SU,30);poly([[ft[0]+6,ft[1]-18],[ft[0]-88,ft[1]-26+34*q],[ft[0]-96,ft[1]+18+34*q],[ft[0]+4,ft[1]+18]],{f:'#1f9fb0',w:8,sm:false})}
 limb([[-60,56],[-160,92],hip],SU,46);
 X.save();X.translate(-165,38);X.rotate(.32);rect(-68,-34,128,54,{f:'#c9d4d6',w:9});rect(60,-22,20,30,{f:'#8fa0a4',w:7});X.restore();
 ell(0,0,108,104,{f:'#ffbf1f',w:11});ell(-46,-58,24,12,{f:'#ffe08a',s:null},-.6);ell(-104,14,20,26,{f:'#c98a12',w:8});
 ell(26,2,78,76,{f:'#1c3a44',w:10});ell(28,6,62,62,{f:'#f3c9a5',s:null});
 eyes(34,-8,27,23,look,open,pup,brow);
 if(mouth=='flat')poly([[18,42],[36,40],[54,43]],{c:false,w:7});if(mouth=='o')ell(38,44,13,17,{f:'#7a1f1f',w:6});if(mouth=='scream')ell(36,46,24,22,{f:'#7a1f1f',w:7});if(mouth=='smile')poly([[12,34],[36,54],[60,32]],{c:false,w:8});
 ell(26,2,84,82,{s:'#d08f10',w:13});poly([[-18,-40],[2,-58]],{c:false,s:'#ffffffb0',w:9});
 rect(-6,-140,70,36,{f:'#31464d',w:9});ell(68,-122,12,20,{f:'#fff6c8',w:7});X.restore()}
// Schiffskoch: Ursprung Kopfmitte
const SK='#8a4f2c';
function cook(x,y,o){const{look=[0,0],open=1,pup=.45,brow=.6,mouth='flat',rot=0,s=1,shiver=0,tear=0}=o;X.save();X.translate(x+(shiver?J(3,shiver):0),y);X.rotate(rot);X.scale(s,s);
 limb([[0,80],[0,140]],SK,46);poly([[-84,150],[-50,128],[50,128],[86,150],[90,185],[84,206],[-84,206],[-90,185]],{f:SK,w:11});
 ell(0,0,100,104,{f:SK,w:11});ell(-98,10,16,24,{f:SK,w:9});ell(98,10,16,24,{f:SK,w:9});
 poly([[-98,-18],[-92,-74],[-46,-116],[6,-124],[60,-110],[96,-68],[98,-18],[62,-56],[10,-66],[-46,-58]],{f:'#1a1210',w:9});
 eyes(0,2,40,28,look,open,pup,brow,'#1a1210');ell(0,34,15,10,{f:'#743f22',s:null});
 if(mouth=='flat')poly([[-20,64],[0,60],[20,64]],{c:false,w:8});if(mouth=='o')ell(0,64,16,17,{f:'#5a1512',w:7});if(mouth=='chat'){rect(-26,54,52,20,{f:'#fff',w:7});for(const i of[-9,9])poly([[i,54],[i,74]],{c:false,w:4})}
 if(mouth=='smile'){poly([[-42,50],[0,60],[42,50],[24,84],[0,92],[-24,84]],{f:'#5a1512',w:8});poly([[-32,56],[0,63],[32,56],[26,68],[0,72],[-26,68]],{f:'#fff',s:null})}
 if(tear>0)for(const k of[-1,1])ell(k*52,34+tear*44,8,13,{f:'#a9ecff',w:4});X.restore()}
// ---------- Welt: gekentertes Schiff im Schnitt (alles steht Kopf)
const FL=[0,330]; // Gang
const TW=(()=>{const a=[];for(let i=0;i<90;i++)a.push([hash(i)*3600-1700,hash(i+99)*1900-1000,3+hash(i+7)*7,hash(i+3)]);return a})();
function bubble(x,y,r){ell(x,y,r,r,{s:'#d9fbff',w:Math.max(3,r*.18),f:'#bdf3ff30',j:.6});poly([[x-r*.45,y-r*.1],[x-r*.2,y-r*.45]],{c:false,s:'#fff',w:Math.max(2,r*.14),j:.3})}
function world(t){
 // Meer
 const g=X.createLinearGradient(0,-2600,0,1300);g.addColorStop(0,'#38bcc9');g.addColorStop(.45,'#127c93');g.addColorStop(1,'#07394d');X.fillStyle=g;X.fillRect(-6000,-5000,12000,7000);
 X.save();X.globalAlpha=.13;X.fillStyle='#e9ffff';for(let i=0;i<6;i++){const a=-1900+i*760+40*Math.sin(t*.5+i);X.beginPath();X.moveTo(a,-3200);X.lineTo(a+230,-3200);X.lineTo(a-260,1100);X.lineTo(a-760,1100);X.fill()}X.restore();
 // Meeresgrund
 poly([[-6000,1010],[-3200,1000],[-1800,960],[-600,1000],[700,985],[1900,955],[3300,1005],[6000,990],[12000,990],[12000,12000],[-12000,12000],[-12000,1010]],{f:'#c79a55',w:16});
 for(let i=0;i<26;i++){const x=-3000+i*245,y=1080+hash(i)*330;poly([[x,y],[x+45,y-12],[x+95,y]],{c:false,s:'#93682f',w:9})}
 // Aufbau (steckt unten im Sand)
 poly([[-900,560],[700,560],[660,900],[430,920],[400,1080],[-520,1080],[-560,900],[-860,890]],{f:'#e8e3d2',w:16,sm:false});
 for(const x of[-740,-480,-220,40,300,520])ell(x,720,46,46,{f:'#0c3140',w:13});for(const x of[-400,-160,80,290])rect(x-60,940,110,64,{f:'#0c3140',w:11});
 // Rumpf, Kiel oben
 poly([[-2050,560],[-2120,60],[-1990,-300],[-1750,-560],[-900,-640],[600,-640],[1500,-560],[2050,-180],[2420,330],[2520,560]],{f:'#b8352c',w:20,sm:false});
 poly([[-2085,330],[-2100,160],[2290,160],[2400,330]],{f:'#f1ede0',w:0,s:null,sm:false});poly([[-1500,-606],[-1400,-690],[1200,-690],[1330,-590]],{f:'#8a231f',w:14,sm:false});
 for(const[x,y]of[[-1980,-420]]){rect(x-110,y-16,170,34,{f:'#5d6a6e',w:10});const a=t*.4;for(let k=0;k<4;k++){const q=a+k*TAU/4;ell(x-130,y+Math.sin(q)*92,26,72*Math.abs(Math.sin(q))+16,{f:'#e0a63a',w:10})}ell(x-130,y,26,26,{f:'#b87d1f',w:9})}
 poly([[-2140,-330],[-2230,-340],[-2230,-40],[-2130,-30]],{f:'#8a231f',w:13,sm:false});
 // Schnittfenster ins Innere
 const wall='#154e61',wall2='#11404f';
 const room=(x,y,w,h,f=wall)=>rect(x,y,w,h,{f,w:18,j:1});
 room(-1700,-430,760,410,wall2);room(-900,-520,760,500,wall2);room(690,-500,560,480,wall2);room(1290,-400,460,380,wall2);room(-1780,360,820,170,wall2);room(-920,360,900,170,wall2);room(20,360,820,170,wall2);room(880,360,1000,170,wall2);
 room(-1760,0,3640,330);
 X.fillStyle='#1a6076';X.fillRect(-1750,10,3620,60);for(let x=-1600;x<1850;x+=210){X.fillStyle='#0f4252';X.fillRect(x,70,10,250)}
 // Lampen liegen "unten", Rohr oben, kopfstehendes Schild, Tuer
 for(const x of[-1200,-620,-60,560,1100]){poly([[x-46,322],[x-34,286],[x+34,286],[x+46,322]],{f:'#d9d5c0',w:9,sm:false});poly([[x-34,270],[x,254],[x+34,270]],{c:false,w:8,s:'#0f2f3b'})}
 poly([[-1750,34],[1870,34]],{c:false,w:30,sm:false});sid--;poly([[-1750,34],[1870,34]],{c:false,w:15,s:'#c0703a',sm:false});
 X.save();X.translate(-350,205);X.rotate(Math.PI);rect(-86,-34,172,68,{f:'#1f8f5b',w:9});X.fillStyle='#eafff2';X.font='44px F';X.textAlign='center';X.fillText('AUSGANG',0,16);X.restore();
 // Luftblase: Raum oben mit Wasserlinie
 rect(-90,-520,740,500,{f:'#ffcf73',w:18,j:1});X.fillStyle='#ffdf9a';for(let i=0;i<7;i++)X.fillRect(-70+i*104,-508,52,476);
 // Moebel haengen an der "Decke"
 poly([[380,-512],[380,-420],[590,-420],[590,-512]],{c:false,w:16,sm:false,s:'#7c4a22'});rect(350,-424,270,22,{f:'#a9672f',w:9});
 poly([[20,-512],[20,-452],[110,-452],[110,-512]],{c:false,w:13,sm:false,s:'#7c4a22'});rect(6,-458,118,16,{f:'#a9672f',w:8});
 X.strokeStyle=INK}
const WL=t=>-112+7*Math.sin(t*2.1);
function pocketWater(t,amp){const y=WL(t),p=[];for(let x=-80;x<=640;x+=40)p.push([x,y+Math.sin(x*.018+t*3)*7+amp*Math.sin(x*.05-t*14)*18]);X.save();X.beginPath();p.forEach((q,i)=>i?X.lineTo(...q):X.moveTo(...q));X.lineTo(640,-28);X.lineTo(-80,-28);X.closePath();X.fillStyle='#0f7f989a';X.fill();X.restore();poly(p,{c:false,s:'#e6fdff',w:9,j:.8});
 for(const[q,a]of[[520,.1],[40,2]]){X.save();X.translate(q,y-4+5*Math.sin(t*2.6+a));X.rotate(.1*Math.sin(t*2+a));if(q>300){poly([[-46,-14],[46,-14],[36,20],[-36,20]],{f:'#9fb0b5',w:8,sm:false});poly([[46,-6],[104,-18]],{c:false,w:15});}else{ell(0,0,22,12,{f:'#e4572e',w:7})}X.restore()}}
function hatch(){ // Loch zwischen Raum und Gang
 X.fillStyle='#11647a';X.fillRect(150,-34,210,50);poly([[150,-34],[150,16]],{c:false,w:16,sm:false});poly([[360,-34],[360,16]],{c:false,w:16,sm:false})}
// ---------- Kamera
const CAM=[
 [0,[205,108,3.3,-.05]],[1.45,[190,116,3.75,-.02],x=>x],
 [1.9,[-150,165,2.05,.02],eo],[3.9,[-110,160,2.35,.0],x=>x],
 [5.0,[-120,60,.25,0],eio],[7.3,[-40,20,.285,0],x=>x],
 [8.3,[70,-50,1.38,0],eio],[10.95,[92,-10,1.62,.0],x=>x],
 [G+.02,[150,70,2.9,.06],x=>x],[G+.8,[78,10,1.72,-.03],eo],[13.4,[72,0,1.62,0],x=>x],
 [14.15,[285,-235,2.2,0],eio],[16.8,[285,-240,2.45,.0],x=>x]];
function shake(t){const u=t-G;if(u<0||u>1)return[0,0,0];const a=46*Math.exp(-u*5);return[a*vn(u*34),a*vn(u*34+50),.03*Math.exp(-u*5)*vn(u*30+9)]}
// ---------- Untertitel
const CAP=[[-.2,'EINE HAND',1],[.62,'IM WRACK.'],[1.62,'DER TAUCHER'],[2.2,'HÄLT SIE FÜR DIE'],[2.76,'EINES TOTEN.',1],[4.28,'SEIT 60 STUNDEN',1],[5.32,'LIEGT DAS SCHIFF'],[6.12,'KOPFÜBER',1],[6.58,'AUF DEM MEERESGRUND.'],[8.5,'ER GREIFT'],[9.02,'NACH IHR.'],[9.8,''],[11.72,'UND DIE HAND'],[12.36,'GREIFT ZURÜCK!',1],[13.6,''],[14.34,'DER SCHIFFSKOCH'],[15.0,'LEBT!',1]];
function caption(t){let i=-1;CAP.forEach((c,k)=>{if(t>=c[0])i=k});if(i<0||!CAP[i][1])return;const[a,s,hot]=CAP[i],u=back(clamp((t-a)/.16)),big=s=='LEBT!';X.save();X.translate(W/2,1452);X.scale(.8+.2*u,.8+.2*u);let z=big?190:104;X.font=z+'px F';while(X.measureText(s).width>820){z-=3;X.font=z+'px F'}X.textAlign='center';X.lineJoin='round';X.strokeStyle=INK;X.lineWidth=30;X.strokeText(s,0,0);X.fillStyle=hot?'#ffcf33':'#fff';X.fillText(s,0,0);X.restore()}
// ---------- Bild
window.render=t=>{T=t;tw=Math.floor(t*8);sid=0;X.setTransform(1,0,0,1,0,0);
 let[cx,cy,z,r]=kf(t,CAM);const sh=shake(t);const hb=t<G?.004*Math.sin(t*2.2):0;z*=1+hb;
 X.save();X.translate(W/2+sh[0],H*.44+sh[1]);X.rotate(r+sh[2]);X.scale(z,z);X.translate(-cx,-cy);
 world(t);
 const after=t>G,u=t-G;
 // Taucher-Bahn
 const dv=kf(t,[[0,[-330,190]],[1.5,[-215,190],eo],[8.2,[-215,190]],[8.6,[-190,190]],[G-.1,[-112,186],x=>x],[G+.16,[-205,215],eo],[G+.6,[-140,186],eio],[13.3,[-130,182]]]);
 dv[1]+=8*Math.sin(t*2.3);dv[0]+=after&&u<1.6?J(9,7):0;
 // Koch-Arm haengt durch die Luke
 const handP=kf(t,[[0,[236,92]],[G-.5,[236,94]],[G-.14,[244,80],eio],[G,[190,98],ei],[G+.16,[172,112],eo],[G+.5,[184,94],eio],[13.4,[184,96]]]);
 const sway=after?0:Math.sin(t*1.5)*10;handP[0]+=sway;const dir=kf(t,[[0,1.62],[G-.14,1.5],[G,2.5],[13.4,2.5]])-sway*.006,curl=kf(t,[[0,.22],[G-.5,.2],[G-.14,-.05],[G,.95,ei],[13.4,.95]]);
 const chead=kf(t,[[0,[285,-232]],[G-.4,[285,-232]],[G,[272,-212],ei],[13.4,[275,-220]],[14.2,[285,-240],eio]]);chead[1]+=(WL(t)+112)*.8;
 // Luftblase
 {const o=t<8.3?{open:t%2.6<.12?.05:.5,look:[-.1,.5],mouth:'chat',brow:.9,shiver:3}:t<9.6?{open:t%2.6<.12?.05:.62,look:[-.4,.7],mouth:'chat',brow:.9,shiver:3}:t<G-.14?{open:ss(seg(t,9.6,9.75))*.5+.6,look:[-.7,.9],mouth:'o',brow:1,pup:.34}:t<13.5?{open:1.12,look:[-.5,.95],mouth:'o',brow:1,pup:.3}:t<14.3?{open:1.05,look:[lerp(-.5,0,seg(t,13.6,14)),lerp(.9,-.1,seg(t,13.6,14))],mouth:'o',brow:.9}:{open:(t%1.3<.1)?.05:1,look:[0,-.1],mouth:'smile',brow:.5,tear:seg(t,14.8,15.9),rot:.05*Math.sin(t*5)};
 cook(chead[0],chead[1],{...o,s:.94});
 // anderer Arm haelt sich fest / winkt
 const wv=seg(t,14.3,14.6);limb(bez([chead[0]+70,chead[1]+150],[chead[0]+130,chead[1]+170],[lerp(430,436,wv),lerp(-150,chead[1]+20+10*Math.sin(t*13),wv)]),SK,24);hand(lerp(430,436,wv),lerp(-156,chead[1]+8+10*Math.sin(t*13),wv),lerp(-.5,-1.45+.3*Math.sin(t*13),wv),.62,SK,.1,-1);
 pocketWater(t,after?Math.exp(-u*1.6):0)}
 hatch();
 const A=[chead[0]-68,chead[1]+146];const arm=()=>limb(bez(A,after?[handP[0]+34,lerp(A[1],handP[1],.62)]:[lerp(chead[0]-68,handP[0],.5)-10,lerp(chead[1]+146,handP[1],.5)],[handP[0]-Math.cos(dir)*12,handP[1]-Math.sin(dir)*12],14),SK,25);if(!after)arm();
 // Taucher
 const reach=kf(t,[[0,0],[8.5,0],[9.1,.45,eio],[10.7,.9,x=>x],[G-.06,1,eio],[13.4,1]]);
 const fr=after&&t<13.3,ph=t<1.5?0:t<4.2?1:t<G?2:3;
 const dro=ph==0?{look:[.85,-.05],open:1,mouth:'flat'}:ph==1?{look:[.8,0],open:t>2.7?.52:t%1.7<.1?.05:.95,brow:t>2.7?.3:0,mouth:'flat'}:ph==2?{look:[.9,.05],open:.95,mouth:t>9.8?'o':'flat',brow:.6}:{look:[u<.5?.2:.9,.1],open:u<1?1.25:1.1,pup:u<1.2?.2:.34,brow:1,mouth:u<1.5?'scream':'o'};
 diver(dv[0],dv[1],after?-.12*Math.exp(-u*2)+.04*Math.sin(t*9)*Math.exp(-u):.03*Math.sin(t*1.7),{...dro,kick:t*(after&&u<1.4?22:5),sq:after?.22*Math.exp(-u*6)*Math.cos(u*30):0});
 const sho=[dv[0]-66,dv[1]+84],rest=[dv[0]+34,dv[1]+158],goal=after?[handP[0]-20,handP[1]+6]:[handP[0]-74,handP[1]+44],dh=[lerp(rest[0],goal[0],reach),lerp(rest[1],goal[1],reach)];
 const ang=after?-.62:lerp(.5,-.5,reach);limb(bez(sho,[lerp(sho[0],dh[0],.5),Math.max(sho[1],dh[1])+34],[dh[0]-Math.cos(ang)*16,dh[1]-Math.sin(ang)*16]),'#e2572b',26);hand(dh[0],dh[1],ang,.62,'#ffbf1f',after?.35:.12,1);
 if(after)arm(); // Arm liegt vorn: sonst sitzt die Hand scheinbar nicht am Arm
 hand(handP[0],handP[1],dir,.62,SK,after?.5:curl,-1);
 // Blasen
 for(let i=0;i<9;i++){const p=(t*.55+hash(i)*5)%1.7,x=dv[0]+30+hash(i+5)*50+Math.sin(p*8+i)*10,y=dv[1]-150-p*190;if(y>24&&p<1.2)bubble(x,y,8+hash(i+2)*13)}
 if(after)for(let i=0;i<46;i++){const a=hash(i)*TAU,v=160+hash(i+9)*520,k=1-Math.exp(-u*3.2),x=handP[0]-40+Math.cos(a)*v*k*.6,y=handP[1]+Math.sin(a)*v*k*.35-u*u*46,rr=(7+hash(i+4)*22)*clamp(1.9-u,0,1);if(rr>2&&y>30&&y<320)bubble(x,y,rr)}
 // Schwebstoff
 X.fillStyle='#d8fbff';for(const[x,y,q,p]of TW){X.globalAlpha=.25+.4*p;X.beginPath();X.arc(x+30*Math.sin(t*.4+p*9),y+20*Math.sin(t*.3+p*20)+(t*14*p)%60,q*.6,0,TAU);X.fill()}X.globalAlpha=1;
 const M=X.getTransform();if(t<4.9){X.fillStyle=`rgba(3,16,26,${1-seg(t,4.5,4.9)})`;X.fillRect(-95,-530,750,512)}X.restore();
 // ---------- Dunkelheit mit Lichtlöchern
 const wide=kf(t,[[4.0,0],[5.1,1],[7.3,1],[8.3,0]]);D.setTransform(1,0,0,1,0,0);D.globalCompositeOperation='source-over';D.clearRect(0,0,W,H);D.fillStyle=`rgba(2,14,26,${lerp(.86,.40,wide)-.10*seg(t,13.4,14.2)})`;D.fillRect(0,0,W,H);D.globalCompositeOperation='destination-out';D.setTransform(M);
 const lx=dv[0]+70,ly=dv[1]-122,tx=t<1.5||t>=1.5?handP[0]:0,ty=handP[1]-10,fa=Math.atan2(ty-ly,tx-lx),fl=after&&u<.5?(hash(Math.floor(u*24))>.45?1:.25):1;
 D.save();D.beginPath();D.rect(-1750,16,3620,306);D.clip();D.translate(lx,ly);D.rotate(fa);let g=D.createRadialGradient(0,0,10,0,0,900);g.addColorStop(0,`rgba(0,0,0,${fl})`);g.addColorStop(.55,`rgba(0,0,0,${.92*fl})`);g.addColorStop(1,'rgba(0,0,0,0)');D.fillStyle=g;D.beginPath();D.moveTo(0,-14);D.lineTo(900,-330);D.lineTo(900,330);D.lineTo(0,14);D.fill();D.restore();
 const glow=(x,y,r,a)=>{const g=D.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.5,`rgba(0,0,0,${a*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');D.fillStyle=g;D.fillRect(x-r,y-r,2*r,2*r)};
 glow(dv[0]+10,dv[1],250,.9);glow(handP[0],handP[1],190,.85);
 const pk=kf(t,[[0,0],[4.6,0],[5.2,.95],[16.8,1]]);D.fillStyle=`rgba(0,0,0,${pk*.86})`;D.fillRect(-90,-520,740,500);if(pk)glow(270,-300,560,pk*.5);
 X.drawImage(dk,0,0);
 // warmer Lichtkegel
 X.save();X.setTransform(M);X.beginPath();X.rect(-1750,16,3620,306);X.clip();X.globalCompositeOperation='screen';X.translate(lx,ly);X.rotate(fa);g=X.createLinearGradient(0,0,760,0);g.addColorStop(0,`rgba(255,226,140,${.42*fl})`);g.addColorStop(1,'rgba(255,226,140,0)');X.fillStyle=g;X.beginPath();X.moveTo(0,-13);X.lineTo(760,-250);X.lineTo(760,250);X.lineTo(0,13);X.fill();X.restore();
 // ---------- Grafik-Ebene
 // Gedankenblase Totenkopf
 const th=back(seg(t,2.35,2.6))*(1-seg(t,3.95,4.1));if(th>.01){X.save();X.translate(420,470);X.scale(th*1.5,th*1.5);for(const[a,b,c]of[[40,150,13],[14,118,20]])ell(a,b,c,c,{f:'#fff',w:8});poly([[-130,10],[-140,-60],[-70,-104],[0,-116],[78,-104],[142,-52],[128,24],[70,76],[-10,88],[-88,66]],{f:'#fff',w:10});ell(0,-26,48,44,{f:'#fff',w:9});rect(-24,8,48,30,{f:'#fff',w:8});ell(-18,-22,13,15,{f:INK,s:null});ell(18,-22,13,15,{f:INK,s:null});for(const q of[-8,8])poly([[q,14],[q,36]],{c:false,w:5});X.restore()}
 // Weitblick: Tiefenlineal, Uhr, Pfeil auf die Luftblase
 const wd=seg(t,4.75,5.1)*(1-seg(t,7.35,7.6));if(wd>0){X.save();X.globalAlpha=wd;const hrs=Math.round(60*eo(seg(t,4.4,5.5)));X.font='170px F';X.textAlign='center';X.lineJoin='round';X.strokeStyle=INK;X.lineWidth=30;X.strokeText(hrs+' STD.',540,360);X.fillStyle='#ffcf33';X.fillText(hrs+' STD.',540,360);
  const L=eo(seg(t,5.0,5.7));const ys=(H*.44+(985-cy)*z-470);poly([[96,470],[96,470+ys*L]],{c:false,w:11,s:'#fff',sm:false});for(let i=0;i<=6;i++)if(i/6<=L)poly([[96,470+i*ys/6],[i%3?122:142,470+i*ys/6]],{c:false,w:9,s:'#fff',sm:false});X.font='88px F';X.textAlign='left';X.lineWidth=22;X.strokeStyle=INK;if(L>.95){X.strokeText('30 m',84,565+ys);X.fillStyle='#fff';X.fillText('30 m',84,565+ys)}
  const pr=back(seg(t,5.95,6.2)),px=W/2+(270-cx)*z,py=H*.44+(-250-cy)*z;if(pr>0){X.save();X.translate(px,py);X.scale(pr,pr);ell(0,0,112+5*Math.sin(t*9),88+4*Math.sin(t*9),{s:'#ffcf33',w:14,j:3});poly([[190,-215],[165,-140],[96,-88]],{c:false,s:'#ffcf33',w:16});poly([[92,-134],[90,-82],[142,-84]],{c:false,s:'#ffcf33',w:16,sm:false});X.font='92px F';X.textAlign='center';X.lineWidth=24;X.strokeStyle=INK;X.strokeText('LUFT!',185,-238);X.fillStyle='#ffcf33';X.fillText('LUFT!',185,-238);X.restore()}X.restore()}
 // Treffer
 if(after&&u<.55){const e=1-u/.55,hx=W/2+(handP[0]-30-cx)*z,hy=H*.44+(handP[1]-cy)*z;X.save();X.translate(hx,hy);X.globalAlpha=e;for(let i=0;i<18;i++){const a=i/18*TAU+J(i,.05),r0=lerp(230,420,eo(u/.55)),r1=r0+lerp(420,160,u/.55);X.beginPath();X.moveTo(Math.cos(a-.035)*r0,Math.sin(a-.035)*r0);X.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);X.lineTo(Math.cos(a+.035)*r0,Math.sin(a+.035)*r0);X.fillStyle=i%2?'#ffcf33':'#fff';X.fill()}X.restore();if(u<.07){X.fillStyle='rgba(255,255,255,.8)';X.fillRect(0,0,W,H)}}
 // Spannung: Raender ziehen zu vor dem Griff
 const tn=ss(seg(t,8.8,G))*(t<G?1:0);g=X.createRadialGradient(W/2,H*.44,lerp(900,420,tn),W/2,H*.44,1250);g.addColorStop(0,'rgba(0,6,14,0)');g.addColorStop(1,`rgba(0,6,14,${lerp(.55,.92,tn)})`);X.fillStyle=g;X.fillRect(0,0,W,H);
 caption(t);
 // Schleife: Blende schliesst sich um die Haende, das naechste Bild ist wieder die Hand im Dunkeln
 const ir=ei(seg(t,16.3,16.78));if(ir>0){const hx=W/2+(handP[0]-cx)*z,hy=H*.44+(handP[1]-cy)*z;X.fillStyle='#06141c';X.beginPath();X.rect(-9,-9,W+18,H+18);X.arc(hx,hy,Math.max(0,lerp(1750,0,ir)),0,TAU,true);X.fill()}};
document.fonts.load('40px F').then(()=>{window.READY=true});
