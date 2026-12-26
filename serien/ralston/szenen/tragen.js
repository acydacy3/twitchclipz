// Kind heben und auf dem linken Arm tragen (Folge 6 und 7). Aron immer mit sp:1, damit l... wirklich links ist.
import*as K from'./welt.js';
import{tex}from'../../../studio/stile/ps2.js';
const{T3,v,PI}=K;
export const KS=.53,GEL='binde';
const SK=.78;
// Punkt im Koerper der Figur o -> Welt und zurueck
export const welt=(o,l)=>v(l[0]*(o.sp?-1:1),l[1],l[2]).multiplyScalar(SK*(o.s||1)).applyEuler(new T3.Euler(...(o.r||[0,0,0]))).add(v(...o.p));
export const lokal=(o,w)=>{const a=v(...(w.isVector3?w.toArray():w)).sub(v(...o.p)).applyQuaternion(new T3.Quaternion().setFromEuler(new T3.Euler(...(o.r||[0,0,0]))).invert()).multiplyScalar(1/(SK*(o.s||1)));return[a.x*(o.sp?-1:1),a.y,a.z]};
// Ellbogen zwischen Schulter S und Handgelenk H, zeigt Richtung P
export const ik3=(S,H,P,a=.36,b=.34)=>{const s=v(...S),h=v(...H),d=h.clone().sub(s),L=Math.max(.05,Math.min(d.length(),a+b-.004));d.normalize();const x=(a*a-b*b+L*L)/(2*L),y=Math.sqrt(Math.max(0,a*a-x*x)),p=v(...P);p.addScaledVector(d,-p.dot(d)).normalize();return s.addScaledVector(d,x).addScaledVector(p,y).toArray()};
export const SL=[-.285,.62,0],SR=[.285,.62,0];
export const armL=(H,P=[-1,-.6,-.2],o={})=>({lE:ik3(SL,H,P),lH:H,...o}),armR=(H,P=[1,-.6,-.2],o={})=>({rE:ik3(SR,H,P),rH:H,...o});
export const STEH={lE:[-.42,.3,.03],lH:[-.42,-.02,.14],rE:[.42,.3,.03],rH:[.42,-.02,.14],lK:[-.13,-.5,.04],lF:[-.13,-.95,0],rK:[.13,-.5,.04],rF:[.13,-.95,0],c:.25,kopf:[0,0,0]};
export const KNIE={...STEH,lK:[-.17,-.06,.38],lF:[-.17,-.44,.34],rK:[.14,-.42,.12],rF:[.14,-.42,-.34],rfr:1.1};
export const HOCK={...STEH,lK:[-.2,-.05,.42],lF:[-.17,-.45,.22],rK:[.2,-.05,.42],rF:[.17,-.45,.22]};
export const mp=(a,b,u)=>{const q={...b},w=ss(clamp(u));for(const k in b){const x=a[k]??STEH[k],y=b[k];if(Array.isArray(y)&&Array.isArray(x))q[k]=y.map((n,i)=>lerp(x[i],n,w));else if(typeof y=='number')q[k]=lerp(x??0,y,w)}for(const k in a)if(!(k in b))q[k]=typeof a[k]=='number'?a[k]*(1-w):a[k];return q};
export const lauf=(t,s=13)=>{const g=K.geh(t,s),a=Math.sin(t*s);return{...g,lE:[-.42,.34,-.12-.16*a],lH:[-.36,.30,.12-.34*a],rE:[.42,.34,-.12+.16*a],rH:[.36,.30,.12+.34*a],lF:[-.13,-.90+.22*Math.max(0,Math.cos(t*s)),.42*a-.03],rF:[.13,-.90+.22*Math.max(0,-Math.cos(t*s)),-.42*a-.03],c:.7,kopf:[-.12,.05*a,.05*a]}};
// Sitz auf dem Arm: Knie vorn, nahe Hand auf Arons Schulter
export const SITZK=t=>({lK:[-.15,.02,.42],lF:[-.15,-.40,.40+.04*Math.sin(t*3)],rK:[.15,.02,.42],rF:[.15,-.40,.40-.04*Math.sin(t*3)],...armL([-.40,.50,-.22],[-1,-.3,-.2]),...armR([.40,.10,.30]),c:.35,kopf:[.05,-.15,.05+.03*Math.sin(t*1.7)]});
const SITZORT=[-.475,.47,.13];
// Kind sitzt auf dem angewinkelten Unterarm, Hand greift von unten um die Schenkel
export const HALT={lE:[-.43,.25,-.06],lH:[-.47,.28,.27],lc:.95};
// o:{p,r(y),pose,f,fk,arm,dk} -> {aron,kind} fuer vision/tal/eigene Buehnen
export function traegt(t,o={}){const y=o.dy??.76,b=.006*Math.sin(t*2.2),p=[...(o.p||[0,y,0])];p[1]+=b;const a={sp:1,p,r:[0,o.ry||0,0],pose:{...STEH,...(o.pose||{}),...HALT,arm:o.arm||GEL,kopf:o.kopf||[0,.18,0]},f:o.f||froh(t),starr:o.starr},k=welt(a,SITZORT);return{aron:a,kind:o.ohne?null:{p:k.toArray(),r:[0,(o.ry||0)+(o.dk||0),0],s:KS,pose:{...SITZK(t),...(o.kpose||{})},f:o.fk||froh(t)}}}
// u 0..1: knien, zugreifen, aufstehen, auf die Schulter
export function hebt(t,u,o={}){const g=ss(clamp(u/.22)),h=ss(clamp((u-.26)/.36)),s=ss(clamp((u-.58)/.34)),Z=traegt(t,o),a={...Z.aron,p:[...Z.aron.p]};a.p[1]=lerp(.37,Z.aron.p[1],h);
 const st=[.24,.402,.40],br=[.27,.98,.37],zi=welt({...Z.aron,p:[0,Z.aron.p[1],0],r:[0,0,0]},SITZORT).toArray(),c=st.map((x,i)=>lerp(lerp(x,br[i],h),zi[i],s));c[2]+=.10*Math.sin(PI*s);c[1]+=.05*Math.sin(PI*s);
 const A0={...a,p:[0,a.p[1],0],r:[0,0,0]},gr=lokal(A0,[c[0]+.03,c[1]+.10,c[2]-.135]),frei=[-.52,.12,.42],H=gr.map((x,i)=>lerp(lerp(frei[i],x,g),HALT.lH[i],s));
 const E=ik3(SL,H,[-1,-.7,-.1]);a.pose={...mp(KNIE,STEH,h),arm:o.arm||GEL,lE:E.map((x,i)=>lerp(x,HALT.lE[i],s)),lH:H,lc:lerp(.2,1,g),kopf:[lerp(.30,0,h),lerp(.25,.18,h),0]};
 const k=v(...c).applyEuler(new T3.Euler(0,o.ry||0,0));k.x+=a.p[0];k.z+=a.p[2];return{aron:a,kind:{p:k.toArray(),r:[0,(o.ry||0)+(o.dk||0),0],s:KS,pose:mp({...STEH,...armL([-.5,.62,.2]),...armR([.5,.62,.2])},SITZK(t),Math.max(h*.8,s)),f:froh(t)}}}
