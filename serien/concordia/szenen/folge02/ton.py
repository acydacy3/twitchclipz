# Ton Folge 2. Warm an Land, kalt auf See. Genau eine Stille, nach der Frage „wozu dann Schwimmwesten“
MUSIK=.58
W34=next(k for k,u in enumerate(UT) if abs(u[0]-G(3,4))<.01); AUF=UT[W34][2]-.45; STILLE=[(max(AUF+.05,L[4]-.66),L[4]-.03)]
LSA=G(6,5)+.05; LSB=min(LSA+3,max(G(6,8),L[7]-.7)); TEL=max(G(4,6)+.45,L[5]-1.25)
def see(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[120,1500])*(1+.5*np.sin(2*np.pi*.33*t+1)+.3*np.sin(2*np.pi*.9*t)))*hu(d,.15,.2),a,.105*g)
def stube(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',240))*hu(d,.1,.1),a,.035*g); [f(flt(snap(),'low',2600),a+x,.035,.5) for x in np.arange(.2,d-.1,1.0)]
def raumk(a,b,g=1): d=b-a+.1; t=T(d); f(norm(np.sin(2*np.pi*50*t)+.5*flt(nz(d),'low',400))*hu(d,.1,.1),a,.05*g); [f(sq(93,.05,.5,40),a+x,.016,.4) for x in np.arange(.4,d-.2,1.4)]
def flur(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',260))*hu(d,.1,.1),a,.05*g)
def wasser(a,b,g=1): d=b-a+.15; t=T(d); f(norm(flt(nz(d),'band',[90,3200])*(1+.25*np.sin(2*np.pi*1.9*t)))*hu(d,.06,.15),a,.18*g,-.25); f(bubbles(d,int(16*d),220,900),a,.08*g,.2)
def klingel(t,g=.10): [f(sq(88 if i%2 else 91,.045,.5,14),t+i*.05,g*.5,.2) for i in range(9)]
def knistern(a,b,g=.05): d=b-a; f(flt(nz(d),'band',[900,3000])*hu(d,.03,.05)*.25,a,g)
def technik(a): f(sq(84,.05,.5,30),a,.035); f(whoosh(.3,500,3000,True),a-.05,.08); f(sq(91,.05,.5,30),a+.08,.03)
szenen([(0,raumk),(L[1],stube),(G(1,2),see,.5),(L[2],flur),(L[3],flur),(L[4],stube),(G(4,3),raumk,.6),(L[5],see,.5),(G(5,2),raumk),(G(5,4),see,.5),(L[6],raumk,.8),(G(6,3),wasser),(LSA,still),(LSB,see),(L[7],see,1.4),(L[8],see,.8)])
# 1 Telefon klingelt neben der stillen Leitstelle
klingel(.04,.13); klingel(.75,.12); klingel(min(1.45,G(0,2)-.4),.12); f(boom(2.2,33,2.2),0,.45); f(flt(slap(),'low',1800),G(0,2)+.02,.26); f(snap(),G(0,2)+.2,.16)
# 2 Karte
f(whoosh(.5,200,1800,False),L[1],.10); f(whoosh(.5,300,2400,True),G(1,2)-.1,.14); [f(snap(),G(1,3)+i*.09,.055,-.3+i*.05) for i in range(12)]; f(pluck(74,.6,.3),G(1,5),.12)
# 3 Deckenplatte, Westen
f(whoosh(.35,200,1600,False),L[2],.2); f(boom(2.0,36,2.4),L[2]+.32,.62); f(flt(slap(),'low',1600),L[2]+.32,.4); [f(stein(rng.uniform(.6,1.3)),L[2]+.4+i*.11,.09*(1-i/9),r()) for i in range(8)]
d=L[3]-G(2,3); [f(flt(slap(),'low',1500),G(2,3)+x*d,.20,p) for x,p in((.31,-.4),(.61,.4))]; [f(paper(.3),G(2,3)+x*d,.14,p) for x,p in((.38,-.4),(.68,.4))]
# 4 Durchsage, Frage
f(marim(76,1.2),L[3]-.05,.12); f(marim(72,1.4),L[3]+.25,.12); knistern(L[3],G(3,3)-.1); f(boom(2.4,30,1.8),G(3,3),.42); f(whoosh(.9,160,1200,True),G(3,3)+.2,.10)
# 5 Polizei
f(telefon(),L[4]+.10,.07,.3); f(telefon(),L[4]+1.35,.06,.3); f(snap(),G(4,4)+.28,.24); f(flt(snap(),'low',2400),G(4,4)+.34,.16); f(boom(1.6,38,2.6),G(4,4)+.2,.22); f(snap(),G(4,5)+.02,.14); f(kritzel(max(.4,TEL-G(4,5)-.4)),G(4,5)+.33,.13); f(flt(slap(),'low',1900),TEL+.42,.26); f(snap(),TEL+.5,.16)
# 6 Meldekette
[f(snap(),L[5]+.15+i*.075,.06,-.2+i*.03) for i in range(11)]; anzeige(G(5,1)+.45); f(sq(70,.06,.5,20),G(5,2),.05); knistern(G(5,2),G(5,4),.06); [f(snap(),G(5,4)+i*.09,.055,.3-i*.04) for i in range(12)]; fehl(G(5,6)); f(boom(1.8,33,2.2),G(5,6),.34)
# 7 Gericht, Wasser, Grenze
f(boom(2.6,29,1.7),L[6],.5); alarm(L[6]+.5); alarm(L[6]+2.05); zaehl(G(6,3)+.1,10,.13); technik(LSA); D3=LSB-LSA; [f(boom(1.2,40-3*i,2.8),LSA+D3*(.12+.15*i),.34+.08*i) for i in range(3)]; [f(bubbles(.6,18,200,900),LSA+D3*(.14+.15*i),.16) for i in range(3)]; alarm(G(6,7)-.05); alarm(G(6,7)+.3); f(flt(creak(1.4,24),'low',620),LSB,.24,.3); f(boom(2.4,30,1.8),LSB,.4)
# 8 Boot
f(motor(L[8]-L[7]+.2,62),L[7],.30); f(motor(L[8]-L[7]+.2,93),L[7],.12); f(whoosh(.8,200,2600,True),L[7]+.4,.16)
# 9 zwei Orte
f(boom(2.4,31,2),L[8],.40); [f(snap(),L[8]+.3+i*.12,.055,(-.4,.4)[i%2]) for i in range(int((G(8,4)-L[8]-.2)/.12))]; f(flt(creak(1.6,22),'low',520),G(8,2),.22,.3); [alarm(G(8,4)+i*.7) for i in range(3)]; f(boom(3.0,27,1.3),G(8,5),.62)
# Musik
folgeM(0,L[1],ENG[:1],.46); folgeM(L[1],L[2],[HELL[0],MOLL[2]],.36,1400); motiv(L[1]+.3,.10); folgeM(L[2],G(3,3),[MOLL[0],ENG[0]],.44); M(G(3,3),AUF+.05,ENG[0],.42,700)
M(L[4]+.05,G(4,3),HELL[0],.32,1300,.2); folgeM(G(4,3),L[5],[MOLL[2],MOLL[3]],.36); puls(G(4,5),L[5],26,.28,.18); folgeM(L[5],L[6],[MOLL[0],MOLL[1],MOLL[2]],.42); puls(L[5],G(5,4),26,.25,.2)
folgeM(L[6],LSA,ENG[:2],.48,700); puls(LSA,LSB,25,.19,.28); M(LSA,L[7],ENG[2],.5,900); folgeM(L[7],L[8],[HELL[2]],.40,1500); puls(L[7],L[8],33,.2,.2); folgeM(L[8],G(8,4),MOLL[2:4],.42); M(G(8,4),D,[26,38,45,53],.5,1000,.3); motiv(G(8,5)+.3,.12,(65,64,62,57),.5)
