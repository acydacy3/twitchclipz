// Langvideo 16:9. Wird nach serie.js und vor den Folgen geladen und ersetzt nur Panel, Wand, Boden, Leiste und Bildlauf durch breite Fassungen. Szenen, serie.js und folgeganz bleiben unveraendert.
// Seiten: Reihen untereinander werden Spalten nebeneinander (x und y der Panelform getauscht). Vollbilder: echte breite Zeichnung, V = [Mitte x, Mitte y, Massstab] je Szene
const LX=40,RX=1880,UY=925,V={},SZENE=[];let JT=0,JZ=0;
const mitL=t=>t>=L[5]-.04&&t<L[23]-.04,oben=t=>mitL(t)?122:44;
for(const c of[X,A])for(const k of['fillRect','rect']){const alt=c[k].bind(c);c[k]=(x,y,w,h)=>x<=0&&x+w>=1080?alt(x-1300,y-(y<=0?900:0),w+2600,h+1800):alt(x,y,w,h)}
const wand0=wand;wand=(c,F,x0,y0,x1,y1,g,sd)=>x0<=0&&x1>=1080?wand0(c,F,Math.max(-900,x0-5*(g||170)),y0,Math.min(2100,x1+5*(g||170)),y1,g,sd):wand0(c,F,x0,y0,x1,y1,g,sd);
const boden0=boden;boden=(c,h,d=[],o={})=>boden0(c,h,d,{...o,x0:Math.min(-900,o.x0??0),x1:Math.max(2000,o.x1??0)});
// Panelform hoch -> quer
function lege(p,t){const y0=mitL(t)?240:110,o=oben(t),ys=p.map(q=>q[1]),xs=p.map(q=>q[0]),hoch=Math.max(...ys)-Math.min(...ys)>.8*(1376-y0),fx=(v,a,b)=>LX+(v-a)/(b-a)*(RX-LX),fy=(v,a,b)=>o+(v-a)/(b-a)*(UY-o);
 return{direkt:hoch,q:hoch?p.map(q=>[fx(q[0],50,1030),fy(q[1],y0,1376)]):[p[0],p[3],p[2],p[1]].map(q=>[fx(q[1],y0,1376),fy(q[0],50,1030)])}}
const mass=p=>{const n=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]),h=Math.hypot(p[3][0]-p[0][0],p[3][1]-p[0][1]);return[n,h]};
const ENG_={3:.15,8:.10,10:.13,13:.04,16:.12,17:.12};                           // je Szene: 0 = alles zeigen, 1 = Flaeche fuellen, sonst .28
pan=(p,t,t0,von,fn,rand=PA)=>{if(t<t0)return;const u=back(clamp((t-t0)/.17)),{q,direkt}=lege(p,JT),ma=ENG_[JZ+1]??.28,a=mass(p),b=mass(q),k=Math.min(b[0]/a[0],b[1]/a[1]),v=Math.max(b[0]/a[0],b[1]/a[1]),s=k*Math.pow(v/k,ma),m=mitte(p),n=mitte(q),w=direkt?[von[0]*1.75,von[1]*.8]:[von[1]*1.6,von[0]*.85];
 X.save();X.setTransform(1,0,0,1,w[0]*(1-u),w[1]*(1-u));P(X,q,K,rand,22);X.save();weg(X,q);X.clip();X.translate(...n);X.scale(s,s);X.translate(-m[0],-m[1]);fn(X);X.restore();P(X,q,null,K,8);X.restore()};
const leisteH=leiste;leiste=(t,k,o)=>{X.save();X.setTransform(.60,0,0,.60,960-540*.60,-22);leisteH(t,k,o);X.restore()};const leisteQ=leiste,lautQ=laut;      // folgeganz schaltet beide fuer die Folgen stumm
// Ein Teil derselben Szene in einem Rechteck der Seite: r = [x,y,b,h], (cx,cy) der Szene liegt in der Mitte
const teil=(r,cx,cy,s,fn,rahmen=1)=>{const[x,y,b,h]=r,q=[[x,y+8],[x+b,y],[x+b,y+h-6],[x,y+h]];X.save();X.setTransform(1,0,0,1,0,0);if(rahmen)P(X,q,K,PA,22);X.save();weg(X,q);X.clip();X.translate(x+b/2,y+h/2);X.scale(s,s);X.translate(-cx,-cy);fn();X.restore();if(rahmen)P(X,q,null,K,8);X.restore()};
const voll=v=>X.setTransform(v[2],0,0,v[2],960-v[0]*v[2],535-v[1]*v[2]);
starte=SZ=>{SZENE.push(...SZ);window.render=t=>{tw=Math.floor(t*10);const rein=()=>{X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.setLineDash([])};rein();X.filter='none';const z=zeile(t);JT=t;JZ=z;voll((typeof V[z+1]=='function'?V[z+1](t):V[z+1])||[540,755,.90]);SZENE[z](t);rein();X.setTransform(.60,0,0,.60,960-540*.60,1002-1470*.60);unter(t);rein();X.globalCompositeOperation='multiply';X.drawImage(fas,0,0);rein()};window.READY=false;document.fonts.load('40px F').then(()=>{window.READY=true})};