// eigene weiche Wolke / Lichtfleck als Sprite
const T=tex(64,(x,n)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,n,n)});
export const fleck=(S,c,hell=0)=>{const s=new T3.Sprite(new T3.SpriteMaterial({map:T,color:c,transparent:true,depthWrite:false,fog:!hell,blending:hell?T3.AdditiveBlending:T3.NormalBlending}));s.visible=false;S.add(s);return s};
// Vision waermer: Gold statt Weiss
export const golden=B=>{B.g.material.color.set('#ff7426');B.g.material.opacity=.5;B.S.children.forEach(m=>{if(m.geometry?.type=='CircleGeometry')m.material.emissive.set('#6a4212')});B.S.background.set('#eaa04c');B.S.fog.color.set('#eaa04c')};
// Haar am Hinterkopf, sonst schaut das gemalte Gesicht hinten durch; dazu die Kappe etwas weiter
export const hinterkopf=(m,c)=>{const kg=m.kopf.h.geometry,kp=kg.attributes.position,uv=kg.attributes.uv;for(let i=0;i<kp.count;i++)if(kp.getZ(i)<-.03)uv.setXY(i,kp.getX(i)<0?.04:.96,.05);uv.needsUpdate=true;const g=new T3.SphereGeometry(.250,9,7,PI+.12,PI-.24,PI*.12,PI*.56),P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i);if(y<0){P.setX(i,P.getX(i)*(1+y*.75));P.setZ(i,P.getZ(i)*(1+y*.25))}}g.computeVertexNormals();const h=new T3.Mesh(g,new T3.MeshLambertMaterial({color:c,side:2}));h.scale.set(.93,1.2,1.06);m.kopf.add(h);m.kopf.children.forEach(q=>{if(q.rotation.x==-.06)q.scale.multiplyScalar(1.04)})};
export const froh=t=>t%2.7<.13?'sanft':'froh';
// rote Kappe fuer den Aron der Vision, damit man ihn wiedererkennt
export const kappe=m=>{const h=m.kopf,r=new T3.MeshLambertMaterial({color:'#b0342a'}),d=new T3.MeshLambertMaterial({color:'#7c211b'}),a=new T3.Mesh(new T3.SphereGeometry(.270,10,5,0,TAU,0,PI*.44),r),b=new T3.Mesh(new T3.BoxGeometry(.33,.028,.17),d);a.position.set(0,.05,-.012);a.rotation.x=-.06;a.scale.set(.93,1.12,1.02);b.position.set(0,.135,.275);b.rotation.x=.16;h.add(a,b)};
// Griffpunkt der linken Hand (Mitte der gekruemmten Finger) in Weltkoordinaten; setzt die Figur dafuer schon einmal
export const griff=(m,o,t)=>{K.setz(m,o,t);return m.P.lh.localToWorld(v(0,-.17,.052)).toArray()};
export const rufe=(t,a=1)=>armL([-.46+.16*a*Math.sin(t*8),1.22,.08],[-1,.1,0],{lc:.05});
