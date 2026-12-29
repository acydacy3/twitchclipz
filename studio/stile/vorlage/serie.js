// PLATZHALTER fuer eine neue Reihe: gemeinsame Bausteine aller Folgen (Orte, Figuren, Untertitel). Bilder ersetzen, Geruest behalten.
// Fertige Bausteine zum Abschauen: PS2 serien/concordia/szenen/serie.js · Comic serien/erasto/szenen/serie.js
const W=1080,H=1920,X=document.getElementById('c').getContext('2d'),G=(i,j=0)=>GR[i][j];
function himmel(t){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1a30');g.addColorStop(1,'#2a4a66');X.fillStyle=g;X.fillRect(0,0,W,H);for(let i=0;i<40;i++){const y=(hash(i)*H+t*420*(1+hash(i+9)))%H;X.fillStyle='rgba(190,220,255,.5)';X.fillRect(hash(i+3)*W,y,5,70)}}
function welle(t,y,x){for(let k=0;k<3;k++){X.fillStyle=['#1c4a70','#173d5e','#102c46'][k];X.beginPath();X.moveTo(0,H);for(let q=0;q<=W;q+=20)X.lineTo(q,y+k*110+46*Math.sin((q+x*(1+k*.4))/120+t*2.4+k));X.lineTo(W,H);X.fill()}}
function figur(x,y,s,t){X.save();X.translate(x,y+22*Math.sin(t*3));X.scale(s,s);X.rotate(.08*Math.sin(t*2.3));X.fillStyle='#e8743b';X.fillRect(-45,-170,90,170);X.fillStyle='#e9b48c';X.beginPath();X.arc(0,-215,44,0,TAU);X.fill();X.restore()}
function unter(t){const c=UT.find(u=>t>=u[0]&&t<u[2]);if(!c)return;let z=c[3]?118:104;X.font=z+'px F';z=Math.min(z,z*900/X.measureText(c[1]).width);X.font=z+'px F';X.textAlign='center';X.lineJoin='round';X.lineWidth=z*.17;X.strokeStyle='rgba(0,0,0,.92)';X.strokeText(c[1],540,1470);X.fillStyle=c[3]?'#ffcf5a':'#fff';X.fillText(c[1],540,1470)}
window.READY=false;      // render.mjs wartet auf READY, bis die Schrift geladen ist
function folge(S){window.render=t=>{let i=0;L.forEach((a,k)=>{if(t>=a-.04)i=k});S[Math.min(i,S.length-1)](t,t-L[i])};document.fonts.load('100px F').then(()=>window.READY=true)}
