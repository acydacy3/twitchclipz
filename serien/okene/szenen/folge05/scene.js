import{v,PI,GO,RO,ut,kam,SITZ,schwimm,kabine,gang,grund,ort,er,see,raum,flasche,blut,balken,feld,gross,laut,beute,kopfe,blitz,rand,dunkel,folge,tx,pan}from'../welt.js';
import{hand,koch,treffen,G as G0}from'../begegnung.js';
// Folge 5: Die Hand
const G=ut('GREIFT ZU.'),h4=L[4],lebt=L[6],D3=ut('DREI LEICHEN'),funk=L[3],auf=ut('EIN HELM AUF.');
const HP=[.04,1.5,-1.35],W={nebel:.16,li:24,hell:1.1,lp:[.55,1.35,.6],lz:[.02,1.55,-1.6]};
const arm=(t,c=.15)=>({p:[HP[0]+.03*Math.sin(t*1.3),HP[1]+.02*Math.sin(t*1.9),HP[2]],r:[.1*Math.sin(t*1.1),.3,.05*Math.sin(t*1.7)],c});
// Zeitachse der alten Begegnung: G0 = Zugriff
const tiefe=t=>feld('TIEFE','30 M',700,220),ruf=t=>{if(t<h4+.9||t>=G)return;const c=document.getElementById('c').getContext('2d'),p=seg(t,h4+.9,G),r=74+6*Math.sin(t*16),y=1190;c.beginPath();c.arc(540,y,r,0,TAU);c.fillStyle='rgba(4,16,20,.8)';c.fill();c.lineWidth=16;c.strokeStyle='rgba(255,255,255,.25)';c.stroke();c.beginPath();c.arc(540,y,r,-PI/2,-PI/2+TAU*p);c.strokeStyle=GO;c.stroke();tx('!',540,y+36,100,GO)};
folge([
[0,(t,u,k)=>hand(1.54*k)],
[L[1],(t,u,k)=>hand(1.56+2.68*k),t=>feld('TAUCHER','NICO',60,300)],
[L[2],(t,u,k)=>grund(t,{glocke:[8.2,4.4,2],taucher:[{p:[lerp(4.6,3.2,k),4.5,5.6],r:[1.1,-1.35,0],s:1.1,pose:schwimm(t),l:2.2},{p:[6.4,5.6,6.2],r:[.2,-1.0,0],s:1.1,pose:{c:.3},l:2.2}],cam:[[10,6.4,20-1.5*k],[4.4,4.6,2],58]}),t=>{if(t>D3+.1)feld('GEBORGEN','3 TOTE',640,380)}],
[L[3],(t,u,k)=>hand(5+u,{f:t>ut('EINE LEICHE.')?'shock':'flat',dz:-.2,cam:[[-.62+.10*k,1.58,-1.95+.12*k],[-.15,1.36,-.3],46]}),t=>{pan(120,200,840,130);tx('FUNK',150,280,52,'#cfe9e4','left');const c=document.getElementById('c').getContext('2d');c.fillStyle='#7fe0d4';for(let i=0;i<22;i++){const h=12+70*Math.abs(vn(t*9+i*1.7))*(t>funk+.3&&t<h4-.2?1:.15);c.fillRect(330+i*27,265-h/2,16,h)}}],

[h4,(t,u,k)=>hand(lerp(8.45,G0,k)-.001),t=>{tiefe(t);ruf(t)}],
[G,(t,u,k)=>hand(G0+u,{nah:true}),t=>{blitz(t,G);tiefe(t)}],
[L[6],(t,u,k)=>hand(G0+.95+u*.78,{nah:false}),t=>{laut(t,L[6]+.02,'ER LEBT!',540,440,170,-.05);laut(t,ut('ER LEBT!“'),'ER LEBT!',540,480,210,.05)}],
[L[7],(t,u,k)=>koch(13.5+3.0*k),t=>feld('SCHIFFSKOCH','HARRISON',560,460)],
[L[8],(t,u,k)=>grund(t,{fenster:1,cam:[[lerp(-14,-8,ss(k)),lerp(8.5,6.4,ss(k)),lerp(27,17.5,ss(k))],[lerp(.6,.2,k),3.6,.4],56]}),t=>{er(t,L[8]+.3);feld(t<ut('DREISSIG METER TIEF.')?'ALLEIN SEIT':'TIEFE',t<ut('DREISSIG METER TIEF.')?'60 STUNDEN':'30 METER',600,420)}],
[L[9],(t,u,k)=>{const l=ss(seg(t,L[9]+.1,L[9]+.7))*(1-ss(seg(t,ut('UND VERSCHWAND')-.1,ut('UND VERSCHWAND')+.8)));kabine(t,{y:.33,lt:l,dim:.62-.1*l,lx:lerp(.3,1.4,seg(t,ut('UND VERSCHWAND')-.3,L[10])),f:l>.4?'o':'r',hd:[.1,.25*k,0],cam:[[-.15,.85,1.75],[.05,.42,0],50]})}],
[L[10],(t,u,k)=>{const r=ss(seg(t,ut('NUR DIE HAND AUS.')-.4,ut('NUR DIE HAND AUS.')+1.6));kabine(t,{y:.33,lt:.75+.1*Math.sin(t*6),lx:.3,lz:1.05,klar:1,dim:.72,f:t<ut('GANZ VORSICHTIG.')?'dn':'g',hd:[.28,.12,0],zitt:.003,arm:kk=>kk>0?[[.46,-.08,.3],[lerp(.4,.28,r),lerp(-.1,-.42,r),lerp(.45,.82,r)],.08]:[[-.46,-.1,.2],[-.28,-.02,.42],.4],cam:[[-.35+.2*k,1.05,2.45-.3*k],[.1,.26,.3],52]})}],
[L[11],(t,u,k)=>treffen(u,auf-L[11]-.1,false)],
[ut('EIN GESICHT.'),(t,u,k)=>treffen(t-L[11],auf-L[11]-.1,true)],
[L[12],(t,u,k)=>kabine(t,{y:.33,lt:.55,dim:1,f:u<.7?'b':'so',traen:1,hd:[.1,.05*Math.sin(t*9),0],zitt:.012,arm:'um',cam:[[.02,.68,1.12-.12*k],[0,.6,0],42]})],
[L[13],(t,u,k)=>grund(t,{fenster:1,taucher:[{p:[2.4,4.2,4.4],r:[.1,-1.2,0],s:1.1,pose:{c:.3},l:2.2}],cam:[[8,6,18.5],[.9,4.0,1],56]}),t=>er(t,L[13],'GEFUNDEN')],
[ut('ABER WENN ER'),(t,u,k)=>grund(t,{leer:1,nah:10,weit:60,koch:{p:[.0,lerp(4,15,ss(k)),2],r:[-.2,.3,.06*Math.sin(t*3)],s:1.5,f:'up',pose:schwimm(t*1.2,{kopf:[-.35,0,0]})},blasen:[0,lerp(5,16,ss(k)),2],bw:1.2,cam:[[.6,lerp(2.6,12,ss(k)),8.6],[0,lerp(5,15.6,ss(k)),2],58]}),t=>{const q=ss(seg(t,ut('ABER WENN ER'),ENDE-.9));feld('TIEFE',Math.round(30*(1-q*.8))+' METER',660,360,t>ut('STIRBT ER.')?RO:'#fff');rand(.75*seg(t,ut('SCHWIMMT,'),ut('STIRBT ER.')+.4))}]
]);
