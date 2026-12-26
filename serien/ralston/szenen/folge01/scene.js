// Folge 1: Der Fels. Vorlage fuer alle Folgen: Bilder an G(satz,gruppe) haengen, nie an feste Sekunden.
import*as K from'../welt.js';
const{Q,G,W,H,schlucht,wueste,tal,menue,geh,feld,balken,zahl,taste,marke,dunkel,misch,atem,zitter,tritt,stoss,ort,v,lab,tx,X,GO,RO,PI}=K;
const R0=K.R.LICHTP;const FALL=.62,HIT=G(2,1)+.30,ZU=G(2,4-1)+.10,weg=t=>stein(t-HIT);
const zitt=t=>Math.sin(t*17),zieh=t=>({...Q.zieh,h:[688+7*zitt(t),1212],l:.27+.03*zitt(t),lH:[564+3*zitt(t),1036]}),drueck=t=>({...Q.drueck,l:-.30+.02*zitt(t)});
const kick=(t,a)=>{const u=t-a;return u<0?0:u<.12?u/.12:u<.42?1:u<.62?1-(u-.42)/.2:u<.74?(u-.62)/.12:1};
const kraft=(t,a,b)=>clamp(1-(t-a)/(b-a)*.85);
K.folge([
 // 0 Fels ueber ihm, Kamera steil von unten
 [0,(t,u,k)=>schlucht(t,{q:zitter(Q.wart,t,.3),los:1,f:'hoch',stein:weg(HIT-3),kiesel:.15+.6*k,cam:[[.34,.95-.12*k,1.9-.25*k],[-.02,2.75+.1*k,0],62]}),(t,u,k)=>{feld('BLUEJOHN CANYON, UTAH','26. APRIL 2003',470);if(t>G(0,1))marke(W*.42,H*.18,'!',RO,t,back(clamp((t-G(0,1))/.2)))}],
 // 1 Haende hoch
 [G(1),(t,u,k)=>schlucht(t,{q:misch(Q.wart,Q.wehr,(t-G(1,1)+.15)/.28),los:1,f:'ruf',stein:weg(Math.min(t,HIT-FALL)),kiesel:.8,cam:[[.55,1.5,2.7-.35*k],[.02,1.75,0],56]}),t=>taste(t,G(1,1)-.05,'X','SCHÜTZEN',230,1180)],
 // 2 Aufprall links, dann rechts
 [G(2),(t,u,k)=>schlucht(t,{q:t<ZU?misch(Q.wehr,{...Q.wehr,lH:[700,1010],h:[680,1230],rH:[455,1010]},(t-HIT+.05)/.2):zitter(misch({...Q.schmerz,lH:[690,1060]},Q.schmerz,(t-ZU)/.3),t,1.2*Math.exp(-(t-ZU))),los:t<ZU,f:t<HIT-.1?'ruf':t<ZU?'zu':'pein',stein:weg(t),staub:t-HIT,kiesel:t>HIT?.5:.8,q_:Math.max(stoss(t,HIT),.7*stoss(t,ZU)),cam:[[.42,1.45,2.75-.45*k],[-.02,1.42,0],56]}),t=>{for(const a of[HIT,ZU]){const e=t-a;if(e>=0&&e<.06)dunkel(.45,'255,233,200')}}],
 // 3 Wer
 [G(3),(t,u,k)=>schlucht(t,{q:atem({...Q.steh,b:[-1,.6]},t),f:t<G(3,2)?'pein':'l',cam:[[.34-.05*k,1.62,1.95-.2*k],[.22,1.56,0],50]}),t=>{if(t<G(3,2))feld('ARON RALSTON','27 JAHRE')}],
 [G(3,2),(t,u,k)=>schlucht(t,{q:atem({...Q.steh,b:[-.6,.5]},t),f:'l',weit:18,cam:[[.30,2.2+.5*k,3.0+.9*k],[.02,1.3,0],56]}),t=>feld('RECHTE HAND','EINGEKLEMMT',420)],
 // 4 ziehen, druecken, werfen
 [G(4),t=>schlucht(t,{q:zieh(t),f:'zahn',cam:[[.5,1.55,2.35],[.12,1.4,0],54],q_:.05}),t=>{balken('KRAFT',1-.25*clamp((t-G(4))/.8));taste(t,G(4),'X','ZIEHEN',220,1180)}],
 [G(4,1),t=>schlucht(t,{q:drueck(t),f:'zahn',cam:[[.34,2.1,-2.05],[.12,1.5,0],60],fuell:[.9,2.1,-1.1],him:'#87482a',keinstrahl:1,q_:.05}),t=>{balken('KRAFT',.75-.25*clamp((t-G(4,1))/.8));taste(t,G(4,1),'Y','DRÜCKEN',870,1180)}],
 [G(4,2),t=>schlucht(t,{q:tritt(kick(t,G(4,2)+.35)),f:'zahn',cam:[[.45,.75,2.75],[.1,1.15,0],58],q_:.5*stoss(t,G(4,2)+.47)+.4*stoss(t,G(4,2)+1.09)}),t=>{balken('KRAFT',.5-.42*clamp((t-G(4,2))/1.6));taste(t,G(4,2)+.2,'B','TRETEN',230,1180)}],
 // 5 Gewicht
 [G(5),(t,u,k)=>schlucht(t,{q:atem(Q.muede,t,1.6),f:'matt',cam:[[-.15+.15*k,1.25,1.75-.15*k],[-.36,1.62,0],54]}),(t,u,k)=>zahl('GEWICHT',Math.round(360*eo(clamp((t-G(5))/(G(5,2)-G(5)))))+' KG')],
 [G(5,2),(t,u,k)=>schlucht(t,{q:atem(misch(Q.muede,Q.steh,(t-G(5,3))*2),t,1.4),f:'still',cam:[[.75-.1*k,1.4,1.7],[.1,1.35,0],50]}),t=>zahl('GEWICHT','360 KG')],
 // 6 Wanderinnen, dann allein
 [G(6),(t,u,k)=>tal(t,{aron:{p:[.1,.75,4+1.15*u],pose:geh(t),f:'froh'},leute:[{p:[-1.0,.75,3.3+1.15*u],r:[0,.2,0],pose:geh(t+.4),f:'froh'},{p:[1.15,.75,3.0+1.15*u],r:[0,-.2,0],pose:geh(t+.9),f:'froh'}],cam:[[.5,1.6,9.2+1.0*u],[.05,1.35,3+1.1*u],50]}),()=>feld('EINIGE STUNDEN FRÜHER','ZU DRITT',500)],
 [G(6,4),(t,u,k)=>schlucht(t,{q:atem({...Q.steh,b:[.8,0]},t),f:'r',weit:20,cam:[[.2,1.5,4.2+.5*k],[.05,1.4,0],52]}),()=>feld('JETZT','ALLEIN',300)],
 // 7 Himmelsstreifen
 [G(7),(t,u,k)=>schlucht(t,{q:Q.hoch,f:'hoch',him:'#a9d0dc',weit:70,nah:14,cam:[[lerp(.30,.20,k),1.1,lerp(1.3,.9,k)],[.06,lerp(3.2,9,ss(clamp(k*1.6))),-.35],64]}),(t,u,k)=>{const q=eo(clamp((k-.25)*1.6));zahl('BIS NACH OBEN',q<.98?Math.round(20*q)+' M':'ÜBER 20 M',1)}],
 // 8 Vorraete
 [G(8),(t,u,k)=>schlucht(t,{q:atem(Q.halt,t),f:'dn',flasche:1,voll:.95,cam:[[.40,1.65,1.75-.1*k],[.34,1.32,.1],46]}),()=>feld('GEPLANT','1 TAG',300)],
 [G(8,2),(t,u,k)=>menue(t,[{n:'flasche',p:[-.0,.34],e:clamp(u/.25),s:3.0,voll:.95},{n:'messer',p:[.0,-.34],e:clamp((t-G(8,4))/.25),s:2.8,rz:.5}]),t=>{feld('INVENTAR',t<G(8,4)?'WASSER: 1 LITER':'TASCHENMESSER',460)},{hell:1}],
 // 9 Wer sucht?
 [G(9),(t,u,k)=>wueste(t,{zeit:'abend',auto:{p:[24,14],r:[0,.5,0]},rad:null,cam:[[19-2*k,3.2+3*k,24+3*k],[23,2,12],50]}),t=>{feld('SUCHE',t<G(9,2)?'. . .'.slice(0,1+2*Math.floor((t*2)%3)):'KEINE SPUR',330)}],
 [G(9,2),(t,u,k)=>wueste(t,{zeit:'abend',licht:0,cam:[[2,20+4*k,22+4*k],[1,0,-10],56]}),t=>marke(W/2,H*.40,'?',GO,t,back(clamp((t-G(9,2))/.2)))],
 // 10 Niemand
 [G(10),(t,u,k)=>schlucht(t,{q:atem({...Q.steh,b:[.0,-.1],k:.02},t,1.2),f:'n',cam:[[.36,1.60,1.65-.35*k],[.30,1.60,0],46]})],
 [G(10,2)-.1,(t,u,k)=>{const e=eo(k);return wueste(t,{zeit:'nacht',licht:.55+.45*k,cam:[[R0.x+1+2*e,9+14*e,R0.z+10+22*e],[R0.x+1*e,.5,R0.z-2-6*e],50]})},t=>feld('AUFENTHALTSORT','UNBEKANNT',420)]]);
