# Ton Folge 4. G(i,j) = Anfang von Zeile i, Gruppe j. Kammer Bach, unter Wasser dumpf, draussen Ufer. Genau eine Stille zwischen „Ist da jemand?“ und „Ja.“
MUSIK=.62
def tief(a,b,g=1): d=b-a+.2; f(norm(flt(nz(d),'band',[45,260]))*hu(d,.08,.2),a,.26*g)
def bach(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[350,2600])*(1+.35*np.sin(2*np.pi*1.3*t)+.25*np.sin(2*np.pi*3.7*t+1)))*hu(d,.25,.25),a,.075*g,.3); f(bubbles(d,int(9*d),420,1100),a,.05*g,-.3)
def ufer(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[300,1700])*(1+.7*np.sin(2*np.pi*.55*t)))*hu(d,.2,.25),a,.08*g); [f(pluck(m,.18,.9),a+x,.03,p) for x,m,p in((.35,98,.6),(.47,101,.6),(1.5,96,-.5))if x<b-a]
def strasse(a,b,g=1): d=b-a+.2; f(norm(flt(nz(d),'band',[60,420]))*hu(d,.15,.3),a,.20*g); f(norm(flt(nz(d),'band',[900,2600]))*hu(d,.15,.3),a,.03*g)
def platsch(t,g=.4): f(norm(flt(nz(.8),'band',[300,6000])*np.exp(-T(.8)*6)),t,g); f(bubbles(.7,26,380,1700),t+.06,.2*g/.4)
def tropf(t,g=.16): f(tropfen(),t,g,r()); f(tropfen(),t+.13,g*.35,r())
def regler(a,b,g=.16,s=1.35,n=16):
    x=a
    while x<b-.4: f(flt(breath(True,.5),'band',[300,1800]),x,g); f(bubbles(.6,n,260,1150),x+.5,g*.85,r(-.4,.4)); x+=s
