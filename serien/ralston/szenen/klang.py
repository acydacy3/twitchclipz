"""Ton des Stiltests, vollstaendig erzeugt. DAUER=<s> python3 klang.py stil stimme48.wav bild.mp4 ziel.mp4
Gleiches Geruest fuer alle Stile (Fels, Atem, Wind, ernste Musik), dazu wenige Klaenge, die nur zum Stil gehoeren."""
import os,sys,re,json
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'../../../studio/stile'))
from tonlib import *
STIL,vo,bild,ziel=sys.argv[1:]; Z=json.loads(re.search(r'Z=(\{.*?\})',open(f'{H}/zeiten.js').read())[1]); MU,FX=Bus(),Bus(); K=Z['krach']; U=Z['ueber']; N2=Z['und2']; a=FX.add
huelle=lambda d,x=.4,y=.5:np.clip(T(d)/x,0,1)*np.clip((d-T(d))/y,0,1)
def wind(d,lo,hi): t=T(d); return norm(flt(nz(d),'band',[lo,hi])*(1+.4*np.sin(2*np.pi*.6*t)+.25*np.sin(2*np.pi*1.7*t+1))*huelle(d))
def rumpeln(d): t=T(d); return norm(flt(nz(d),'low',160)*(1+.7*np.sin(2*np.pi*11*t))+.5*flt(nz(d),'band',[300,1400])*(rng.random(len(t))>.55))*huelle(d,.25,.08)
def stein(p=1.): t=T(.14); return norm(flt(nz(.14),'band',[900*p,3800*p])*np.exp(-t*60)+.7*np.sin(2*np.pi*620*p*t)*np.exp(-t*70))
def mahlen(d): t=T(d); return norm(flt(creak(d,38),'low',900)+.6*flt(nz(d),'band',[180,900])*(1+.8*np.sin(2*np.pi*19*t)))*huelle(d,.06,.15)
def pressen(d=.7): t=T(d); f=112*(1-.12*t/d)*(1+.02*np.sin(2*np.pi*9*t)); s=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)); return norm(flt(s,'band',[260,1100])*.7+.7*flt(nz(d),'band',[400,2200]))*np.sin(np.pi*t/d)**.8
# Fels loest sich, faellt, schlaegt ein
a(rumpeln(K-.05),.0,.42); a(riser(K,60,190),0,.16)
for k in range(12): a(stein(rng.uniform(.8,1.5)),.15+k*(K-.5)/12,.12+.02*k,rng.uniform(-.6,.6))
a(breath(True,.45),K-1.0,.30,.3); a(whoosh(.6,1800,160,True),K-.62,.55); a(boom(2.6,31,2.0),K,1.25); a(mahlen(.9),K+.02,.55,-.3); a(flt(slap(),'low',1500),K,.9)
for k in range(12): a(stein(rng.uniform(.6,1.4)),K+.12+rng.exponential(.35),.16*rng.uniform(.4,1),rng.uniform(-.8,.8))
a(wind(1.4,500,5000)*np.exp(-T(1.4)*2),K+.05,.22); a(breath(False,.7),K+.30,.40,.3); a(heart(),Z['ein2']+.25,.40); a(heart(),Z['ein2']+.62,.34)
# drei vergebliche Versuche, jeder kraeftiger
for i,k in enumerate(('zieht','drueckt','tritt')): a(pressen(.75),Z[k]+.02,.17+.03*i,.35); a(mahlen(.6),Z[k]+.05,.20+.05*i,-.3)
for u in(0,.62): 
    if Z['tritt']+.12+u<Z['nichts']+.1: a(flt(slap(),'low',1300),Z['tritt']+.10+u,.75,-.4); a(boom(.8,55,7),Z['tritt']+.10+u,.45); a(stein(.8),Z['tritt']+.2+u,.2,-.3)
