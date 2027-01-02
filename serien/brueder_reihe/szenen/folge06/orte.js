// Nur Folge 06: Park in Ost-Berlin (kalt), Fussballfeld, Wiese am Reichstag (morgen), Gebuesch, Baumreihe, fliegendes Laub, Bierkruege, Mauerstueck zum Kippen.
// Flugzeuge mit Tarnfarbe und roten Sternen, Piloten in Armeemaenteln: fuer den 26. Mai belegt (serien/brueder/STILTEST.md).
import{T3,add,box,cyl,PI,v3,hdr,mat,bas,setze,bildT,noise,Schein,himmel}from'../gemeinsam/technik.js';
import{WI,PK}from'../../../brueder/szenen/ps2/welt.js';
import{WS}from'../gemeinsam/wiese.js';
import{MA,baum,busch,laub,blattT}from'../gemeinsam/mauer.js';
const{sin,cos,max,min,abs}=Math;
export{WI,PK};
WI.children.forEach(m=>{if(m.geometry?.type=='SphereGeometry'&&m.scale.x==6)m.visible=false});
for(let i=0;i<30;i++){const a=i/30*TAU+.1*vn(i*3),r=32+14*hash(i+2);if(cos(a)<-.75)continue;baum(WI,sin(a)*r,cos(a)*r,8+6*hash(i+5),'#24483c')}
const fern=WI.children.filter(q=>q.type=='Group'&&q.position.z<-40&&q.position.z>-60);
for(const[x,z,r,h]of[[-7,-15,1.6,1.7],[9.5,-17,1.9,1.9],[-12.5,-22,2.2,2.2],[13,-25,2.2,2.2]])busch(WI,x,z,r,h,260,1);
export const BS=[[1.25,1.9],[1.15,1.6],[1.0,1.2]].map(([r,h],i)=>busch(WI,i*.01,i*.01,r,h,300,1.35));
export const BA=[...Array(9)].map((_,i)=>baum(WI,(i-4)*3.3+.6*vn(i*3),-30-1.6*hash(i+3),7.2+1.0*hash(i*5),'#2c5a46'));
export const TOR=WS.tor,RT=WS.reichstag;WI.add(TOR,RT);RT.scale.setScalar(.52);RT.position.set(0,0,-52);
const nachts=WI.him.children;
export const park=w=>{const S=WI;for(const q of[S.sitz,S.halm,S.f1,S.f2,TOR,RT,...BS,...BA,BL])q.visible=false;const mo=w=='morgen';nachts.forEach(q=>q.visible=!mo);fern.forEach(q=>q.visible=!mo||abs(q.position.x)>15);
 if(mo){himmel(S,'#3a3f9a','#c86a9a','#ffb070','#ffc860',1.1);S.fog.color.set('#c88a8a');S.fog.near=30;S.fog.far=190}else if(w=='feld'){himmel(S,'#0c1a50','#2c4a9c','#7a78c0','#ff9a5a',.7);S.fog.color.set('#3c4f88');S.fog.near=22;S.fog.far=140}else{himmel(S,'#081238','#1c3a80','#3a62b0','#4a6ab0',.1);S.fog.color.set('#264a7c');S.fog.near=18;S.fog.far=120}};
