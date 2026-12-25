// kleine gemeinsame Werkzeugkiste (deterministisch)
const TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>clamp((t-a)/(b-a)),ss=x=>x*x*(3-2*x),eo=x=>1-Math.pow(1-x,3),ei=x=>x*x*x,eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,back=x=>1+2.70158*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2);
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)},vn=x=>{const i=Math.floor(x),f=x-i;return lerp(hash(i),hash(i+1),ss(f))*2-1};
const elastic=(x,a=1,f=3.2,d=5)=>x<=0?0:x>=6?1:1-Math.exp(-d*x)*Math.cos(TAU*f*x)*a;
// Keyframes: [[t,wert|[werte],ease]]
function kf(t,K){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++){if(t<K[i][0]){const u=(K[i][2]||eio)((t-K[i-1][0])/(K[i][0]-K[i-1][0])),a=K[i-1][1],b=K[i][1];return Array.isArray(a)?a.map((x,j)=>lerp(x,b[j],u)):lerp(a,b,u)}}return K[K.length-1][1]}
