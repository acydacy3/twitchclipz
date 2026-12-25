"""Ton Testclip innen. DAUER=18 python3 klang.py stimme48.wav bild.mp4 ziel.mp4"""
import os,sys
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../studio/stile'))
from tonlib import *
MU,FX=Bus(),Bus(); HIT=(9.78,12.05,12.47,12.89)
def bett(d,g,t0): t=T(d); MU.add(norm(np.sin(2*np.pi*36.7*t)+.7*np.sin(2*np.pi*36.95*t)+.35*np.sin(2*np.pi*73.6*t)+.5*norm(flt(nz(d),'low',160)))*np.clip(t*2,.3,1)*np.clip((d-t)*9,0,1),t0,g)
def tropfen(): t=T(.16); return norm(np.sin(2*np.pi*np.cumsum(900+1500*t/.16)/SR)*np.exp(-t*30))
# Luftblase: enger Raum, Atem, Tropfen. Draussen: weite Tiefe
bett(9.5,.40,0); MU.add(pad([50,53,57],6.8,1.4,850),3.0,.13); MU.add(pad([45,52,56],2.7,1.0,1000),6.9,.13)
FX.add(boom(1.8,42,3),0,.5)
for i,(a,b,g) in enumerate(((.15,1,.13),(1.45,0,.12),(2.6,1,.09),(7.0,0,.12),(8.3,1,.13))): FX.add(breath(b),a,g)
for a,p in((.9,-.5),(1.7,.6),(2.75,-.2),(7.6,.5),(8.5,-.6),(9.3,.3),(11.0,.5),(13.6,-.4),(14.4,.2)): FX.add(tropfen(),a,.09,p)
FX.add(whoosh(.7,200,2500,False),2.95,.24); FX.add(boom(2.2,32,2.4),3.1,.5); FX.add(bubbles(3.2,40,260,900),3.4,.08,.4); FX.add(creak(2.0,48),4.6,.11,-.4)
for t0 in(3.15,7.0): FX.add(sq(81,.07,.5,25),t0,.06); FX.add(sq(88,.09,.5,20),t0+.07,.06)
FX.add(sq(88,.12,.5,14),5.5,.09); FX.add(whoosh(.5,300,2500),6.75,.18)
for k in range(12): FX.add(snap(),7.1+.62*(1-(1-k/12)**.6),.06)
# Stille ab 9.3, dann Schlaege gegen den Rumpf
for i,h in enumerate(HIT):
    g=1.0 if i==0 else .8; FX.add(metal(2.6,142),h,.42*g,(-.2,-.4,.4,0)[i]); FX.add(boom(1.5,50,5),h,.85*g); FX.add(slap(),h,.45*g)
    for k in range(5): FX.add(tropfen(),h+.45+k*.06,.06,rng.uniform(-.7,.7))
FX.add(breath(True,.5),10.05,.24)
for t0,g in((10.4,.26),(11.2,.30),(13.35,.32),(14.0,.36)): FX.add(heart(),t0,g)
# Licht: Waerme
FX.add(riser(1.5,190,520),13.25,.13); FX.add(bubbles(1.6,30,300,1100),14.6,.14); MU.add(pad([50,57,62,66],3.3,.5,2100),14.7,.34); MU.add(pad([69,74,78],3.0,.7,3500),14.95,.10)
FX.add(whoosh(.5,300,3500),15.8,.22); FX.add(bubbles(1.3,60,250,1300),15.98,.26); FX.add(boom(1.8,38,3),15.97,.45); FX.add(breath(True,.6),15.3,.18)
hall(MU,2.4,.28); hall(FX,1.7,.24)
mische(MU,FX,sys.argv[1],sys.argv[2],sys.argv[3],1.0)