for k in range(4): a(breath(k%2==0,.55),Z['nichts']+.55+k*.62,.16,.25)
a(heart(),Z['sich']+.25,.36)
# Gewicht, Hoehe, Wueste
a(boom(2.2,33,2.4),Z['dreihundert'],.75); a(creak(1.1,44),Z['kilo'],.18,-.4); a(wind(N2-U+.3,250,1500),U,.24); a(riser(N2-U-.2,95,420),U+.25,.15)
a(wind(D-N2+.2,300,2200),N2,.22); a(boom(3,29,1.4),Z['wo'],.40)
# Musik: tiefes Bett, Puls, Viertonmotiv, oben offen
MU.add(pad([26,38,41],K+.1,.3,650),0,.55); MU.add(pad([26,33,38,45],Z['nichts']-K+.4,.05,800),K,.55); k=0; t=Z['aron']
while t<Z['nichts']-.1: MU.add(bass(26+(12 if k%8 in(3,6) else 0),.26),t,.28); t+=.23; k+=1
MU.add(pad([26,38],Z['rund']-Z['nichts']+.4,.3,500),Z['nichts'],.34); MU.add(pad([25,37,44],U-Z['rund']+.4,.1,750),Z['rund'],.52); MU.add(pad([26,38,45,50,53],N2-U+.4,.9,1500),U,.50); MU.add(pad([38,50,53,57,62],D-N2,.5,1500),N2,.50)
for i,m in enumerate((62,69,70,65)): MU.add(pluck(m,1.6,.25),Z['aron']+i*.6,.15); MU.add(pluck(m-0,1.8,.2),U+.3+i*.55,.14); MU.add(pluck((74,72,69,65)[i],2.0,.15),N2+.3+i*.55,.12)
# nur zum Stil
if STIL=='comic':
    for t in(K,Z['zieht']-.12,Z['er1']-.05,Z['er2']-.05,Z['nichts']-.1,Z['bewegt'],Z['rund']-.05,Z['ueber']-.05,N2): a(paper(),t,.26); a(slap(),t+.05,.26)
if STIL=='zeichentrick':
    for t in(.25,Z['dreihundert'],Z['wo']-.1): a(pop(320,900),t,.22)
if STIL=='bilderbuch':
    for t in(Z['aron'],Z['nichts']-.1,Z['rund']-.05,Z['ueber']-.05,N2-.02): a(paper(.32),t,.50); a(whoosh(.34,700,5000,False),t,.20)
    for i,m in enumerate((74,77,81,86)): MU.add(marim(m,1.1),N2+.5+i*.28,.14)
if STIL=='pixel':
    W=[Z[k] for k in('ein','loest','und1','seinen','aron','zieht','er1','er2','nichts','bewegt','rund','halten','ueber','dreissig','und2','weiss')]
    for t in W:
        for k in range(6): a(sq(83,.03,.5,40),t+k*.045,.045)
    a(nb(.5,24,7),K,.4)
    for k,m in enumerate((50,47,43)): a(sq(m,.22,.25,8),(Z['zieht'],Z['drueckt'],Z['tritt'])[k]+.5,.12)
    for i in range(18): MU.add(tri([38,45,50,53][i%4],.22,3),Z['aron']+i*.19,.12)
if STIL=='ps2':
    for k in('zieht','drueckt','tritt'): a(pop(700,1100,.06),Z[k]-.05,.20,-.4); a(sq(45,.16,.5,9),Z[k]+.50,.10,-.4); a(sq(40,.22,.5,8),Z[k]+.60,.10,-.4)
    for i in range(9): a(snap(),Z['rund']+i*.13,.09,.5)
    for i in range(12): a(snap(),U+1.0+i*.13,.06,-.5)
    for i in range(3): a(np.sin(2*np.pi*1150*T(.12))*np.exp(-T(.12)*18),N2+.25+i*.75,.10,-.3)
if STIL=='lowpoly':
    a(nb(.35,9,9),K,.25)
    for i in range(24): MU.add(sq([50,57,62,65,69,65,62,57][i%8],.20,.25,10),N2+i*.115,.045)
    for i in range(6): a(marim(62+i*3,.5),Z['ueber']+1.05+i*.24,.12)
hall(MU,2.2,.24); hall(FX,1.7,.22); mische(MU,FX,vo,bild,ziel,float(os.environ.get('MUSIK','.56')))
