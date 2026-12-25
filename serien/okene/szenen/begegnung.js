// Die Begegnung aus dem Stiltest (szenen/ps2), vom Nutzer als Massstab gesetzt: gleiche Figuren, gleiches Licht, gleiche Kamera.
// Eigene Zeitachse G=11.08 (Zugriff). hand(t) = Gang mit Luke, koch(t) = Koch taucht auf, treffen(u) = Taucher taucht vor ihm auf.
import{T3,V,gl,cam,L,col,add,box,cyl,bone,Hand,Head,pt,tex,wallT,woodT,hullT,SKN,SKD,SUI,GLO,YEL,DRK,MET,bubG,bubM}from'../../../studio/stile/ps2.js';
export const G=11.08;const HEMD=SKN;
// ---------- Buehne 1: Gang im Wrack (Decke = frueherer Boden) mit Luke, darueber die Luftblase
const S1=new T3.Scene();S1.background=new T3.Color('#041418');S1.fog=new T3.FogExp2('#062227',.20);
const amb=new T3.HemisphereLight('#86a09c','#1c2c30',1.1);S1.add(amb);const fil=new T3.DirectionalLight('#e6d3b0',.8);fil.position.set(1.2,2.0,3);S1.add(fil);
const vor=new T3.DirectionalLight('#cfe6dc',0);vor.position.set(-1.6,2.2,-4);S1.add(vor);
const w1=(a,b,pos,rot,rx,ry,m=wallT)=>{const t=m.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return add(S1,new T3.PlaneGeometry(a,b,8,8),L(t,{side:2}),pos,rot)};
w1(14,2.4,[-1.25,1.2,-5],[0,Math.PI/2,0],8,1.4);w1(14,2.4,[1.25,1.2,-5],[0,-Math.PI/2,0],8,1.4);w1(2.5,14,[0,0,-5],[-Math.PI/2,0,0],2,8);w1(2.5,2.4,[0,1.2,-11.5],[0,0,0],2,1.4);
w1(2.5,4.6,[0,2.4,.45],[Math.PI/2,0,0],2,3);w1(2.5,9,[0,2.4,-7.35],[Math.PI/2,0,0],2,6);w1(.75,1,[-.875,2.4,-2.35],[Math.PI/2,0,0],.6,.7);w1(.75,1,[.875,2.4,-2.35],[Math.PI/2,0,0],.6,.7);
for(const z of[-1.8,-5,-8,1])for(const x of[-1.17,1.17])add(S1,box(.12,2.4,.16),DRK,[x,1.2,z]);for(const x of[-.95,.95])add(S1,cyl(.05,.05,14,6),L(hullT),[x,2.22,-5],[Math.PI/2,0,0]);
for(const[a,b,c,d]of[[1.0,.10,0,-1.85],[1.0,.10,0,-2.87],[.1,1.1,-.5,-2.36],[.1,1.1,.5,-2.36]])add(S1,box(a,.12,b),YEL,[c,2.38,d]);add(S1,box(.4,.3,.3),woodT&&L(woodT),[-.8,.16,-3.6],[0,.5,0]);add(S1,cyl(.16,.16,.42,8),L(hullT),[.8,.18,-3.1],[1.5,0,.6]);
const spot=new T3.SpotLight('#fff0c4',26,14,.42,.55,1.3);S1.add(spot,spot.target);const cookL=new T3.PointLight('#ffb04a',0,4,1.4);cookL.position.set(0,2.9,-2.36);S1.add(cookL);
const mot=pt(S1,260,[2.4,2.3,9]);mot.position.set(0,1.2,-3.5);
// Koch-Arm aus der Luke
const cA=bone(S1,SKD,.075,.066),cA0=bone(S1,HEMD,.10,.09),cH=Hand(SKD,1);S1.add(cH);
// Taucher von hinten, kniet/schwebt
const D=new T3.Group();S1.add(D);const tor=add(D,cyl(.24,.19,.62,8),SUI,[0,0,0]);add(D,cyl(.12,.12,.62,8),YEL,[-.12,.05,.26]);add(D,cyl(.12,.12,.62,8),YEL,[.12,.05,.26]);add(D,cyl(.05,.12,.1,8),MET,[-.12,.41,.26]);add(D,cyl(.05,.12,.1,8),MET,[.12,.41,.26]);add(D,box(.5,.06,.16),DRK,[0,.12,.27]);add(D,box(.5,.06,.16),DRK,[0,-.12,.27]);
const dHd=new T3.Group();dHd.position.set(0,.56,-.02);D.add(dHd);const FD={flat:{eye:6,lx:0,ly:0,br:0,m:'f'},shock:{eye:9.5,lx:0,ly:0,br:1,m:'o',pu:.6}};const dF=Head('#c99472',FD,false);dF.scale.setScalar(.86);dF.rotation.y=Math.PI;dHd.add(dF);
const helm=add(dHd,new T3.SphereGeometry(.31,12,8,0,TAU,0,Math.PI*.42),YEL,[0,.03,.03]);add(dHd,cyl(.21,.25,.12,10),YEL,[0,-.29,.05]);add(dHd,new T3.SphereGeometry(.305,12,8,Math.PI*1.0,Math.PI,Math.PI*.3,Math.PI*.42),YEL,[0,.03,.04],[0,Math.PI,0]);for(const k of[-1,1])add(dHd,box(.05,.2,.16),DRK,[k*.29,-.02,0]);add(dHd,box(.3,.05,.06),DRK,[0,.14,-.27]);add(dHd,cyl(.06,.06,.16,6),MET,[.22,.27,-.08],[Math.PI/2,0,0]);add(dHd,cyl(.05,.05,.02,6),new T3.MeshBasicMaterial({color:'#fff6cf'}),[.22,.27,-.17],[Math.PI/2,0,0]);
for(const k of[-1,1]){add(D,cyl(.11,.09,.5,6),SUI,[k*.13,-.5,.14],[-.5,0,0]);add(D,cyl(.09,.07,.5,6),SUI,[k*.13,-.82,.45],[-1.1,0,0]);add(D,box(.2,.03,.5),DRK,[k*.13,-.95,.85],[.25,0,0])}
const rU=bone(D,SUI,.10,.08),rL=bone(D,SUI,.085,.07),dHn=Hand(GLO,1);D.add(dHn);const lU=bone(D,SUI,.10,.08),lL=bone(D,SUI,.085,.07),lHn=Hand(GLO,-1);D.add(lHn);
const cable=bone(D,col('#d9b227'),.025,.025,5);cable.set(new V(0,.2,.4),new V(.5,.7,5));
const bubs=[...Array(40).keys()].map(i=>add(S1,bubG,bubM));
// ---------- Buehne 3: Luftblase, Nahaufnahme Koch
const S3=new T3.Scene();S3.background=new T3.Color('#1a0f08');S3.fog=new T3.Fog('#241408',2.4,6);S3.add(new T3.HemisphereLight('#c98a4a','#1c4a52',1.0));const kl=new T3.PointLight('#ffc36a',9,7,1.4);kl.position.set(.9,1.3,1.5);S3.add(kl);const rl=new T3.PointLight('#3fd0d8',2.2,4,1.5);rl.position.set(-1.2,.0,.3);S3.add(rl);
{const w=wallT.clone();w.needsUpdate=true;w.repeat.set(5,3.3);add(S3,new T3.PlaneGeometry(6,4),L(w),[0,.8,-1.6]);add(S3,new T3.PlaneGeometry(6,4),L(w),[0,1.75,-.2],[Math.PI/2,0,0])}for(const[x,y,z]of[[-1,1.35,-.9],[1.05,1.2,-.7]]){add(S3,box(1.1,.08,.5),L(woodT),[x,y,z]);add(S3,box(.06,.5,.06),DRK,[x-.4,y+.25,z]);add(S3,box(.06,.5,.06),DRK,[x+.4,y+.25,z])}
const FC={o:{eye:10,lx:0,ly:.2,br:1,m:'o',pu:.8},ob:{blink:1,br:1,m:'o'},s:{eye:8.4,lx:0,ly:0,br:.8,m:'s'},sb:{blink:1,br:.8,m:'s'}},K3=new T3.Group();S3.add(K3);const kH=Head('#8f5836',FC,true);kH.position.y=.31;K3.add(kH);add(K3,cyl(.115,.13,.22,7),SKN,[0,.02,-.02]);add(K3,cyl(.17,.36,.22,8),HEMD,[0,-.12,-.03]);add(K3,cyl(.36,.32,.6,8),HEMD,[0,-.52,-.03]);
const wU=bone(S3,HEMD,.1,.085),wL=bone(S3,SKN,.07,.055),wH=Hand(SKN,1);S3.add(wH);
const waG=new T3.PlaneGeometry(6,5,26,22);const wa=add(S3,waG,new T3.MeshPhongMaterial({color:'#0f4654',transparent:true,opacity:.86,shininess:24,specular:'#3a2c1c',flatShading:true}),[0,0,.4],[-Math.PI/2,0,0]);const drops=[...Array(26).keys()].map(()=>add(S3,new T3.IcosahedronGeometry(.018,0),new T3.MeshBasicMaterial({color:'#bfeef0'})));
// ---------- Ablauf
const v=(a)=>new V(...a);let caS=0;
export function hand(t,o={}){D.parent!==S1&&S1.add(D);D.scale.setScalar(1);const u=t-G,af=u>=0,q=(o,d)=>{};const sw=af?0:.04*Math.sin(t*1.9);
 const hB=kf(t,[[0,[0,1.62,-2.36]],[G-.5,[0,1.62,-2.36]],[G-.14,[.03,1.70,-2.4],eio],[G,[.0,1.50,-2.16],ei],[13.6,[.0,1.52,-2.16]]]);const hp=v(hB);hp.x+=sw;if(af)hp.y+=.05*Math.exp(-u*4)*Math.sin(u*26);
 cA0.set(new V(.02,2.9,-2.5),new V(.02+sw*.2,2.36,-2.46));cA.set(new V(.02+sw*.2,2.42,-2.46),hp.clone().add(new V(0,.02,0)));cH.position.copy(hp);cH.rotation.set(af?-1.22:.08*Math.sin(t*1.4),t<1.55?.35:.1,af?0:sw*1.6);cH.curl(kf(t,[[0,.22],[G-.4,.2],[G-.12,-.1],[G,.95,ei],[13.6,.95]])+(af?0:.05*Math.sin(t*2)));
 const dz=kf(t,[[1.5,.55],[4.2,.05],[8.4,-.95],[9.4,-1.0],[G,-1.12],[G+.2,-.98,eo],[13.6,-1.02]]),dy=.86+.03*Math.sin(t*2);D.position.set(-.18,dy,o.dz??dz);D.rotation.set(-.20,af?.12*Math.exp(-u*3):-.06,af?.10*Math.sin(u*20)*Math.exp(-u*4):.02*Math.sin(t*1.5));D.updateMatrixWorld();
 dHd.rotation.set(.30,af?-.75*ss(seg(u,.1,.35))*(1-ss(seg(u,1.5,1.9))):.05,0);dF.set(o.f||(af?'shock':'flat'));
 const loc=p=>D.worldToLocal(p.clone()),re=kf(t,[[0,0],[8.5,0],[9.2,.55,eio],[10.7,.88],[G,1],[13.6,1]]);const goal=loc(hp.clone().add(af?new V(.0,-.115,.30):new V(.04,-.34,.16))),rest=new V(.42,-.18,-.30),rh=rest.clone().lerp(goal,re),sR=new V(.25,.24,0),el=sR.clone().lerp(rh,.5).add(new V(.12,-.10,.04));rU.set(sR,el);rL.set(el,rh);dHn.position.copy(rh);dHn.rotation.set(Math.PI*.5+(af?.32:.6*re),af?Math.PI:0,af?0:-.1);dHn.curl(af?.75:.12);
 const sL=new V(-.25,.24,0),lh=new V(-.40,-.10+.03*Math.sin(t*2.4),-.32),le=new V(-.42,.0,-.02);lU.set(sL,le);lL.set(le,lh);lHn.position.copy(lh);lHn.rotation.set(Math.PI*.45,0,.1);lHn.curl(.25);
 D.visible=t>=1.55;const src=t<1.55?new V(.35,1.0,.2):D.localToWorld(new V(.22,.85,-.2));spot.position.copy(src);spot.target.position.copy(hp).add(new V(.04*Math.sin(t*1.3),-.05,0));spot.target.updateMatrixWorld();spot.intensity=(t<.25?lerp(5,21,t/.25):af?11:22)*(af&&u<.5?(hash(Math.floor(u*26))>.4?1.3:.2):1);cookL.intensity=af?6*clamp(u*4):0;amb.intensity=1.1-.5*(af?0:seg(t,9,G));fil.intensity=o.f?0:af?1.5:.9;vor.intensity=o.f?1.7:0;
 mot.position.z=-3.5+((t*.05)%1);bubs.forEach((b,i)=>{if(af&&u<2){const a=hash(i)*TAU,k=1-Math.exp(-u*3);b.position.set(hp.x+Math.cos(a)*k*(.2+hash(i+4)*.7),hp.y-.05+Math.sin(a)*k*.35+u*.35*hash(i+7),hp.z+.15+(hash(i+2)-.5)*.6*k);b.scale.setScalar((.008+hash(i+9)*.022)*clamp(2-u,0,1));b.visible=true}else if(i<10&&t>1.55){const p=(t*.5+hash(i)*3)%1;b.position.set(D.position.x+.25+.05*Math.sin(p*9+i),D.position.y+.7+p*.9,D.position.z-.2);b.scale.setScalar(.010+.012*hash(i+2));b.visible=true}else b.visible=false});
 // Kameras
 let c,l;const sk=af?.07*Math.exp(-u*4.5):.004;if(t<1.55){const k=t/1.55;c=[lerp(.30,.16,k),1.18,lerp(-1.28,-1.50,k)];l=[.0,1.42,-2.36];cam.fov=52}
 else if(t<4.25){const k=eo(seg(t,1.55,2.3)),k2=seg(t,1.55,4.25);c=[lerp(1.0,.42,k),lerp(1.0,1.62,k),lerp(2.6,1.75,k)-k2*.30];l=[.02,1.42,-2.4];cam.fov=60}
 else if(t<G){const k=seg(t,8.4,G);c=[lerp(.50,.46,k),lerp(1.70,1.58,k),lerp(.62,.10,ss(k))];l=[-.02,lerp(1.40,1.46,k),-2.3];cam.fov=lerp(62,50,ss(k))}
 else if(o.nah??u<.95){c=[lerp(.95,1.12,Math.min(u,1)),1.50,lerp(-1.62,-1.75,Math.min(u,1))];l=[-.04,1.45,-1.98];cam.fov=lerp(38,52,eo(clamp(u*2)))}
 else{const k=seg(t,G+.95,13.5);c=[lerp(-1.0,-.86,k),1.62,lerp(-2.95,-3.05,k)];l=[-.02,1.42,-1.35];cam.fov=56}
 if(o.cam){[c,l]=o.cam;cam.fov=o.cam[2]}
 cam.position.set(c[0]+sk*vn(t*30),c[1]+sk*vn(t*30+50)+.01*Math.sin(t*2),c[2]);cam.up.set(.02*Math.sin(t*.9)+(af?.1*Math.exp(-u*4)*vn(t*22):0),1,0);cam.lookAt(...l);cam.updateProjectionMatrix();gl.render(S1,cam)}
