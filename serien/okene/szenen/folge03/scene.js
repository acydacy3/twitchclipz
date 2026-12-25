import{v,PI,GO,RO,ut,kam,SITZ,schwimm,kabine,gang,grund,ort,er,see,raum,flasche,blut,balken,feld,gross,laut,beute,kopfe,blitz,rand,dunkel,folge,tx,pan}from'../welt.js';
// Folge 3: Der eigene Atem
const atem=(t,p=2.6)=>(t%p)/(p*.62);
const hud=(s,g)=>{balken('SAUERSTOFF',60,960,s,'#7fe0d4');X_(g)};const X_=g=>{pan(60,330,960,112);tx('CO2',84,392,46,'#ffd0b0','left');const n=33;for(let i=0;i<n;i++){const on=i/n<g;C.fillStyle=on?(i/n>.7?'#ff5a3c':'#ffb04a'):'rgba(255,255,255,.14)';C.fillRect(84+i*27.6,406,21,20)}};
const C=document.getElementById('c').getContext('2d');
const gift=ut('GIFTIGER.'),h56=ut('NACH 56 STUNDEN'),angst=ut('WER ANGST HAT,'),krebs=ut('IM DUNKELN'),frau=ut('AN SEINE FRAU.'),hoert=ut('ETWAS.');
folge([
[0,(t,u,k)=>kabine(t,{y:.33,dim:.8,f:t<2.2?(t<1?'dn':'g'):'bo',hd:[t<1?.2:0,0,0],hauch:t>2.2?(t-2.2)/1.5:null,cam:[[.12-.1*k,.68,1.35-.3*k],[0,.58,0],46]})],
[L[1],(t,u,k)=>grund(t,{fenster:1,cam:[[lerp(-14,-8,ss(k)),lerp(8.5,6.4,ss(k)),lerp(27,17.5,ss(k))],[lerp(.6,.2,k),3.6,.4],56]}),t=>er(t,L[1]+.3)],
[ut('SIE IST GUT'),(t,u,k)=>kabine(t,{y:.33,dim:1.15,f:'up',arm:'hoch',cam:[[-.5,.75,2.35],[.05,.72,-.2],58]}),t=>{const q=eo(seg(t,ut('EINEN METER HOCH.')-.1,ut('EINEN METER HOCH.')+.35));const a=ort([-.62,1.55,0]),b=ort([-.62,.06,0]);C.strokeStyle=GO;C.lineWidth=10;C.beginPath();C.moveTo(a[0],a[1]);C.lineTo(a[0],lerp(a[1],b[1],q));C.stroke();for(const y of[a[1],lerp(a[1],b[1],q)]){C.beginPath();C.moveTo(a[0]-34,y);C.lineTo(a[0]+34,y);C.stroke()}if(q>.6)tx('1 METER',a[0]+50,(a[1]+b[1])/2-90,64,GO,'left')}],
[L[2],(t,u,k)=>kabine(t,{y:.33,dim:1,f:'bo',hd:[0,-.25,0],hauch:atem(t-L[2]-.5,1.35),co2:.15+.45*k,nebel:t>gift?'#1c1a10':null,cam:[[.5,.8,1.75-.15*k],[.08,.68,0],52]}),t=>hud(.78-.04*seg(t,L[2],L[3]),lerp(.12,.4,seg(t,L[2]+1,L[3])))],
[L[3],(t,u,k)=>kabine(t,{y:.33,dim:.9,f:'dn',hd:[.2,.1,0],co2:.5+.2*k,nebel:'#1c1a10',warm:1,cam:[[-.6,.95,1.9-.2*k],[0,.72,0],52]}),t=>{X_(lerp(.05,.7,ss(seg(t,L[3]+.3,h56+.2))));const n=Math.round(56*ss(seg(t,L[3]+.3,h56+.1)));gross(n+' STUNDEN',560,130,n>=56?GO:'#fff')}],
[L[4],(t,u,k)=>kabine(t,{y:.33-.10*seg(u,1.4,3),dim:.85-.4*k,f:u<1.3?'dn':'b',hd:[.15+.35*seg(u,1.3,2.6),0,.25*seg(u,1.2,2.6)],co2:.9,nebel:'#241d0c',warm:1,cam:[[.1,.75,1.6],[0,.70,0],50],roll:.12*Math.sin(u*1.4)*k}),t=>{X_(lerp(.7,1,seg(t,L[4],L[4]+.8)));gross(Math.round(lerp(56,79,ss(seg(t,L[4],L[4]+.7))))+' STUNDEN',560,130,RO);rand(.35*seg(t,L[4]+1,L[5]),'60,40,0')}],
[L[5],(t,u,k)=>kabine(t,{y:.33,dim:.95,f:'g',zitt:.002,co2:.3,cam:[[0,.69,1.02-.1*k],[0,.665,0],40]})],
[angst,(t,u,k)=>kabine(t,{y:.33+.025*Math.sin(t*15),dim:1,f:t%.42<.2?'o':'bo',hd:[-.05,.2*Math.sin(t*8),0],zitt:.02,co2:.5,hauch:atem(t,.42),nebel:'#241a10',cam:[[.2,.7,1.35],[0,.58,0],46],q:.18}),t=>{X_(lerp(.3,.85,seg(t,angst+.2,L[6])));rand(.25+.2*Math.sin(t*14))}],
[L[6],(t,u,k)=>kabine(t,{y:.33,sitzt:1,dim:1.05,klar:1,wl:0,f:'dn',hd:[.3,0,0],arm:'um',zitt:.014,nebel:'#04121c',cam:[[-.35+.3*k,.55-.2*k,2.4-.25*k],[0,.05-.1*k,0],54]}),t=>rand(.3*seg(t,ut('DAS WASSER'),L[7]),'60,150,255')],
[L[7],(t,u,k)=>{const b=ut('EINE PLATTFORM,'),h=ss(seg(t,ut('UM HÖHER ZU SITZEN.')-.1,ut('UM HÖHER ZU SITZEN.')+.7));kabine(t,{y:.28+.42*h,sitzt:h>.02,brett:lerp(-.62,-.22,ss(seg(t,b-.3,b+.5)))-.0*h,dim:1.05,klar:1,wl:-.05,f:'dn',hd:[.25-.2*h,0,0],arm:h>0?'um':kk=>[[kk*.5,-.1,.2],[kk*.42,-.22+.05*Math.sin(t*8),.42],.6],cam:[[.55,.75,2.35],[0,.2+.15*h,0],56]})}],
[L[8],(t,u,k)=>kabine(t,{y:.33,dim:.85,f:'m',hd:[.05,.1*Math.sin(t*2),0],zitt:.012,cam:[[.08,.66,1.05],[0,.58,0],42]})],
[krebs,(t,u,k)=>kabine(t,{y:.33,dim:.95,klar:1,f:'dn',hd:[.4,-.2,0],arm:'ab',krebs:[[.30,.235,.02,-.9+.1*Math.sin(t*3),0,.62],[-.10,lerp(.0,.10,k),.27,.3,-1.35,.62],[lerp(.95,.55,k),.03,.45,-1.3,0,.75]],cam:[[.25,.85,1.75-.15*k],[.08,.34,.1],48]})],
[L[9],(t,u,k)=>kabine(t,{y:.33,dim:.7,f:'b',arm:'bet',hd:[.28,0,0],zitt:.005,cam:[[.35,.72,1.55-.15*k],[0,.45,0],46]})],
[frau-.3,(t,u,k)=>kabine(t,{y:.33,x:-.32,dreh:.35,dim:.62,warm:1,f:'r',arm:'bet',hd:[0,.35,0],zitt:.003,frau:ss(seg(u,0,.6)),cam:[[.12,.85,2.45-.1*k],[.2,.45,-.2],56]})],
[L[10],(t,u,k)=>kabine(t,{y:.33,sitzt:1,brett:-.62,wl:-.12,klar:1,dim:.85,f:'g',arm:'um',hd:[.1,-.3,0],co2:.35,cam:[[-.9,.95,1.9],[0,.62,0],54]}),t=>{gross('20 STUNDEN',560,130,'#fff');X_(.3)}],
[L[11],(t,u,k)=>kabine(t,{y:.28,sitzt:1,brett:-.67,wl:-.12,klar:1,dim:.7,f:'dn',arm:'um',hd:[.35,.2,.1],co2:.6,nebel:'#1c1a10',cam:[[.9,.85,1.8],[0,.58,0],54]}),t=>{gross('40 STUNDEN',560,130,GO);X_(.55)}],
[L[12],(t,u,k)=>kabine(t,{y:.24,dim:.6,f:'b',arm:'um',hd:[.35,0,.2],co2:.9,nebel:'#241d0c',zitt:.012,cam:[[.05,.7,1.6],[0,.62,0],50]}),t=>{gross('60 STUNDEN',560,130,RO);X_(.76);rand(.25)}],
[L[13],(t,u,k)=>{const h=t>hoert;kabine(t,{y:.30,dim:.75,f:h?'up':t<ut('HÖRT ER')?'b':'g',hd:[h?-.12:.1,h?.12:0,0],co2:.4,zitt:.003,hit:h?[hoert+.5,hoert+1.0]:[],cam:[[.03,.68,1.3-.22*k],[0,.58,0],46]})}]
]);
