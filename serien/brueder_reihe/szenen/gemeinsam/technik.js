// Technik der Reihe: dieselbe Instanz wie im gelobten PS2-Test (darum weitergereicht, nicht kopiert: welt.js dort teilt Licht und Kamera). Dazu kleine Helfer fuer alle Folgen.
export*from'../../../brueder/szenen/ps2/technik.js';
import{T3,V,W,H,X,cam,v3,hdr,bild,NORM,Schein,kam}from'../../../brueder/szenen/ps2/technik.js';
export const mix=(a,b,u)=>Array.isArray(a)?a.map((x,i)=>mix(x,b[i],u)):a+(b-a)*u;
export const farbe=(o={})=>Object.assign(bild,NORM,o);                      // Farbstimmung je Einstellung, immer zuerst aufrufen
export const himmel=(S,o,m,u,w,wk)=>{const U=S.him.U;U.o.value.set(o);U.m.value.set(m);U.u.value.set(u);U.w.value.set(w).multiplyScalar(wk)};
export const SCHLAG=.6105;                                                 // Takt von Musik A in Sekunden
export const takt=(t,anker,n=1)=>anker+Math.round((t-anker)/SCHLAG*n)/n*SCHLAG;   // naechster Schlag (n=2: auch halbe) im Raster, das am Musikeinsatz "anker" haengt
// Kamera wie kam(...), dazu hub: schiebt das fertige Bild um diesen Anteil der Hoehe nach oben, damit Haende und Gesicht ueber dem Untertitelkasten (ab 68 % der Hoehe) liegen
export const kamera=(t,p,l,f=45,q=0,roll=0,hub=.12)=>{kam(t,p,l,f,q,roll);cam.aspect=W/H;cam.setViewOffset(W,H,0,hub*H,W,H)};
// Buehne: alle angemeldeten Figuren aus, nur die genannten an. buehne(S,[fig,eltern],...)
const ALLE=new Set();export const melde=(...f)=>{f.forEach(q=>ALLE.add(q));return f[0]};
export const buehne=(...L)=>{ALLE.forEach(q=>q.visible=false);L.forEach(([q,p])=>{p.add(q);q.visible=true;q.rotation.set(0,0,0);q.position.set(0,0,0)})};
// Staubwolke als Funktion der Zeit: w.setz(pos,s) mit s = Sekunden seit dem Aufschlag
export function Staub(S,n=12,c='#b79c74'){const g=new T3.Group();S.add(g);const q=[...Array(n)].map((_,i)=>{const e=Schein(g,c,[0,0,0],.1,0);e.material.blending=T3.NormalBlending;e.renderOrder=4;return e}),kr=[...Array(n)].map((_,i)=>{const m=new T3.Mesh(new T3.IcosahedronGeometry(1,0),new T3.MeshLambertMaterial({color:'#8a7150'}));g.add(m);return m});g.setz=(p,s,k=1)=>{g.visible=s>=0&&s<.9;if(!g.visible)return;g.position.set(...p);q.forEach((e,i)=>{const a=i/n*TAU+hash(i)*.8,r=(.05+.17*(1-Math.exp(-s*7))*(.6+hash(i+4)))*k;e.position.set(Math.cos(a)*r,(.02+.16*(1-Math.exp(-s*4))*hash(i+8))*k,Math.sin(a)*r);e.scale.setScalar((.07+.20*s)*k);e.material.opacity=.50*clamp(s/.04)*(1-seg(s,.15,.9))});kr.forEach((m,i)=>{const a=hash(i+20)*TAU,v=(.35+.6*hash(i+30))*k,h=(1.1+1.1*hash(i+40))*Math.sqrt(k);const y=h*s-4.9*s*s;m.visible=y>-.02;m.position.set(Math.cos(a)*v*s+Math.cos(a)*.05,y,Math.sin(a)*v*s+Math.sin(a)*.05);m.scale.setScalar((.005+.006*hash(i+50))*k);m.rotation.set(s*9+i,s*7,0)})};return g}
// Ablauf: folge([[Beginn in s, (t,u)=>{...}],...]) u = Sekunden seit Beginn. Jede Szene ruft am Ende male(S,t) und gibt das Anzeige-Objekt zurueck (siehe anzeige.js). Ueberblenden: [Beginn,f,Dauer]
const alt=document.createElement('canvas');alt.width=W;alt.height=H;
export function folge(S,zeige,vor=()=>{}){window.render=t=>{t=Math.min(t,ENDE);let i=S.length-1;while(i>0&&t<S[i][0]-1e-6)i--;const d=S[i][2]||0,u=t-S[i][0];if(d&&i&&u<d){S[i-1][1](t,t-S[i-1][0]);alt.getContext('2d').drawImage(X.canvas,0,0)}const A=S[i][1](t,u)||{};if(d&&i&&u<d){X.globalAlpha=1-ss(u/d);X.drawImage(alt,0,0);X.globalAlpha=1}zeige(t,A)};document.fonts.load('40px F').then(()=>{vor();window.render(0);window.READY=true})}
