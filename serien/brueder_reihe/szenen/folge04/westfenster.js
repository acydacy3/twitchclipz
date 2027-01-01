// Haus im Westen mit offenem Fenster (Ziel des Seils) und warmem Zimmer dahinter, naher Turm mit dem Posten, sichtbares Stahlseil mit Knick unter der Last. Nur Folge 04.
// Die Haeuserzeile im Westen rueckt dafuer an die Mauer (VOR), damit das Seil kurz vor dem Fenster noch ueber der Grenze haengt. Front z=ZF, Fenster FX, FY0..FY1.
import{T3,V,add,box,cyl,PI,v3,hdr,mat,bas,setze,bildT,noise,Schein,Rohr}from'../gemeinsam/technik.js';
import{MA}from'../gemeinsam/mauer.js';import{Seil as Band}from'../gemeinsam/technik.js';
const{sin,cos,max,min,abs,pow}=Math;
export const VOR=7.5,ZF=-7.5,FX=.625,FY0=9.95,FY1=12.49,FB=.90;
// ---- Seil mit Last: Punkt auf dem Seil zur Stelle z. o={zP,dip,sag,los(schlaff 0..1)}
export const SA=v3(.36,20.62,50.6),SW=v3(FX,12.10,ZF),SE=v3(FX,11.95,-11.35);
export const last={zP:-4,dip:.45,sag:1.0,welle:null,frei:null};
const grade=z=>SA.clone().lerp(SW,(SA.z-z)/(SA.z-SW.z));
export const seilP=z=>{const L_=last;if(z<SW.z)return SW.clone().lerp(SE,(SW.z-z)/(SW.z-SE.z));if(L_.frei!=null){const a=grade(L_.frei);let p;if(z>=L_.frei)p=grade(z);else{const u=(L_.frei-z)/(L_.frei-SW.z);p=a.lerp(SW,u);p.y-=L_.sag*4*u*(1-u);if(L_.welle){const q=L_.welle(z);p.x+=q[0];p.y+=q[1]}if(z>44.85)p.y=max(p.y,18.36+(z-45.6)*.714)}return p}const P=grade(L_.zP);P.y-=L_.dip;let p;if(z>=L_.zP){const u=(SA.z-z)/(SA.z-L_.zP);p=SA.clone().lerp(P,u);p.y-=L_.sag*4*u*(1-u)}else p=P.clone().lerp(SW,(L_.zP-z)/(L_.zP-SW.z));if(L_.welle){const q=L_.welle(z);p.x+=q[0];p.y+=q[1]}return p};
const kT=bildT(32,64,(x,w,h)=>{x.fillStyle='#b9c4d4';x.fillRect(0,0,w,h);x.lineWidth=5;for(let i=-3;i<6;i++){x.strokeStyle=i%2?'#5f6b80':'#eef4ff';x.beginPath();x.moveTo(0,i*16);x.lineTo(w,i*16+32);x.stroke()}},1,1);kT.repeat.set(1,150);
const rohr=Rohr(MA,mat(kT,1.5,{emissive:'#4a5670',emissiveIntensity:.5}),60,7,0),band=Band(MA,110,hdr('#cfdcee',1.2));rohr.castShadow=false;rohr.material&&(rohr.material.emissiveMap=null);
// an(nah,dick,za,zb): rundes Seil von za bis zb, davor und dahinter nur ein feines Band (Standard: 9 m hinter der Last bis ins Zimmer)
export const kabel={an(nah=1,dick=.0135,za,zb){za=za??min(SA.z,last.zP+9);zb=zb??SE.z;const vorn=za<SA.z-.1,hin=!vorn&&zb>SE.z+.1;band.visible=!nah||vorn||hin;if(band.visible)band.lege(s=>seilP(!nah?lerp(SA.z,SE.z,s):vorn?lerp(SA.z,za,s):lerp(zb,SE.z,s)),.010,1.9);rohr.visible=!!nah;if(nah){const q=[],zp=last.zP;for(let i=0;i<60;i++){const z=zp<za&&zp>zb&&za-zp>2&&zp-zb>2?(i<30?lerp(za,zp,i/30):lerp(zp,zb,(i-30)/29)):lerp(za,zb,i/59);q.push([seilP(z),dick,dick])}rohr.lege(q)}},aus(){rohr.visible=band.visible=false}};
// ---- Haus: Fassade mit Loch, Zimmer
export const WF=new T3.Group();MA.add(WF);
{const S=MA,alt=S.west.children.find(m=>m.geometry?.parameters?.width==16&&m.geometry.parameters.height==14.6),am=alt.material;
 alt.scale.z=.6;alt.position.z=-22;
 const nt=t=>{const c=t.clone();c.needsUpdate=true;c.repeat.set(1,1);return c},fm=mat(nt(am.map),.4,{color:'#ffe6c8',emissive:'#ffffff',emissiveMap:nt(am.emissiveMap),emissiveIntensity:1.5});
 const s=new T3.Shape();[[-9,0],[7,0],[7,14.6],[-9,14.6]].forEach((q,i)=>s[i?'lineTo':'moveTo'](...q));const l=new T3.Path();[[FX-FB,FY0],[FX-FB,FY1],[FX+FB,FY1],[FX+FB,FY0]].forEach((q,i)=>l[i?'lineTo':'moveTo'](...q));l.closePath();s.holes.push(l);const g=new T3.ShapeGeometry(s),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+9)/11,p.getY(i)/13);setze(WF,g,fm,[0,0,ZF],[0,0,0],undefined,0);
 for(const x of[-8.9,6.9])setze(WF,box(.2,14.6,4.2),mat('#8a6a4c',.5),[x,7.3,ZF-2.1]);
 const ho=mat('#f1e6d0',1.1),hd=mat('#c9b48e',.9);for(const k of[-1,1])setze(WF,box(.13,FY1-FY0,.34),ho,[FX+k*(FB-.065),(FY0+FY1)/2,ZF-.06]);setze(WF,box(2*FB,.13,.34),ho,[FX,FY1-.065,ZF-.06]);setze(WF,box(2*FB+.30,.11,.52),ho,[FX,FY0-.02,ZF+.02]);
 // Fluegel stehen nach innen offen
 for(const k of[-1,1]){const f=new T3.Group();f.position.set(FX+k*(FB-.14),FY0+.06,ZF-.20);f.rotation.y=k*2.05;WF.add(f);const b=.74,h=FY1-FY0-.20,x=-k*b/2;for(const y of[.04,h*.62,h-.04])setze(f,box(b,.07,.05),ho,[x,y,0]);for(const q of[-b/2+.035,b/2-.035])setze(f,box(.07,h,.05),ho,[x+q,h/2,0]);add(f,new T3.PlaneGeometry(b,h),bas('#a8c8ee',{transparent:true,opacity:.13,side:2,depthWrite:false}),[x,h/2,0])}
 // Zimmer
 const X0=-2.3,X1=3.5,Y0=9.84,Y1=12.95,Z1=-11.45,wt=bildT(128,128,(x,w,h)=>{x.fillStyle='#d8a866';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){x.fillStyle='rgba(150,84,40,.28)';x.fillRect(i*32,0,12,h);x.fillStyle='rgba(255,236,190,.5)';for(let j=0;j<4;j++){x.beginPath();x.arc(i*32+22,j*32+16,4.5,0,7);x.fill()}}noise(x,w,.10,4,2)},5,3),wm=mat(wt,.5,{side:2,emissive:'#c8823c',emissiveIntensity:.62});
 setze(WF,new T3.PlaneGeometry(X1-X0,Y1-Y0),wm,[(X0+X1)/2,(Y0+Y1)/2,Z1],[0,0,0],undefined,0);for(const[x,r]of[[X0,PI/2],[X1,-PI/2]])setze(WF,new T3.PlaneGeometry(ZF-Z1,Y1-Y0),wm,[x,(Y0+Y1)/2,(ZF+Z1)/2],[0,r,0],undefined,0);
 const bd=bildT(128,128,(x,w,h)=>{x.fillStyle='#8a5a34';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle='rgba(40,20,8,.55)';x.fillRect(i*16,0,2,h);x.fillStyle=`rgba(255,210,150,${.06+.12*hash(i)})`;x.fillRect(i*16+2,0,13,h)}},3,2);setze(WF,new T3.PlaneGeometry(X1-X0,ZF-Z1),mat(bd,.6),[(X0+X1)/2,Y0,(ZF+Z1)/2],[-PI/2,0,0],undefined,0);setze(WF,new T3.PlaneGeometry(X1-X0,ZF-Z1),mat('#e2cba0',.5,{side:2}),[(X0+X1)/2,Y1,(ZF+Z1)/2],[PI/2,0,0],undefined,0);
 setze(WF,new T3.PlaneGeometry(2.6,1.9),mat('#a8402e',.7),[FX,Y0+.015,-9.4],[-PI/2,0,0],undefined,0);
 // hinteres Fenster, dort laeuft das Seil weiter
 setze(WF,box(1.25,1.45,.08),ho,[FX,11.75,Z1+.03]);add(WF,box(1.05,1.25,.03),bas('#1c2c5c'),[FX,11.75,Z1+.08]);setze(WF,box(.05,1.25,.05),ho,[FX-.25,11.75,Z1+.10]);
 setze(WF,box(1.0,1.95,.5),mat('#6e4426',.9),[-1.55,Y0+.975,Z1+.30]);for(const x of[-.24,.24])setze(WF,box(.44,1.75,.03),mat('#87552f',1),[-1.55+x,Y0+.98,Z1+.56]);
 const la=new T3.Group();la.position.set(2.75,Y0,-10.5);WF.add(la);setze(la,cyl(.02,.02,1.55,7),mat('#3a2a1c'),[0,.78,0]);setze(la,cyl(.17,.19,.04,14),mat('#3a2a1c'),[0,.02,0]);add(la,cyl(.17,.29,.34,16,1),bas(hdr('#ffd48a',1.7),{side:2}),[0,1.62,0]);Schein(la,hdr('#ffb45a',1.0),[0,1.60,.1],2.0,.6);
 setze(WF,box(.72,.54,.04),mat('#c79a4a',1.2),[2.35,11.75,Z1+.03]);add(WF,box(.60,.42,.03),bas('#7fa9a0'),[2.35,11.75,Z1+.05]);
 // Laternen der Strasse zwischen Mauer und neue Front schieben, Baeume bleiben
 S.west.children.forEach(m=>{if(abs(m.position.z+5)<.01&&m.position.y<5)m.position.z=-11.6})}
