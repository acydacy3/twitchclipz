"""Ton des Stiltests: DAUER=<s> python3 klang.py stil stimme48.wav bild.mp4 ziel.mp4. Zeiten nur aus folge00/zeiten.js. Alles erzeugt, lizenzfrei."""
import os,sys,re,json
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../../../studio/stile')
from tonlib import *
STIL,vo,bild,ziel=sys.argv[1:]; s=open(H+'/folge00/zeiten.js').read(); L=json.loads(re.search(r'L=(\[.*?\]),GR',s)[1]); G=json.loads(re.search(r'GR=(\[\[.*?\]\])',s)[1])
MU,FX=Bus(),Bus(); a=FX.add; auf=G[3][2]-.15                              # auf = Kopf durchbricht das Wasser
hue=lambda d,x=.4,y=.4:np.clip(T(d)/x,0,1)*np.clip((d-T(d))/y,0,1)
rau=lambda d,lo,hi:norm(flt(nz(d),'band',[lo,hi]))
# unter Wasser: dumpfes Bett, Atemregler im Takt, Blasen
a(rau(auf,50,260)*hue(auf,.02,.12),0,.30); a(boom(2.4,34,2.2),0,.75)
t=.15
while t<auf-.6: a(flt(breath(True,.55),'band',[300,1800]),t,.20); a(bubbles(.7,16,280,1200),t+.6,.17,rng.uniform(-.4,.4)); t+=1.45
for k in range(5): a(snap(),L[1]+k*.14,.10); a(heart(),L[1]+.1+k*.0,.0)
a(boom(1.6,46,4),L[1],.40); a(creak(1.5,46),L[2]+.2,.14,-.5); a(whoosh(.8,200,1600,True),auf-.75,.24)
# auftauchen: Platschen, dann Hall und Tropfen
a(rau(.7,300,6000)*np.exp(-T(.7)*6),auf,.50); a(bubbles(.6,24,400,1800),auf,.2); a(breath(True,.7),auf+.28,.34)
for t in np.arange(auf+.8,L[5],.62): a(pop(rng.uniform(900,1500),rng.uniform(1800,2600),.05),t,.13,rng.uniform(-.8,.8))
# schwarz: fast Stille, ein Herzschlag, dann die Stimme
a(boom(2.6,30,1.8),L[4]+.15,.65)
for t in (L[4]+.75,L[4]+1.35): a(heart(),t,.55)
a(whoosh(.5,300,2500,True),L[5]+.35,.12); a(breath(False,.9),G[5][2]+.1,.20,.5)
# er lebt
a(boom(2.2,40,2),L[6],.50); a(heart(),L[6]+.55,.35); a(heart(),L[7]+.3,.28)
for k in range(12): a(snap(),G[7][1]+k*max(.03,(G[7][2]-G[7][1]+.2)/12),.09,.3)
a(boom(2.4,36,1.6),G[7][2]+.05,.55)
MU.add(pad([26,33,38],auf+.2,.4,520),0,.55); MU.add(pad([25,37,44],L[4]-auf+.2,.3,700),auf,.45)
MU.add(pad([26,38],L[6]-L[5]+.2,.5,420),L[5],.32); MU.add(pad([38,45,50,53,57],D-L[6],.5,1500),L[6],.62)
for i,m in enumerate((62,69,65,74)): MU.add(pluck(m,1.8,.2),L[6]+.25+i*.55,.17)
for i in range(int((auf-L[1])/.46)): MU.add(bass(26+(12 if i%8==6 else 0),.3),L[1]+i*.46,.20)
if STIL=='comic':
    for t in (.02,*L[1:4],auf,L[5]-.05,L[6],L[7]): a(paper(),t,.24); a(slap(),t+.05,.26)
if STIL=='pixel':
    for x in [0,*L[1:]]:
        for k in range(6): a(sq(83,.03,.5,40),x+k*.05,.040)
    a(nb(.4,10,8),auf,.18); [MU.add(tri([38,45,50,53][i%4],.24,3),L[1]+i*.23,.11) for i in range(int((auf-L[1])/.23))]; [a(sq(m,.16,.25,9),L[6]+.1+i*.11,.10) for i,m in enumerate((62,66,69,74))]
if STIL=='knete':
    for t in (L[1],L[3],L[6],L[7]): a(pop(240,520,.12),t,.18); a(marim(57,.8),t+.02,.10)
if STIL=='lampe':
    for t in (.05,G[5][0]): a(snap(),t,.28)                                # Schalter der Lampe
hall(MU,2.2,.24); hall(FX,2.6,.26); mische(MU,FX,vo,bild,ziel,float(os.environ.get('MUSIK','.5')))