def schlag(t,g=.2): f(paper(),t,g*.9); f(slap(),t+.04,g)
def klack(t,g=.5): f(snap(),t,g*.7); f(flt(slap(),'low',2400),t+.01,g); f(boom(1.2,52,2.6),t,g*.8)
def ENDW(s): return [b for a,x,b,c in UT if s in x][0]
def blubb(t,g=.5): f(bubbles(.9,34,170,900),t,g,-.45); f(bubbles(.5,16,110,420),t+.05,g*.8,-.3); f(flt(pop(210,95,.16),'low',900),t+.02,g*.7,-.4)
BA=G(4,5)+.38; JA=G(6,0); P6=G(5,2)+.10; RUF=ENDW('JEMAND'); DREI=G(11,3)
STILLE=[(RUF+.01,JA-.02)]
szenen([(0,bach,.8),(L[1],bach,.9),(G(1,3),ufer),(G(1,5),bach,.8),(L[3],bach,.6),(L[3]+.55,tief,1.1),(L[4],tief),(P6,bach,.35),(JA,bach,.25),(L[7],bach,.5),(G(7,4),ufer,1.2),(L[8],tief,1.1),(L[9],tief,.6),(G(9,1),ufer,1.3),(L[11],ufer,.4)])
# 1 Ohr und Blasen
f(boom(2.0,33,2.2),0,.40); f(bubbles(1.0,22,220,900),.02,.26,-.45); blubb(.36,.62); f(bubbles(1.2,18,240,900),1.2,.24,-.4); f(whoosh(.5,700,200,False),G(0,2)-.05,.12); f(heart(),G(0,2)+.35,.26)
# 2 am Bach, draussen, drinnen
[tropf(L[1]+x,.13) for x in(.75,1.4,2.0)]; schlag(G(1,3)-.03,.13); f(slap(),G(1,3)+.12,.14); f(boom(2.2,31,1.7),G(1,5),.36); [tropf(G(1,5)+x,.12) for x in(.6,1.5)]; f(breath(False,.8),G(1,6)+.05,.13)
# 3 Gebet, Blubbern
f(breath(True,.5),L[2]+.05,.10); blubb(G(2,2)+.02,.60); f(bubbles(2.0,40,220,900),G(2,2)+.5,.24,-.4); f(breath(False,.7),G(2,3)+.35,.11)
# 4 unter die Flaeche
f(whoosh(.9,900,140,False),L[3]+.05,.26); platsch(L[3]+.30,.30); f(boom(2.4,31,1.7),L[3]+.55,.46); regler(G(3,1),L[4]-.05,.24,1.0,26)
# 5 Auftrag, Batterie
schlag(L[4]-.03,.13); regler(L[4]+.05,G(4,2),.11,1.1); schlag(G(4,2)-.03,.16); f(boom(1.8,34,2.0),G(4,2)+.18,.44); f(creak(.35,90),G(4,2)+.2,.10); schlag(G(4,3)-.04,.12); f(whoosh(.8,150,1100,False),G(4,3),.18); klack(BA,.60)
# 6 auftauchen, rufen
f(riser(P6-L[5]-.05,80,190),L[5]+.02,.09); f(bubbles(1.2,30,260,1100),L[5]+.1,.22); platsch(P6,.55); f(boom(1.8,36,2.2),P6,.40); f(breath(True,.6),P6+.25,.30); [tropf(P6+x,.12) for x in(.55,.95,1.4)]; f(whoosh(.7,300,1400,False),G(5,4)+.35,.08,.5)
# 7 die Antwort
f(boom(3.2,34,1.3),JA-.01,.80); [f(pluck(m,1.6,.6),JA+.02,.16,p) for m,p in((50,-.3),(57,.3),(62,0),(69,.2))]; f(whoosh(.18,400,2400,True),JA+.32,.12); klack(JA+.52,.34)
f(boom(2.0,44,2.0),G(6,1)-.05,.50); f(breath(True,.5),G(6,1)-.02,.26); f(slap(),G(6,1)-.05,.26)
# 8 Licht geht, Kopfschuetteln, Decke
schlag(L[7]-.03,.16); f(breath(False,.7),L[7]+.25,.16); f(whoosh(1.5,900,110,False),G(7,1)-.03,.24); tropf(G(7,2)+.35,.14); f(boom(2.4,30,1.6),G(7,3),.32); schlag(G(7,4)-.03,.14); schlag(G(7,5)+.18,.12); f(flt(slap(),'low',900),G(7,5)+.85,.40); f(paper(),G(7,5)+.83,.20)
# 9 zwei Lampen, zu dritt
f(boom(2.4,33,1.8),L[8]-.02,.36); f(whoosh(.9,140,900,False),L[8],.18); regler(L[8]+.2,G(8,3)-.1,.15,.95,20); f(whoosh(.7,160,1000,False),G(8,3),.18); regler(G(8,3)+.05,G(8,5)-.1,.12,.9); f(whoosh(.5,300,1200,True),G(8,5)-.05,.12); regler(G(8,5)+.1,L[9]-.4,.22,.85,18); f(riser(.9,140,420),L[9]-.75,.06)
# 10 Sonne, Mutter
f(riser(G(9,1)-L[9]-.05,160,520),L[9],.08); platsch(G(9,1)-.08,.42); f(breath(True,.7),G(9,1)+.05,.32); f(breath(False,.6),G(9,1)+.85,.16); [f(pluck(m,.9,.8),G(9,4)-.05+i*.05,.12,-.3+.2*i) for i,m in enumerate((57,62,66,69))]; f(boom(2.0,44,1.8),G(9,4)-.05,.34)
# 11 fuenfzehn Felder
schlag(L[10]-.03,.13); [(f(slap(),G(10,1)-.02+i*.048,.13+.010*i,-.4+.4*(i%3)),f(snap(),G(10,1)+i*.048,.07)) for i in range(15)]; f(boom(1.8,38,2.0),G(10,1)+.70,.48)
# 12 drei Finger
schlag(L[11]-.02,.12); f(whoosh(.4,300,1300,True),G(11,1)-.10,.12); [(f(pluck(m,.8,.9),DREI-.02+i*.24,.17,-.2+.2*i),f(flt(slap(),'low',1500),DREI-.02+i*.24,.26)) for i,m in enumerate((62,66,69))]; f(boom(2.4,36,1.6),DREI+.46,.40)
# Musik: Kammer dunkel, nach der Antwort zum ersten Mal hell
folgeM(0,L[1],ENG[:1],.42); folgeM(L[1],L[2],[MOLL[0],MOLL[2]],.36); folgeM(L[2],L[3],[MOLL[1]],.30); motiv(L[2]+.1,.08,(57,60,56,53),.7); folgeM(L[3],L[4],ENG[:1],.42); folgeM(L[4],L[5],[MOLL[1],MOLL[3]],.38); puls(L[4],BA-.2,26,.17,.32); M(L[5],RUF,ENG[0],.34)
M(JA,L[7],HELL[0],.62,2200,.02); motiv(G(6,1)+.05,.15,(62,65,69),.35); folgeM(L[7],G(7,1),HELL[1:2],.42,1700); folgeM(G(7,1),G(7,4),MOLL[:1],.34); folgeM(G(7,4),L[8],HELL[1:3],.32,1500); puls(G(7,4),L[9]-.4,26,.15,.34); folgeM(L[8],L[9],[MOLL[2],MOLL[3]],.40); M(L[9],G(9,1)-.05,[38,45],.30,900)
folgeM(G(9,1),L[10],[HELL[0],HELL[1]],.46,2000); motiv(G(9,4)+.1,.14,(62,66,69),.35); folgeM(L[10],L[11],HELL[2:3],.36,1700); M(L[11],DREI,HELL[1],.32,1600,.2); M(DREI,D,HELL[0],.46,2000,.05)
