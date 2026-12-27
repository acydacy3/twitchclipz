# Ton Folge 1. G(i,j) = Anfang von Zeile i, Gruppe j (wie im Bild). Tiefe Maschine traegt das Schiff; sie verstummt mit dem Licht. Genau eine Stille, nach dem Stoss
MUSIK=.60
W52=next(k for k,u in enumerate(UT) if abs(u[0]-G(5,2))<.01); AUF=UT[W52][2]-.45; LEISE=max(AUF+.03,L[6]-.62); STILLE=[(LEISE,L[6]-.03)]
AUFZ=G(9)+.55; UNTEN=G(9,2)-.10; LTB=max(G(6,3)-.05,min(G(6,1)+2.05,G(6,3)+.35))
def see(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[120,1500])*(1+.5*np.sin(2*np.pi*.33*t+1)+.3*np.sin(2*np.pi*.9*t)))*hu(d,.15,.2),a,.105*g)
def fahrt(a,b,g=1): see(a,b,g); f(motor(b-a+.2,38),a,.13*g)
def innen(a,b,g=1): d=b-a+.1; t=T(d); f(norm(np.sin(2*np.pi*50*t)+.4*np.sin(2*np.pi*100*t)+.5*flt(nz(d),'low',400))*hu(d,.1,.1),a,.07*g); f(motor(d,38),a,.06*g); [f(sq(93,.05,.5,40),a+x,.018,.4) for x in np.arange(.35,d-.2,1.1)]
def flur(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',260))*hu(d,.1,.1),a,.05*g)
def wasser(a,b,g=1): d=b-a+.15; t=T(d); f(norm(flt(nz(d),'band',[90,3200])*(1+.25*np.sin(2*np.pi*1.9*t)+.2*np.sin(2*np.pi*5.3*t)))*hu(d,.06,.15),a,.20*g,-.25); f(bubbles(d,int(16*d),220,900),a,.09*g,.2)
def hafen(a,b,g=1): see(a,b,.7*g); [f(bubbles(.3,3,500,1100),a+x,.06,r()) for x in(.2,.7,1.1)if x<b-a]; f(creak(.6,46),a+.25,.05,.4)
def technik(a): f(sq(84,.05,.5,30),a,.035); f(whoosh(.3,500,3000,True),a-.05,.08); f(sq(91,.05,.5,30),a+.08,.03)
def platsch(t,g=.4): f(norm(flt(nz(.8),'band',[300,6000])*np.exp(-T(.8)*6)),t,g)
def gong(t): f(marim(76,1.2),t,.13); f(marim(72,1.4),t+.30,.13)
def knistern(a,b,g=.05): d=b-a; f(flt(nz(d),'band',[900,3000])*hu(d,.03,.05)*.25,a,g)
szenen([(0,fahrt,1.2),(G(0,1),innen),(L[1],fahrt),(G(1,2),see,.7),(G(1,4),fahrt),(L[2],still),(G(2,2),hafen),(L[3],innen),(G(3,2),fahrt,1.1),(G(3,4),see,.8),(L[4],see,1.5),(G(4,2),fahrt),(G(4,4),still),(L[5],fahrt,1.3),(G(5,1),still),(L[6],see,.6),(G(6,1),still),(LTB,wasser),(L[7],flur),(G(7,2),flur),(G(7,4),see,.6),(L[8],flur),(L[9],flur),(UNTEN-.35,wasser,1.1)])
# 1 Land im Fenster
f(boom(2.4,33,2.2),0,.55); f(riser(.9,60,120),.05,.10); anzeige(.10); f(boom(1.8,30,2.4),G(0,1),.45); alarm(G(0,1)+.12)
# 2 Zahl und Insel
f(whoosh(.5,200,1800,False),L[1],.12); anzeige(L[1]+.1); f(whoosh(.35,300,2400,True),G(1,2)-.12,.14); zaehl(G(1,2)+.2,12,.11); f(boom(1.4,40,2.6),G(1,3)+1.0,.28); f(boom(2.6,31,1.8),G(1,5),.35)
# 3 Karte, Hafen
f(paper(),L[2]-.02,.16); [f(snap(),L[2]+.15+i*.09,.05,-.3+i*.05) for i in range(10)]; [f(snap(),G(2,1)+i*.075,.075,.3-i*.05) for i in range(12)]; anzeige(G(2,1)+.6)
# 4 Hebel und Kurve
f(paper(),L[3]+.12,.10); f(flt(slap(),'low',1800),G(3,1)-.02,.28); f(creak(.45,52),G(3,1)+.14,.14); f(snap(),G(3,2)-.08,.18); f(boom(2.2,32,1.8),G(3,2),.40); f(flt(creak(1.4,30),'low',700),G(3,2)+.3,.13); f(riser(1.6,70,150),G(3,4)+.1,.12); anzeige(G(3,4)+.45); fehl(G(3,5))
# 5 Fels
f(boom(2.4,30,2),L[4],.55); platsch(L[4]+.15,.16); platsch(L[4]+1.1,.20); [f(snap(),G(4,2)+.1+i*.06,.07) for i in range(6)]; alarm(G(4,2)+.4); technik(G(4,4)); f(snap(),G(4,4)+.25,.12); f(snap(),G(4,4)+.75,.12); fehl(G(4,4)+1.45)
# 6 Stoss
f(riser(max(.5,G(5,1)-L[5]),55,130),L[5],.20); herz(L[5],G(5,1)-.2,.62,.26)
S=G(5,1)+.10; f(boom(2.4,28,1.6),S,1.0); f(metal(2.0,92),S,.36); d=max(.6,LEISE-S); f(rumpeln(d),S,.42); f(mahlen(d),S+.02,.36,-.3); f(flt(creak(d,34),'low',1600),S+.05,.38,.2); f(flt(metal(1.4,140),'low',2600),G(5,2),.20,-.4); f(bubbles(d,int(18*d),200,900),S,.13)
# 7 Dunkel
f(boom(2.6,29,1.6),L[6],.60); q=(G(6,1)-L[6])*.72; [f(flt(slap(),'low',1500-90*i),L[6]+.02+i*q/10,.15,(-.4,.4)[i%2]) for i in range(10)]; f(pop(170,38,1.0),L[6]+.05,.16); technik(G(6,1)); f(riser(1.0,60,110),LTB-.95,.12); f(boom(2.0,32,2),LTB,.42); platsch(LTB,.26)
# 8 Durchsage
gong(G(7,1)-.42); knistern(G(7,1)-.1,L[8]-.2); f(boom(1.8,31,2),G(7,4),.24); f(flt(creak(1.3,24),'low',520),G(7,4)+.25,.20,.4)
# 9 Notlicht
[f(sq(33,.05,.2,8)*.8,L[8]+.10+x,.055) for x in(.0,.14,.23,.41,.55)]; f(flt(slap(),'low',2200),L[8]+.75,.16)
# 10 hinab
knistern(L[9],G(9,2)-.05,.045); f(whoosh(max(.4,UNTEN-AUFZ),120,900,False),AUFZ,.30); f(motor(max(.4,UNTEN-AUFZ),29),AUFZ,.16); f(snap(),G(9,2)-.04,.16); f(boom(3.0,27,1.3),G(9,2),.70); f(flt(creak(1.2,22),'low',480),G(9,2)+.6,.2,-.4)
# Musik: Ruhe an Bord, Enge am Fels, nach der Stille fast nur ein Ton
folgeM(0,L[1],ENG[:1],.55); folgeM(L[1],G(1,4),HELL[:2],.34,1500); folgeM(G(1,4),L[2],MOLL[:2],.42); folgeM(L[2],L[3],[MOLL[1],HELL[1]],.36,1300); motiv(L[1]+.4,.10); motiv(G(2,2)+.1,.10,(66,69,74),.5)
folgeM(L[3],L[4],[MOLL[0],MOLL[2]],.46); puls(G(3,2),L[4],26,.28,.22); folgeM(L[4],L[5],ENG,.52); puls(L[4],G(4,4),25,.23,.28); puls(G(4,4),L[5],25,.23,.16); puls(L[5],G(5,1),25,.16,.34); M(G(5,1),LEISE,ENG[0],.5,700,.1)
M(L[6]+.1,G(6,1),[26,33],.40,420,.2); folgeM(G(6,1),L[7],[ENG[0],MOLL[0]],.46); puls(LTB,L[7],26,.2,.2); folgeM(L[7],G(7,3),[MOLL[2]],.30,700); folgeM(G(7,3),L[8],[MOLL[3]],.34,700); M(L[8],L[9],MOLL[0],.32,800); M(L[9],G(9,2),ENG[0],.42,700); M(G(9,2),D,[25,37,44,56],.52,900,.2); motiv(G(9,2)+.5,.12,(61,64,56),.55)