const see3=(t,am)=>{const p=waG.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,am*Math.sin(Math.hypot(x-.3,y+.3)*7-t*7)*.7+.022*Math.sin(x*5+t*2.4)+.02*Math.sin(y*6-t*2))}waG.computeVertexNormals();p.needsUpdate=true};
// u = Sekunden seit Beginn, auf = Zeitpunkt des Auftauchens, nah = Gesicht des Tauchers
export function treffen(u,auf,nah){if(D.parent!==S3)S3.add(D);D.visible=true;const w=u-auf,r=w<=0?0:back(clamp(w/.55)),am=.02+(w>0?.09*Math.exp(-w*2.2):0);
 K3.position.set(-.40,.04+.02*Math.sin(u*2.2),-.12);K3.rotation.y=.95;kH.set(u%1.9<.1?'ob':'o');kH.rotation.set(.02,.12*Math.sin(u*1.3)*.5,.03*Math.sin(u*1.6)-(w>0?.10*Math.exp(-w*3):0));
 const hx=-.02+.02*Math.sin(u*13)*.4,e=new V(-.12,-.12,.34),h=new V(hx+.10,.10+.02*Math.sin(u*2),.40);wU.set(new V(-.26,-.10,.16),e);wL.set(e,h);wH.position.copy(h);wH.rotation.set(Math.PI+.35,-.6,-.35);wH.curl(.28);wU.visible=wL.visible=wH.visible=K3.visible=!nah;
 D.position.set(.40,lerp(-1.35,-.24,r)+(w>0?.02*Math.sin(u*2.4):0),.02);D.rotation.set(0,2.28,0);dHd.rotation.set(.02,.06*Math.sin(u*1.2),0);dF.set(nah?'flat':'shock');
 const A=(U,Lo,Hn,k)=>{const s=new V(k*.25,.24,0),l=new V(k*.40,.02,-.05),q=new V(k*.30,.10,-.36);U.set(s,l);Lo.set(l,q);Hn.position.copy(q);Hn.rotation.set(Math.PI*.5,0,0);Hn.curl(.3)};A(rU,rL,dHn,1);A(lU,lL,lHn,-1);
 see3(u,am);drops.forEach((d,i)=>{const x=w-hash(i)*.12,a=hash(i+3)*TAU;d.visible=x>0&&x<1;d.position.set(.40+Math.cos(a)*(.2+x*.6),.1+(1.4+hash(i+8)*1.4)*x-3.4*x*x,.1+Math.sin(a)*(.2+x*.5))});
 cam.up.set(0,1,0);if(nah){cam.fov=42;cam.position.set(-.38+.01*u,.44,1.22-.03*u);cam.lookAt(.38,.30,.02)}else{cam.fov=54;cam.position.set(.0,.52,2.45-.06*u);cam.lookAt(.02,.24,0)}cam.updateProjectionMatrix();gl.render(S3,cam)}
