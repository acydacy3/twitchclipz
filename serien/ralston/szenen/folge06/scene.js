// Folge 6: Das Kind. Goldene Vision gegen blaue Nacht; die Befreiung bleibt unsichtbar (nur Himmel, Uhr, Licht, Vogel).
import*as K from'../welt.js';
import*as N from'../tragen.js';
const{Q,G,W,H,X,BR,schlucht,vision,feld,balken,zahl,taste,marke,dunkel,misch,atem,zitter,tritt,stoss,lab,tx,pan,GO,RO,PI,v}=K;
const{traegt,hebt,lauf,STEH,armL,armR,mp,KS}=N;
const SB=schlucht(0,{q:Q.steh,cam:[[0,1,3],[0,1,0]]}),VB=vision(0,{cam:[[0,1,3],[0,1,0]]});N.kappe(VB.A);N.golden(VB);N.hinterkopf(VB.A,'#4a2f1c');N.hinterkopf(VB.K,'#e8c468');
const hauch=[...Array(7)].map(()=>N.fleck(SB.S,'#c8d8f4')),gold=N.fleck(SB.S,'#ffcf80',1),weg=[...Array(10)].map(()=>N.fleck(VB.S,'#fff0b8',1)),funk=[...Array(12)].map(()=>N.fleck(SB.S,'#ffd890',1));
const NA={zeit:'nacht'},zitt=t=>Math.sin(t*17),zieh=t=>({...Q.zieh,h:[688+9*zitt(t),1212],l:.27+.05*zitt(t),lH:[564+4*zitt(t),1036]}),drueck=t=>({...Q.drueck,h:[706+7*zitt(t),1216],l:-.30+.04*zitt(t)});
// Schlucht mit sichtbarem Atem (at=Takt) und goldenem Schein (go=[x,y,z,groesse,kraft])
const S=(t,o)=>{o.vor=()=>{const p=SB.KO.localToWorld(v(0,-.12,.3)),d=v(0,-.1,1).applyQuaternion(SB.KO.getWorldQuaternion(new K.T3.Quaternion()));hauch.forEach((h,i)=>{const w=t%1.5-i*.05;h.visible=!!o.hauch&&w>0&&w<1.1;if(h.visible){h.position.copy(p).addScaledVector(d,.1+w*.42);h.position.y+=w*.10+(hash(i)-.5)*.1;h.position.x+=(hash(i+4)-.5)*.12*w;h.scale.setScalar(.09+w*.30);h.material.opacity=.20*(1-w/1.1)}});};gold.visible=!!o.go;if(o.go){gold.position.set(...o.go);gold.scale.setScalar(o.go[3]);gold.material.opacity=o.go[4]}funk.forEach((m,i)=>{const w=(t*.45+hash(i))%1;m.visible=!!o.ort_;if(m.visible){const p=o.ort_;if(i<2){m.position.set(p[0],.12+.5*i,p[2]);m.scale.setScalar(1.1+.2*Math.sin(t*2+i));m.material.opacity=.5}else{m.position.set(p[0]+(hash(i+3)-.5)*.6,w*1.3,p[2]+(hash(i+7)-.5)*.4);m.scale.setScalar(.09);m.material.opacity=1-w}}});return schlucht(t,o)};
const VI=(t,o)=>{const p=o.puff;weg.forEach((m,i)=>{const u=p?p[3]:-1;m.visible=u>0&&u<1;if(m.visible){const a=hash(i)*TAU;m.position.set(p[0]+Math.cos(a)*u*.5*hash(i+3),p[1]+(hash(i+6)-.4)*.5+u*.7,p[2]+Math.sin(a)*u*.4);m.scale.setScalar(.5*(1-u)+.05);m.material.opacity=.9*(1-u)}});return vision(t,o)};
const KY=.97*.78*KS;
const kind=(t,z,o={})=>({p:[o.x||0,KY+(o.y||0),z],r:[0,o.ry||0,0],s:KS,pose:o.pose||{...STEH,...armL([-.50,.18+.03*Math.sin(t*5),.22]),...armR([.50,.18-.03*Math.sin(t*5),.22]),kopf:[-.12,.12*Math.sin(t*1.6),.10*Math.sin(t*2.2)]},f:o.f||N.froh(t)});
const uhr=(x,y,r,s)=>{X.save();X.translate(x,y);X.fillStyle='rgba(8,24,30,.82)';X.strokeStyle='#7fc9c4';X.lineWidth=8;X.beginPath();X.arc(0,0,r,0,TAU);X.fill();X.stroke();for(let i=0;i<12;i++){X.save();X.rotate(i*TAU/12);X.fillStyle='#ffe2b0';X.fillRect(-4,-r+16,8,i%3?14:26);X.restore()}X.strokeStyle='rgba(255,207,90,.35)';X.lineWidth=20;X.beginPath();X.arc(0,0,r*.62,-PI/2,-PI/2+TAU*Math.min(.9999,s));X.stroke();X.lineCap='round';X.strokeStyle='#fff';X.lineWidth=13;const h=(10+s)/12*TAU;X.beginPath();X.moveTo(0,0);X.lineTo(Math.sin(h)*r*.45,-Math.cos(h)*r*.45);X.stroke();X.strokeStyle=GO;X.lineWidth=9;X.beginPath();X.moveTo(0,0);X.lineTo(Math.sin(s*TAU)*r*.72,-Math.cos(s*TAU)*r*.72);X.stroke();X.lineCap='butt';X.restore()};
// ein Schritt zurueck: linker, dann rechter Fuss
const schritt=(u,o={})=>{const a=ss(clamp(u/.5)),b=ss(clamp((u-.45)/.5));return{...STEH,lF:[-.14,-.95+.12*Math.sin(PI*a),.42*(1-a)-.42*0-.0],lK:[-.14,-.49,.06+.20*(1-a)],rF:[.14,-.95+.12*Math.sin(PI*b),.42*(1-b)],rK:[.14,-.49,.06+.20*(1-b)],arm:'binde',...o}};
const T8=G(8,4)+.30,kick=(t,a)=>{const u=t-a;return u<0?0:u<.12?u/.12:u<.42?1:u<.62?1-(u-.42)/.2:u<.74?(u-.62)/.12:1};
const HIM='#a9d0dc',OBEN=[[.20,1.1,.9],[.06,9,-.35],64];
K.folge([
 // 0 Kind rennt ins Bild
 [0,(t,u,k)=>VI(t,{kind:kind(t,lerp(-1.7,1.75,k),{x:.22*Math.sin(u*2.2),y:.05*Math.abs(Math.sin(t*13)),pose:lauf(t)}),glanz:8,cam:[[.35-.3*k,.62,3.75],[.05,.70,.4],46]})],
 // 1 harter Schnitt: Nacht, sehr weit
 [G(1),(t,u,k)=>S(t,{...NA,q:atem(Q.muede,t),f:'matt',lampe:.4,weit:34,nah:9,cam:[[.35,10.5-3.2*k,4.6-1.0*k],[.06,1.0,.1],50],him:'#0a1022'}),()=>feld('BLUEJOHN CANYON','NACHT',330),{hart:1}],
 [G(1,3),(t,u,k)=>S(t,{...NA,q:atem(Q.muede,t),f:'matt',lampe:.35,weit:24,nah:5,hauch:1,cam:[[-.10+.25*k,1.15,5.4-.5*k],[.04,1.55,0],52]})],
 // 2 Hand am Stein, fuenfte Nacht
 [G(2),(t,u,k)=>S(t,{...NA,q:zitter({...Q.steh,b:[-1,.7]},t,.5),f:'l',lampe:.45,cam:[[-.42+.22*k,1.42,1.45],[-.30+.08*k,1.36,0],50]}),t=>{if(t>G(2,1))feld('RECHTE HAND','EINGEKLEMMT',420)}],
 [G(2,3),(t,u,k)=>S(t,{...NA,q:zitter(Q.muede,t,1.1),f:t%2.1<1.3?'matt':'zu',lampe:.26,hauch:1,cam:[[.62-.12*k,1.42,1.75-.1*k],[.16,1.46,0],50]}),t=>zahl('GEFANGEN','NACHT 5',0,'#a8c8ff')],
 [G(2,5),(t,u,k)=>S(t,{...NA,q:zitter({...Q.muede,b:[.1,-.8],k:.05},t,.8),f:'hoch',lampe:.3,hauch:1,weit:22,cam:[[.55,2.75-.3*k,2.0],[.12,1.42,0],52]}),t=>{balken('WÄRME',lerp(.42,.14,clamp((t-G(2,5))/2.6)),0,'#7ab4ff')}],
 // 3 goldener Schein in der Nacht, dann das Kind
 [G(3),(t,u,k)=>S(t,{...NA,q:zitter({...Q.steh,b:[1,.1]},t,.3),f:'wach',dreh:.15,go:[.95,1.35,.7,.6+1.8*k,.2+.35*k],lichtp:[.85,1.5,.9],li:.5+3.2*k,cam:[[.30,1.55,1.75-.1*k],[.30,1.52,0],50]})],
 [G(3,1),(t,u,k)=>{const e=eo(clamp(u/.7));return VI(t,{kind:kind(t,lerp(-.6,.9,e),{pose:mp(lauf(t),kind(t,0).pose,(u-.35)/.4),y:.04*Math.abs(Math.sin(t*13))*(1-e)}),cam:[[.25-.2*k,.70,2.65],[.0,.68,.5],44]})}],
 [G(3,3),(t,u,k)=>VI(t,{kind:kind(t,.9,{ry:-.35+.25*k,y:.035*Math.abs(Math.sin(t*6))}),cam:[[.95-.5*k,.95,2.35-.15*k],[.0,.80,.9],36]}),t=>zahl('ALTER','ETWA 3',1,GO,330)],
 [G(3,4),(t,u,k)=>VI(t,{kind:kind(t,.9,{ry:.5-1.0*k,y:.05*Math.abs(Math.sin(t*7)),pose:{...STEH,...armL([-.62,.66+.06*Math.sin(t*9),.1],[-.3,-1,0]),...armR([.62,.66-.06*Math.sin(t*9),.1],[.3,-1,0]),kopf:[-.1,0,0]}}),cam:[[-.6+.3*k,.48,2.75],[0,.62,.9],42]})],
 // 4 Heben mit links, dann Schulter nah
 [G(4),(t,u,k)=>VI(t,{...hebt(t,clamp(u/(G(4,2)-G(4)-.12)),{ry:.12}),cam:[[-.35+.3*k,lerp(.85,1.25,ss(k)),lerp(2.7,3.15,k)],[.12,lerp(.68,1.18,ss(k)),.1],48]})],
 [G(4,2),(t,u,k)=>VI(t,{...traegt(t,{ry:.1}),cam:[[-.95+.55*k,1.50,2.30],[.08,1.36,.05],44]}),t=>feld('NUR','EIN ARM',300)],
 // 5 Kamera um ihn herum bis ins Gesicht
 [G(5),(t,u,k)=>{const a=lerp(2.5,.12,eio(clamp(k*1.15)));return VI(t,{...traegt(t,{ry:0,kopf:[0,.05,0]}),cam:[[Math.sin(a)*2.15,1.62,Math.cos(a)*2.15],[.12,1.58,0],42]})},t=>{if(t>G(5,1)+.35)feld('DER MANN','ARON RALSTON',420)}],
 // 6 in die Ferne, Gesichter, dann allein
 [G(6),(t,u,k)=>VI(t,{...(()=>{const g=traegt(t,{p:[0,.76,-.2-.9*u],ry:PI,pose:K.geh(t,4.2),kopf:[-.05,0,0]});return g})(),glanz:7+2*k,cam:[[-.5+.2*k,1.35,2.9-.9*u*.6],[-.08,1.25,-1.4],48]})],
 [G(6,1),(t,u,k)=>VI(t,{...traegt(t,{ry:.15,kopf:[-.16,.42,0],f:'sanft',kpose:{kopf:[.12,-.45,0]}}),cam:[[.75-.35*k,1.78,1.95],[.12,1.64,0],46]}),t=>{if(t>G(6,2))feld('DER JUNGE','SEIN SOHN',340)}],
 [G(6,3),(t,u,k)=>{const u1=t-(G(6,3)+.18),da=u1<0,g=traegt(t,{ry:.15,ohne:!da,kopf:[lerp(-.16,.12,ss(clamp(u1/.6))),.42,0],f:da?'sanft':u1<.8?'wach':'still'}),s=ss(clamp((u1-.55)/.9));if(!da)g.aron.pose=mp(g.aron.pose,{...STEH,arm:'binde',kopf:[.22,.3,0]},s);return VI(t,{...g,puff:[.34,1.65,0,clamp(u1/1.1)],glanz:7-3*k,cam:[[.40-.3*k,1.72,2.05+.75*k],[.15,1.60-.15*k,0],42]})},t=>{if(t>G(6,4)+.2)feld('KINDER','KEINE',300,1)}],
 // 7 Licht aus, blaue Nacht, Augen auf
 [G(7),(t,u,k)=>VI(t,{aron:{sp:1,p:[0,.76,-1.6*k],r:[0,PI,0],pose:{...STEH,arm:'binde'}},glanz:7*(1-k)+.2,cam:[[.2,1.3,3.2+.8*k],[0,1.1,-1],48]}),(t,u,k)=>dunkel(ss(clamp(k*1.1))*.97,'6,10,28')],
 [G(7,2),(t,u,k)=>{const auf=t>G(7,3)+.25;return S(t,{...NA,q:zitter({...Q.muede,b:auf?[.1,.0]:[-.1,.9],k:auf?.04:.22},t,.6),f:auf?'wach':'zu',lampe:.12+.12*ss(clamp((t-G(7,3))/.6)),hauch:1,cam:[[.42,1.50,1.80-.30*k],[.26,1.50,0],46]})}],
 [G(7,4),(t,u,k)=>S(t,{...NA,q:atem(misch(Q.muede,{...Q.steh,k:-.04,b:[.2,-.5]},u/.9),t,1.3),f:'ernst',lampe:.22+.14*k,hauch:1,weit:24,cam:[[.75-.35*k,.95+.15*k,2.7-.3*k],[.08,1.52,0],54]}),t=>balken('HOFFNUNG',lerp(.08,1,ss(clamp((t-G(7,4))/(G(8)-G(7,4)-.5)))),0,GO)],
 // 8 Morgen: zerren, druecken, treten
 [G(8),(t,u,k)=>S(t,{zeit:'frueh',q:zieh(t),f:'zahn',staub:1.32+.25*u,sp:[-.2,1.25],kiesel:.5,cam:[[.55-.1*k,1.45,2.55-.15*k],[.20,1.38,0],54],q_:.12*stoss((t*1.6)%1,.2)}),()=>feld('TAG 6','1. MAI 2003',330)],
 [G(8,2),(t,u,k)=>S(t,{zeit:'frueh',q:drueck(t),f:'zahn',cam:[[.36,2.05,-2.05],[.12,1.5,0],60],fuell:[.9,2.1,-1.1],him:'#8a6058',kiesel:.6,staub:1.25+u*.3,q_:.08}),t=>taste(t,G(8,2),'X','LOS!',870,1150)],
 [G(8,4)-.1,(t,u,k)=>S(t,{zeit:'frueh',q:tritt(kick(t,T8-.12)),f:'zahn',staub:t>T8?.85+(t-T8)*.8:-1,sp:[-.35,.9],kiesel:.8,cam:[[.55-.1*k,.72,2.75],[.17,1.2,0],58],q_:.6*stoss(t,T8)+.5*stoss(t,T8+.62)})],
 // 9 Innehalten, Blick zum Stein, Kamera hinauf
 [G(9),(t,u,k)=>S(t,{zeit:'frueh',q:misch(tritt(0),{...Q.steh,b:[-1,.45]},(u-.05)/.3),f:u<.35?'zahn':'wach',kiesel:.12,cam:[[.62-.2*k,1.55,2.15-.35*k],[.14,1.50,0],50]}),(t,u,k)=>{const e=back(clamp((t-G(9,1)+.05)/.18));if(t>G(9,1)-.05)marke(BR?W*.62:W*.70,BR?200:470,'!',GO,t,e)}],
 [G(9,3),(t,u,k)=>{const e=ss(clamp(k*1.15));return S(t,{zeit:'frueh',q:atem({...Q.steh,b:[-.9,.5]},t),f:'l',him:HIM,weit:lerp(13,70,e),nah:lerp(3.2,14,e),cam:[[lerp(.40,.20,e),lerp(1.55,1.1,e),lerp(1.9,.9,e)],[lerp(.16,.06,e),lerp(1.5,9,e),lerp(0,-.35,e)],lerp(50,64,e)]})}],
 // 10 nur Himmel, Licht, Uhr, Vogel
 [G(10),(t,u,k)=>S(t,{him:'#b8dce4',weit:70,nah:14,lichtp:[lerp(-.35,.75,k),lerp(4.2,2.6,k),.1],li:16,hell:lerp(.8,1.35,k),rabe:[lerp(-.55,.75,k),lerp(8.2,9.6,k),-.9],rar:[.25,1.2,0],cam:OBEN}),(t,u,k)=>{uhr(BR?W*.25:W*.27,BR?420:640,BR?160:185,ss(clamp(k*1.12)))}],
 // ein Schritt zurueck: Stiefel
 [G(10,2),(t,u,k)=>S(t,{frei:{sp:1,p:[.12,.76,lerp(.10,.72,ss(clamp(u/1.0)))],r:[0,PI-.35,0],pose:schritt(u/1.0)},sonne:1,hell:1.15,staub:u-.35,sp:[.1,-.1],cam:[[-.42,.30,2.7],[.10,.10,.5],38]})],
 // 11 ueber den Stein hinweg: er geht rueckwaerts ins Licht
 [G(11),(t,u,k)=>S(t,{frei:{sp:1,p:[.18,.76,lerp(.55,1.55,k)],r:[0,PI+.10,0],pose:K.geh(-t,4.2,{arm:'binde',kopf:[-.05,-.15,0]}),f:'wach'},hell:1.2,him:'#ffdca0',weit:20,fuell:[.6,2.0,-.6],go:[.2,1.8,7,5,.55],keinstrahl:1,cam:[[.42,1.95,-1.95],[.12,1.45,.6],56]}),t=>{if(t>G(11,1))feld('GEFANGEN','FAST 5 TAGE',360)}],
 // 12 frei, goldenes Licht wie am Anfang
 [G(12)-.12,(t,u,k)=>{const d=ss(clamp((u-.1)/.8));return S(t,{frei:{sp:1,p:[.16,.76,1.15+.35*k],r:[0,lerp(-1.4,.05,d),0],pose:{...STEH,...armL([-.42,.0+.02*Math.sin(t*2),.14]),arm:'binde',kopf:[lerp(.05,.24,d),lerp(0,-.25,d),0]},f:d<.7?'still':'sanft'},hell:1.35,him:'#ffd890',weit:12,nah:4,sonne:1,go:[.1,2.1,-1.0,7+.5*k,.95],ort_:[-.16,0,2.15],cam:[[.22-.12*k,.80,lerp(4.1,4.6,k)],[.03,1.12,.4],48]})},(t,u,k)=>dunkel(.13*k+.03*Math.sin(t*2),'255,196,100')]]);