// ---- Zweig zum Wegschieben (wie Folge 05): Ursprung = Griffstelle, waechst nach +y
export const Zweig=(S,s=1)=>{const g=new T3.Group();S.add(g);setze(g,cyl(.007,.013,1.25,6),mat('#6a4a30',1.2),[0,.12,0]);for(let i=0;i<4;i++)setze(g,cyl(.004,.006,.30,5),mat('#6a4a30',1.2),[(i%2?1:-1)*.10,.18+i*.14,0],[0,0,(i%2?-1:1)*.9]);laub(g,30,(o,i)=>{const k=i%2?1:-1,y=.12+.62*hash(i+s);o.position.set(k*(.05+.20*hash(i+3)),y,.05*vn(i*2.3));o.rotation.set(vn(i)*.5,vn(i+9)*.6,hash(i)*6);o.scale.setScalar(.15+.10*hash(i+11))},1.3);return g};
// ---- fliegendes Laub: setz(punkt,s,staerke,richtung z) s = Sekunden seit dem Aufwirbeln
export const BL=new T3.Group();WI.add(BL);{const m=mat(blattT,1.3,{side:2,alphaTest:.5}),q=[...Array(46)].map(()=>{const p=new T3.Mesh(new T3.PlaneGeometry(.24,.24),m);BL.add(p);return p});BL.setz=(p,s,k=1,dz=0)=>{BL.visible=s>0;BL.position.set(...p);q.forEach((o,i)=>{const v=s-.25*hash(i+50);o.visible=v>0;const a=hash(i)*TAU,r=(.25+1.7*hash(i+4))*k*(1-Math.exp(-max(0,v)*2.6));o.position.set(cos(a)*r,(.2+1.5*hash(i+9))*k*(1-Math.exp(-max(0,v)*3))-.9*v*v*hash(i+2),sin(a)*r*.6+dz*v*(.4+hash(i+6)));o.rotation.set(v*(4+5*hash(i)),v*6*vn(i),i);o.scale.setScalar(.6+.7*hash(i+8))})}}
// ---- Bierkrug: Ursprung = Henkelmitte, Glas liegt in +x
export const Krug=()=>{const g=new T3.Group(),gl=mat('#dfeaf4',1.8,{transparent:true,opacity:.42});setze(g,cyl(.043,.040,.115,18),mat('#f2a628',1.7,{emissive:'#8a4a08',emissiveIntensity:.7}),[.073,-.005,0]);setze(g,cyl(.049,.046,.150,18),gl,[.073,.008,0]);for(let i=0;i<8;i++)setze(g,new T3.SphereGeometry(.021,8,6),mat('#fff6e2',1.3),[.073+.027*cos(i*TAU/8),.066,.027*sin(i*TAU/8)],[0,0,0],[1,.75,1]);setze(g,new T3.SphereGeometry(.030,10,6),mat('#fff6e2',1.3),[.073,.074,0],[0,0,0],[1,.6,1]);setze(g,new T3.TorusGeometry(.040,.0095,8,18,PI),mat('#eaf2fa',1.8),[.026,0,0],[0,0,PI/2],[1,1,1]);return g};
// ---- Mauer aus einzelnen Platten fuer das Schlussbild: kipp(winkel) legt die mittlere nach Osten um (+z)
export const PL=new T3.Group();MA.add(PL);PL.visible=false;{const bt=bildT(256,768,(x,w,h)=>{x.fillStyle='#b9bcc4';x.fillRect(0,0,w,h);noise(x,w,.16,4,3);for(let i=0;i<9;i++){x.fillStyle=`rgba(50,56,74,${.06+.10*hash(i)})`;x.fillRect(hash(i+3)*w,0,6+22*hash(i+5),h*(.3+.6*hash(i+8)))}x.fillStyle='rgba(20,24,40,.55)';x.fillRect(0,0,5,h);x.fillRect(w-5,0,5,h)},1,1),m=mat(bt,1),r=mat('#cfd2d8',1.3);const platte=(p,x)=>{setze(p,box(1.18,3.42,.16),m,[x,1.71,0]);setze(p,new T3.CylinderGeometry(.21,.21,1.18,14),r,[x,3.50,0],[0,0,PI/2])};for(let i=-9;i<=9;i++)if(i)platte(PL,i*1.2);const k=PL.k=new T3.Group();PL.add(k);platte(k,0);PL.kipp=a=>{k.position.z=.08;k.rotation.x=a};
 PL.gl=Schein(PL,hdr('#ffc870',1.5),[0,1.9,-2.2],6.5,.9);PL.st=[...Array(5)].map((_,i)=>{const g=new T3.PlaneGeometry(1,1);g.translate(0,-.5,0);const q=add(PL,g,bas(bildT(32,64,(x,w,h)=>{const l=x.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(255,210,130,.85)');l.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=l;x.fillRect(0,0,w,h)},1,1,0),{transparent:true,depthWrite:false,blending:T3.AdditiveBlending,side:2,fog:false}),[(i-2)*.24,.03,-.1],[-PI/2,0,0]);q.scale.set(.5,6,1);return q});
 const ma=MA.children.filter(q=>{const p=q.geometry?.parameters;return p&&((p.width==170&&p.height==3.5)||(p.height==170&&p.radiusTop==.22))});PL.an=v=>{PL.visible=v;ma.forEach(q=>q.visible=!v)}}