// ---- Turm
export const TU=MA.turm,TP=v3(-9.2,0,5.6),TR_=Math.atan2(FX-TP.x,-4-TP.z),TB=9.86;
TU.position.copy(TP);TU.rotation.y=TR_;TU.updateMatrixWorld(true);{const q=v3(TP.x+1.3,12.1,TP.z+1.5),l=TU.worldToLocal(q.clone());MA.such.q.copy(q);TU.la.position.copy(l);TU.children.forEach(m=>{const g=m.geometry?.parameters;if(g?.radiusTop==.30&&g.height==.45){m.position.copy(l);m.rotation.set(0,0,0);m.rotation.set(PI/2,0,-Math.atan2(5.2,8)+TR_,'YXZ')}})}
TU.children.forEach(m=>{if(m.material?.transparent&&m.isMesh)m.visible=false});
export const turmP=(x,y,z)=>TU.localToWorld(v3(x,y,z));
{const T=TU,wa=mat('#7c8a72',.6),hz=mat('#7a5836',.9);setze(T,box(2.9,.06,2.9),mat('#5a4c3a',.5),[0,TB-.03,0]);setze(T,box(2.9,.10,2.9),mat('#8a927e',.5),[0,11.50,0]);
 setze(T,box(3.0,1.25,.05),wa,[0,10.9,-1.46]);add(T,box(.9,.62,.03),bas('#16244c'),[.72,11.0,-1.42]);setze(T,box(1.0,.05,.06),hz,[.72,10.66,-1.41]);setze(T,box(1.0,.05,.06),hz,[.72,11.34,-1.41]);
 setze(T,box(.46,.62,.05),hz,[0,TB+.78,-.26]);setze(T,box(.48,.05,.46),hz,[0,TB+.42,-.02]);
 setze(T,box(.60,.04,.40),hz,[-.95,10.42,.55]);setze(T,cyl(.045,.05,.24,10),mat('#b8402e',1.3),[-.90,10.56,.55]);setze(T,cyl(.03,.03,.05,10),mat('#d8dee6',1.3),[-.90,10.70,.55]);
 T.lam=add(T,new T3.SphereGeometry(.055,10,8),bas(hdr('#ffd48a',3)),[.55,11.38,.2]);T.lsch=Schein(T,hdr('#ffc070',1),[.55,11.36,.25],1.0,.6);setze(T,box(3.18,.03,3.18),mat('#5d4630',.5),[0,10.31,0]);setze(T,box(3.25,.06,.10),mat('#8e96a6',1.0),[0,10.33,1.58])}
