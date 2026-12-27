# Ton Folge 1. G(i,j) = Anfang von Zeile i, Gruppe j (wie im Bild). Unter Wasser dumpf, in der Kammer Bach und Tropfen, genau eine Stille nach „bewusstlos“
MUSIK=.62
def tief(a,b,g=1): d=b-a+.2; f(norm(flt(nz(d),'band',[45,260]))*hu(d,.08,.2),a,.26*g)
def bach(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[350,2600])*(1+.35*np.sin(2*np.pi*1.3*t)+.25*np.sin(2*np.pi*3.7*t+1)))*hu(d,.25,.25),a,.075*g,.3); f(bubbles(d,int(9*d),420,1100),a,.05*g,-.3)
def ufer(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[300,1700])*(1+.7*np.sin(2*np.pi*.55*t)))*hu(d,.2,.25),a,.08*g); [f(pluck(m,.18,.9),a+x,.03,p) for x,m,p in((.35,98,.6),(.47,101,.6),(1.5,96,-.5))if x<b-a]
def platsch(t,g=.4): f(norm(flt(nz(.8),'band',[300,6000])*np.exp(-T(.8)*6)),t,g); f(bubbles(.7,26,380,1700),t+.06,.2*g/.4)
def tropf(t,g=.16): f(tropfen(),t,g,r()); f(tropfen(),t+.13,g*.35,r())
def regler(a,b,g=.16,s=1.35,n=16):                                               # Luft holen, Blasen
    x=a
    while x<b-.4: f(flt(breath(True,.5),'band',[300,1800]),x,g); f(bubbles(.6,n,260,1150),x+.5,g*.85,r(-.4,.4)); x+=s
def schlag(t,g=.2): f(paper(),t,g*.9); f(slap(),t+.04,g)
ENDW=lambda s:[b for a,x,b,c in UT if x==s][0]; PF=ENDW('SEINE LAMPE DURCH,')-.60
AUS=ENDW('BEWUSSTLOS.')-.45                                                   # Wortende
STILLE=[(AUS+.06,L[6]-.03)]
szenen([(0,tief),(L[1],ufer),(G(1,2),tief),(L[2],ufer),(L[3],tief,1.1),(L[5],tief,.7),(L[6],bach,.6),(L[7],bach,1.2),(L[8],bach,.5),(L[9],bach,.45),(L[10],bach,.8),(L[11],ufer,1.3),(G(11,2)+.45,tief,1.1)])
# 1 Flosse weg, Kopf herum, das Licht geht zu
f(boom(2.0,34,2.4),0,.45); f(whoosh(.55,150,1400,False),.02,.34,.4); f(bubbles(.9,22,300,1200),.15,.2,.5); f(whoosh(.35,300,3000,True),G(0,2)-.14,.24); f(rumpeln(.45),G(0,2)+.1,.26); f(boom(1.8,30,2.2),G(0,3),.7); f(slap(),G(0,3),.2); f(heart(),G(0,3)+.35,.35)
# 2 Sprung, Jagd, hinein
schlag(L[1]-.02,.14); platsch(L[1]+.66,.42); schlag(G(1,2)-.03); regler(G(1,2)+.05,G(1,5),.13); f(whoosh(.5,200,1800,True),G(1,2)+.62,.2,.5); schlag(G(1,3)-.03); f(whoosh(.7,150,1300,False),G(1,3)+.1,.2); f(snap(),G(1,4),.26); f(boom(2.4,32,2.0),G(1,4)+.02,.5); schlag(G(1,5)-.03,.17); f(pop(700,260,.12),G(1,5)+.36,.2)
# 3 Gesicht, Griff, Vater
schlag(L[2]-.03); schlag(G(2,1)-.03); f(creak(.35,60),G(2,1)+.18,.14); f(stein(1.3),G(2,1)+.42,.22); schlag(G(2,2)-.03,.16); platsch(G(2,5)-.05,.13); platsch(G(2,5)+.58,.16)
# 4 Umkehr, tasten
f(whoosh(.5,200,2200,True),L[3]+.30,.24); f(flt(hack(.6),'low',2600),L[3]+1.05,.16,.4); regler(L[3]+.1,L[4]-.2,.15,1.05,14)
for i in(1,2,3):
    a=G(3,i)-.04; schlag(a,.18); [f(flt(slap(),'low',1100),a+x,.2,(-.5,.5,0)[i-1]) for x in(.27,.76)]; f(stein(.7),a+.30,.12)
