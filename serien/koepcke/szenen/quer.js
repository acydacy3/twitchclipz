// Querformat 1920x1080. Nach serie.js laden. Szenen bleiben in Seitenkoordinaten (Hochformat 1080x1920);
// hier wird jedes Panel fuers breite Bild neu gesetzt: ganze Seite = Vollbild, oben/unten = links/rechts nebeneinander.
const GS=.76,GX=960-540*GS,GY=540-845*GS,qx=(v,w)=>v/w*2620-770;
let IN=0,ERST=false,ZWEI=0;
const grund=()=>X.setTransform(GS,0,0,GS,GX,GY),QT=(x,y)=>{const q=ZWEI?um(x,y):[x,y,1];X.translate(q[0],q[1]);X.scale(q[2],q[2])};
// Bildlage eines Panels: Vieleck im Bild, Inhaltsmitte auf der Seite, Mitte im Bild, Massstab
const LM=[520,560,.92],RM=[1412,560,.92];
const lage=p=>{const x=p.map(q=>q[0]),y=p.map(q=>q[1]),x0=Math.min(...x),x1=Math.max(...x),y0=Math.min(...y),y1=Math.max(...y),br=x1-x0,ho=y1-y0;
 if(br>=1080&&ho>=1900)return{f:[[0,0],[1920,0],[1920,1080],[0,1080]],c:[540,845],m:[960,540],s:GS,voll:1};
 const L=[[36,34],[996,34],[912,1046],[36,1046]],R=[[1026,34],[1884,34],[1884,1046],[942,1046]];
 if(ho>1250){const k=v=>36+(v-50)*1848/980,f=p.map(q=>[k(q[0]),q[1]<800?34:1046]);return{f,c:[(x0+x1)/2,845],m:[(k(x0)+k(x1))/2,540],s:GS}}
 if(br>=900){if(y0<700){const k=clamp((1560-y1)/660);return{f:[[36,34],[lerp(1884,996,k),34],[lerp(1884,912,k),1046],[36,1046]],c:[540,490],m:[lerp(960,LM[0],k),lerp(540,LM[1],k)],s:lerp(.80,LM[2],k),z:k>.5}}return{f:R,c:[540,1235],m:[RM[0],RM[1]],s:RM[2],z:1}}
 if(y0<700)return{f:[[1330,70],[1850,70],[1850,640],[1370,680]],c:[(x0+x1)/2,(y0+y1)/2],m:[1595,365],s:.98};
 // untere Haelfte geteilt: rechts oben und rechts unten; ein allein stehendes linkes Teil wird von rechts zusammengeschoben
 const k=clamp((1030-x1)/480);if(x0<200)return{f:[[1026,34],[1884,34],[1884,lerp(1046,505,k)],[lerp(942,984,k),lerp(1046,535,k)]],c:[(x0+x1)/2,1215],m:[1434,lerp(560,300,k)],s:lerp(.92,.80,k),z:1};
 return{f:[[981,565],[1884,535],[1884,1046],[942,1046]],c:[(x0+x1)/2,1235],m:[1420,790],s:.72,z:1}};
panel=function(p,t,t0,from,fn,w=14){if(t<t0)return;const u=t0<0?1:back(clamp((t-t0)/.17)),q=lage(p),V=(c,o=0)=>{c.beginPath();q.f.forEach((a,i)=>i?c.lineTo(a[0]+o,a[1]+o):c.moveTo(a[0]+o,a[1]+o));c.closePath()};
 if(q.z)ZWEI=1;X.save();X.setTransform(1,0,0,1,from[0]*1.6*(1-u),from[1]*.8*(1-u));if(!q.voll){X.fillStyle='rgba(0,0,0,.30)';V(X,13);X.fill()}X.save();V(X);X.clip();X.translate(...q.m);X.scale(q.s,q.s);X.translate(-q.c[0],-q.c[1]);IN++;ERST=true;fn(X);IN--;X.restore();
 if(!q.voll){V(X);X.strokeStyle=K;X.lineWidth=w;X.lineJoin='round';X.stroke()}X.restore()};
