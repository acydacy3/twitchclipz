// Nur fuer das Langvideo: 0 Anfahrt mit dem Rad, 1 dreizehn Maenner am Stein, 2 der Stein gibt nach, 3 erst zu dritt, dann allein
import*as K from'../welt.js';
import{T3,add,col}from'../../../../studio/stile/ps2.js';
const{tal,schlucht,wueste,geh,feld,zahl,Mann,setz,hoeheW,Q,PI,V,lab}=K;
// Rad faehrt nach -x: Rad um -PI/2 gedreht, Figur sitzt auf dem Sattel, Haende am Lenker
const rad=(t,x,z)=>{const a=t*5,f=k=>[k*.10,-.72+.16*Math.sin(a+(k>0?PI:0)),.18+.16*Math.cos(a+(k>0?PI:0))];return{aron:{p:[x+.10,z],dy:1.02,r:[0,-PI/2,0],f:'froh',pose:{lE:[-.38,.26,.24],lH:[-.27,.03,.52],rE:[.38,.26,.24],rH:[.27,.03,.52],c:.9,lK:[-.14,-.30,.34],rK:[.14,-.30,.34],lF:f(-1),rF:f(1),kopf:[.05,.25*Math.sin(t*.6),0]}},rad:{p:[x,z],r:[0,-PI/2,0]},staub:[x+.9,z,0]}};
let H=null;const helfer=B=>{if(!H){H=[['#5a6a4a','#d8c48a'],['#4a5a7a','#c84a34'],['#7a5a3a','#e8e4d8'],['#5a6a4a','#e8e4d8'],['#3f5f6a','#d8c48a'],['#6a4a4a','#c84a34']].map(([s,h],i)=>{const m=Mann({shirt:s,hose:'#3a3a34',lang:1,aermel:1,helm:h,haut:i%3==1?'#a8734c':'#cf9468'});B.S.add(m);add(m.kopf,new T3.SphereGeometry(.268,10,8,PI,PI,PI*.30,PI*.5),col('#3a281c'),[0,0,-.03],[0,0,0],[.92,1.1,1]);return m})}return H};
const PL=[[.50,.95],[.72,1.75],[.52,2.55],[.80,-.95],[.5,-1.75],[.75,-2.5]];
const mann=(t,zug,hub)=>{const s=Math.sin(t*3.2),w={p:[.35,1.45,3.6]};
 const st={x:ST[0]+hub*26,y:ST[1]-hub*150+zug*2*Math.sin(t*23),r:hub*.12};
 const kopf=[(st.x-540)/350+.05,(1500-st.y)/350+.55,.05];
 const B=schlucht(t,{stein:st,seil:[[.42,7,-.3],kopf],seil2:[[kopf[0]+.25,kopf[1]-.45,.45],[.44,1.03,.60],[.60,1.03,1.38],[.46,1.03,2.2],[.62,.98,3.0],[.55,.02,3.6]],staub:hub>0?hub*1.6:-1,sp:[-.2,1.1],kiesel:hub>0?.5:.1,weit:20,q_:zug*.06,cam:[[-.05-.2*hub,1.95+.2*hub,4.9-.6*(t%6)/6],[.12,1.35+.2*hub,0],54]});
 helfer(B).forEach((m,i)=>{const[x,z]=PL[i],l=.06*s*zug;setz(m,{p:[x,.76,z],r:[-.16*zug-l,z>0?PI+.12:-.12,0],f:hub>.5?'froh':'zahn',pose:{lE:[-.30,.34,.24],lH:[-.08,.40+l,.50],rE:[.30,.34,.24],rH:[.08,.30+l,.44],c:.95,lK:[-.16,-.46,.16],lF:[-.18,-.95,.14],rK:[.16,-.50,-.06],rF:[.2,-.95,-.22]}},t+i);m.updateMatrixWorld(true)});return B};
// schlucht() zeichnet sofort: Helfer stehen ab dem zweiten Aufruf richtig, deshalb doppelt zeichnen
const zwei=(...a)=>{mann(...a);mann(...a)};
K.folge([
 [0,(t,u)=>wueste(t,{zeit:'tag',...rad(t,22-1.9*u,15),baum:{p:[12,7]},cam:[[19.2-1.9*u,2.6,21.5],[20.6-1.9*u,1.5,15],50]}),()=>feld('UTAH','APRIL 2003',330)],
 [3.1,(t,u)=>wueste(t,{zeit:'tag',...rad(t,15-1.9*u,15),cam:[[11.9-1.9*u,hoeheW(12,17)+1.9,17.6],[15-1.9*u,hoeheW(15,15)+1.15,15],46]}),()=>feld('ARON RALSTON','27 JAHRE',330)],
 [6,(t,u)=>zwei(t,1,0),(t,u,k)=>zahl('HELFER',''+Math.round(1+12*clamp(u/2)))],
 [12,(t,u,k)=>zwei(t,.4,eo(clamp(k*1.3))),()=>zahl('HELFER','13')],
 [15,(t,u)=>tal(t,{aron:{p:[.1,.75,4+1.15*u],pose:geh(t),f:'froh'},leute:[{p:[-1.0,.75,3.3+1.15*u],r:[0,.2,0],pose:geh(t+.4),f:'froh'},{p:[1.15,.75,3.0+1.15*u],r:[0,-.2,0],pose:geh(t+.9),f:'froh'}],cam:[[.5,1.6,9.2+1.0*u],[.05,1.35,3+1.1*u],50]}),()=>feld('UNTERWEGS','ZU DRITT',330)],
 [17.4,(t,u)=>tal(t,{aron:{p:[.45,.75,4.2+1.15*u],r:[0,-.12,0],pose:geh(t),f:'froh'},leute:[{p:[-1.5,.75,-1.2-1.0*u],r:[0,PI,0],pose:geh(t+.4)},{p:[-.7,.75,-1.6-1.0*u],r:[0,PI,0],pose:geh(t+.9)}],cam:[[-.35,1.45,7.6+1.05*u],[.0,1.4,3+1.1*u],50]}),()=>feld('AB JETZT','ALLEIN',330)]]);