f(rumpeln(.9),G(3,3)+.3,.12); herz(G(3,1),L[4]-.1,.62,.26)
# 5 Blasen werden weniger, die Nadel faellt
schlag(L[4]-.03,.15); regler(L[4],G(4,1),.17,.9,20); schlag(G(4,1)-.03,.15); regler(G(4,1)+.05,G(4,2),.13,1.2,7); schlag(G(4,2)-.03,.15); zaehl(G(4,2)+.05,10,.10); f(riser(1.1,90,180),G(4,2)+.02,.07); alarm(G(4,4)); alarm(G(4,4)+.32); f(boom(1.6,36,2.4),G(4,4),.4); herz(L[4],L[5]-.1,.55,.26)
# 6 letzte Blase, dann nichts
f(breath(False,.8),L[5]-.02,.16); f(heart(),L[5]+.1,.34); f(heart(),L[5]+.85,.22); f(bubbles(.25,3,240,420),L[5]+.35,.2)
# 7 wach
f(breath(True,.75),L[6]+.04,.38); f(flt(slap(),'low',1600),G(6,1)+.14,.26); tropf(G(6,1)+.42,.34); f(breath(False,.8),G(6,1)+.6,.16)
# 8 Kammer
for x in(.35,.9,1.7,2.5,3.1,3.8): tropf(L[7]+x,.12)
f(boom(2.6,31,1.6),L[7]+.1,.34); f(breath(True,.6),L[7]+.3,.13)
# 9 die Linie reisst
tropf(L[8]+.4,.1); [f(snap(),L[8]+.12+i*.11,.05,-.5+i*.06) for i in range(9)]; f(flt(pop(500,160,.16),'low',2000),G(8,1)+.05,.24); f(boom(2.0,33,2.0),G(8,1)+.05,.35); tropf(G(8,2)+.5,.12)
# 10 Lampe
for i,x in enumerate((.08,.22,.31,.47,.60,.68,.81,.93)): f(sq(33,.05,.2,8)*.8,L[9]+x,.06); f(snap(),L[9]+x,.05)
f(pop(240,70,.16),PF,.55); f(slap(),PF,.4); f(rausch(.7,900,7000,5),PF+.02,.16); f(boom(2.8,28,1.5),PF+.05,.62)
herz(PF+.8,L[10]-.3,1.05,.24); tropf(G(9,2)+.5,.13); f(breath(True,.7),G(9,2)+.2,.09); f(boom(2.0,30,2.0),G(9,4),.3); tropf(G(9,4)+.9,.12)
# 11 Luft, Wasser, kein Weg
f(breath(True,.45),L[10]-.05,.16); f(breath(False,.7),L[10]+.35,.24); platsch(G(10,1),.24); [tropf(G(10,1)+x,.13) for x in(.35,.6,.9,1.15)]; f(boom(2.6,30,1.6),G(10,2),.42); tropf(G(10,3)+.45,.12)
# 12 draussen, zurueck ins Loch
schlag(L[11]-.03,.16); f(whoosh(.6,160,1600,True),G(11,2)+.02,.30); platsch(G(11,2)+.52,.16); f(boom(2.4,32,1.6),G(11,2)+.60,.34); f(bubbles(1.0,14,280,1000),G(11,2)+.7,.14)
# Musik: Enge, kurz Licht beim Vater, nach der Stille fast nur ein Ton
folgeM(0,L[1],ENG[:1],.5); folgeM(L[1],G(1,3),HELL[:2],.32,1500); folgeM(G(1,3),L[2],MOLL[:2],.42); folgeM(L[2],L[3],HELL[:2],.34,1600); motiv(G(2,2),.12)
folgeM(L[3],L[5],ENG+MOLL[2:3],.50); puls(L[3],L[4],26,.23,.24); puls(L[4],L[5]-.1,26,.18,.28); M(L[5],AUS,[26,38],.35,420,.2)
M(L[6]+.3,L[7],[38,45],.22,700); folgeM(L[7],L[9],[MOLL[0],MOLL[2]],.36); motiv(L[8]+.3,.08,(57,60,56,53),.7); M(L[9],PF,ENG[0],.38); M(PF+.5,L[10],[26,33],.28,380,1.2)
folgeM(L[10],L[11],[MOLL[3],MOLL[1]],.34); M(L[11],G(11,2)+.5,HELL[0],.40,1700,.15); M(G(11,2)+.5,D,ENG[0]+[56],.42,900,.3); motiv(G(11,2)+.75,.12,(62,65,69),.4)