// Flaechen von Rand zu Rand: seitlich verlaengern; die erste in einem Panel ist der Hintergrund und deckt alles
const fr=X.fillRect.bind(X);X.fillRect=(x,y,w,h)=>{if(x<=0&&x+w>=1080&&w>=1080){let a=y,b=y+h;if(ERST||y<=0)a=Math.min(a,-1600);if(ERST||b>=1500)b=Math.max(b,3400);ERST=false;fr(-2600,a,6300,b-a)}else fr(x,y,w,h)};
wald=(w0=>(A,p,t,R=1500,g=250)=>w0(A,p,t,R*1.35,g))(wald);
// Schrift ueber den Panels: im Zweierbild wandert sie mit ihrem Panel
const um=(x,y)=>{const[c,m]=y<900?[[540,490],LM]:[[540,1235],RM];return[(m[0]+(x-c[0])*m[2]-GX)/GS,(m[1]+(y-c[1])*m[2]-GY)/GS,m[2]/GS]};
laut=(l0=>(c,s,x,y,z,f,r,u,k)=>{if(f=='#fff')f=YL;if(!IN&&ZWEI){const q=um(x,y);x=q[0];y=q[1];z*=q[2]}l0(c,s,x,y,z,f,r,u,k)})(laut);
kasten=(k0=>(c,s,x,y,z,t,t0,o={})=>{if(!IN&&o.al!='c'){x-=690;y-=10}k0(c,s,x,y,z,t,t0,o)})(kasten);
// Kabine: weitere Fenster und Sitze links und rechts
const kabx=(c,t,h,sitz)=>{for(const x of[-560,-130,1330,1800])fenster(c,x,560,1.15,t+x,h);for(const x of[-620,-160,1210,1660])sitz(c,x,975,.95)};
// Ablauf. TEIL[i]=[Funktion] je Skriptzeile, KAP={Zeile:Kapitelname}
const starteQuer=(SZ,KAP)=>{window.DUR=ENDE;window.SIG=SIG;const ruf=(i,t)=>{ZWEI=0;grund();SZ[i](t)};
 window.render=t=>{tw=Math.floor(t*10);X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-over';X.globalAlpha=1;let i=0;while(i<L.length-1&&t>=L[i+1]-.06)i++;
 if(i&&t<L[i]+.19){ruf(i-1,L[i]-.07);LEER=true}ruf(i,Math.max(t,L[i]));LEER=false;grund();X.globalAlpha=1;IN=1;ZWEI=0;
 const q=UT.filter(u=>t>=u[0]&&t<u[2]).pop();if(q&&!q[1].startsWith('„'))kasten(X,q[1],540,1445,106,t,q[0]-.06,{al:'c',f:q[3]?YL:'#fff',rot:q[3]?-.02:0});
 for(const k in KAP){const a=L[k],e=a+2.6;if(t>=a+.1&&t<e){X.save();X.translate(1560,205);X.rotate(.025);const u=back(clamp((t-a-.1)/.16))*(1-ei(clamp((t-e+.2)/.2)));X.scale(u,u);X.font='78px F';const w=X.measureText(KAP[k]).width+70;X.translate(-w/2+190,0);fr(0,0,0,0);X.fillStyle=K;fr(-w/2+10,-46,w,112);X.fillStyle=RD;fr(-w/2,-56,w,112);X.strokeStyle=K;X.lineWidth=9;X.strokeRect(-w/2,-56,w,112);X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.fillText(KAP[k],0,4);X.textBaseline='alphabetic';X.restore()}}
 IN=0;X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='multiply';X.fillStyle='#fff6e2';fr(0,0,BW,BH);X.drawImage(fas,0,0);X.globalCompositeOperation='source-over'}};