export function koch(t,o={}){wU.visible=wL.visible=wH.visible=K3.visible=true;D.visible=false;K3.rotation.y=0;const ri=back(seg(t,13.5,13.95)),sm=t>14.9;K3.position.set(0,lerp(-.95,.06,ri)+.02*Math.sin(t*2.2),0);const bl=t%1.4<.1;kH.set(sm?(bl?'sb':'s'):(bl?'ob':'o'));kH.rotation.set(.04*Math.sin(t*1.7),.16*Math.sin(t*1.1),.04*Math.sin(t*(sm?5:1.5)));
 const wv=eo(seg(t,14.55,14.9)),wy=lerp(-.5,.62,wv),wx=.40+(sm?.06*Math.sin(t*11):0);wU.set(new V(.32,-.08,0),new V(.50,-.02+.1*wv,.10));wL.set(new V(.50,-.02+.1*wv,.10),new V(wx,wy-.14,.14));wH.position.set(wx,wy-.12,.14);wH.rotation.set(Math.PI,Math.PI,(sm?-.3*Math.sin(t*11):0));wH.curl(.05);
 const p=waG.attributes.position,am=.03+.09*Math.exp(-Math.max(0,t-13.6)*2.2);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),d=Math.hypot(x,y+.4);p.setZ(i,am*Math.sin(d*7-t*7)*.7+.022*Math.sin(x*5+t*2.4)+.02*Math.sin(y*6-t*2))}waG.computeVertexNormals();p.needsUpdate=true;
 drops.forEach((d,i)=>{const u=t-13.62-hash(i)*.1,a=hash(i+3)*TAU;d.visible=u>0&&u<1;d.position.set(Math.cos(a)*(.25+u*.7),.1+(1.4+hash(i+8)*1.4)*u-3.4*u*u,.1+Math.sin(a)*(.2+u*.6))});
 const k=seg(t,13.5,16.8);cam.fov=46;cam.position.set(lerp(-.22,.10,ss(k)),.44,lerp(2.5,2.15,eo(k)));cam.up.set(0,1,0);cam.lookAt(.15,.30,0);cam.updateProjectionMatrix();gl.render(S3,cam)}
