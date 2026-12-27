"""Ton des Stiltests: DAUER=<s> python3 klang.py stil stimme48.wav bild.mp4 ziel.mp4. Zeiten nur aus folge00/zeiten.js. Alles erzeugt, lizenzfrei. Keine Schreie, kein Originalton."""
import os,sys,re,json
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../../../studio/stile')
from tonlib import *
STIL,vo,bild,ziel=sys.argv[1:]; s=open(H+'/folge00/zeiten.js').read(); L=json.loads(re.search(r'L=(\[.*?\]),GR',s)[1]); G=json.loads(re.search(r'GR=(\[\[.*?\]\])',s)[1])
MU,FX=Bus(),Bus(); a=FX.add; aus=G[2][2]                                   # aus = Licht faellt aus
hue=lambda d,x=.4,y=.4:np.clip(T(d)/x,0,1)*np.clip((d-T(d))/y,0,1)
rau=lambda d,lo,hi:norm(flt(nz(d),'band',[lo,hi]))
sinus=lambda f,d,k=0:np.sin(2*np.pi*f*T(d))*np.exp(-T(d)*k)*np.minimum(1,T(d)*200)*np.clip((d-T(d))*60,0,1)
# Schiff in Fahrt, Wasser bricht ein
a(boom(2.8,30,1.8),0,.95); a(metal(2.4,92),.05,.30,-.4); a(creak(1.6,42),.2,.30,-.5); a(rau(aus,70,900)*hue(aus,.05,.5),0,.30,-.35); a(bubbles(aus,int(aus*14),200,800),0,.10,-.3)
a(norm(sinus(52,aus)+.5*sinus(104,aus))*hue(aus,.2,.1),0,.10)               # Maschine, endet mit dem Licht
for k in range(10): a(snap(),L[1]+k*.10,.07,.4)
# Durchsage, dann Ausfall Deck fuer Deck
a(marim(76,.9),L[2]-.05,.20,.2); a(marim(72,1.1),L[2]+.24,.20,.2)
for k in range(6): a(slap(),aus+k*.13,.30-.03*k,-.6+.24*k)
a(whoosh(1.1,120,2400,False),aus,.24); a(boom(2.4,28,1.6),aus+.75,.55)
for t in np.arange(aus+1.3,L[3]-.4,.75): a(sinus(680,.12,6),t,.06,.4)
# an Land: stiller Raum, Freizeichen, Tasten
for k in range(3): a(sinus((697,770,852)[k],.09)+sinus((1209,1336,1477)[k],.09),L[3]-.28+k*.13,.07,.2)
a(sinus(425,.75),L[3]+.3,.05,.2)
for t in np.arange(L[3]+.2,L[5]-.3,1.): a(snap(),t,.05,-.5)
a(boom(1.6,44,3.5),G[4][-1],.42)
# Neigung
d=max(1.6,L[6]-L[5]+.5); a(creak(d,33),L[5]-.05,.42,.3); a(metal(2.8,64),L[5]+.1,.32,.4); a(rau(d,40,260)*hue(d,.3,.5),L[5],.34); a(boom(3,26,1.3),L[5]+.1,.75)
# Uhr laeuft vor bis zum Befehl
e=G[6][-1]; n=22; [a(snap(),L[6]+(e-L[6])*(k/n)**.8,.08+.004*k,.0) for k in range(n)]
a(riser(e-L[6],60,170),L[6],.13); a(boom(3,32,1.3),e+.02,.80); a(metal(3,120),e+.02,.18)
MU.add(pad([26,33,38,41],aus+.2,.3,620),0,.50); MU.add(pad([25,37,44],L[3]-aus+.3,.3,520),aus,.44)
MU.add(pad([38,45,53],L[5]-L[3]+.2,.6,900),L[3],.40); MU.add(pad([26,33,37,41],e-L[5]+.3,.4,780),L[5],.55); MU.add(pad([26,38,45,50],D-e,.2,1000),e,.55)
for i in range(int((aus-.3)/.5)): MU.add(bass(26+(3 if i%8>5 else 0),.32),.3+i*.5,.20)
for i,m in enumerate((69,65,62,61)): MU.add(pluck(m,1.7,.2),L[3]+.4+i*.6,.13)
if STIL=='comic':
    for t in (.02,*L[1:]): a(paper(),t,.24); a(slap(),t+.05,.26)
if STIL=='ps2':
    for t in (L[1],L[3],L[4]): a(sq(69,.08,.25,14),t,.07,-.4); a(sq(76,.10,.25,12),t+.08,.07,-.4)
if STIL=='leitstand':
    for t in np.arange(.5,L[3]-.2,1.6): a(sinus(1180,.5,9),t,.09,.3)
    for x in L[1:]: [a(sinus(1700,.03),x+k*.055,.035) for k in range(5)]
if STIL=='modell':
    for t in (.05,L[4],L[6]): a(marim(50,1.2),t,.13); a(flt(slap(),'low',900),t,.22)
hall(MU,2.4,.25); hall(FX,2.0,.22); mische(MU,FX,vo,bild,ziel,float(os.environ.get('MUSIK','.5')))
