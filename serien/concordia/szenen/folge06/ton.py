# Ton Folge 6. G(i,j) = Anfang von Zeile i, Gruppe j. Leise Folge: Wasser, Holz, Atem, ferne Rufzeichen. Genau eine Stille, bevor die Antwort kommt. Letzte Zeile nur Meer
MUSIK=.56
W84=sum(len(x) for x in GRP[:8])+4; AUF=UT[W84][2]-.45; LEISE=max(AUF+.03,L[9]-.62); STILLE=[(LEISE,L[9]-.03)]
TK=G(8,2); TQ=(LEISE-TK)/3
def see(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[120,1500])*(1+.5*np.sin(2*np.pi*.33*t+1)+.3*np.sin(2*np.pi*.9*t)))*hu(d,.15,.2),a,.105*g)
def boot(a,b,g=1): see(a,b,g); f(motor(b-a+.2,52),a,.12*g); f(motor(b-a+.2,61),a,.06*g,.5)
def hafen(a,b,g=1): see(a,b,.7*g); [f(bubbles(.3,3,500,1100),a+x,.06,r()) for x in(.2,.7,1.1)if x<b-a]; f(creak(.6,46),a+.25,.05,.4)
def innen(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',220))*hu(d,.1,.1),a,.06*g); [f(flt(creak(.9,r(22,34)),'low',520),a+x,.07*g,r()) for x in np.arange(.5,max(.6,d-.6),1.9)]
def meerruhig(a,b,g=1): d=b-a+.1; t=T(d); f(norm(flt(nz(d),'band',[90,1100])*(1+.6*np.sin(2*np.pi*.22*t+2)))*hu(d,.5,.9),a,.11*g)
def pfiff(t,g=.05,s=.3,d=.42): q=T(d); f(flt(norm(np.sin(2*np.pi*np.cumsum(2850+110*np.sin(2*np.pi*34*q))/SR)+.25*flt(nz(d),'band',[2000,5000]))*hu(d,.03,.10),'low',5200),t,g,s)
def klopf(t,g=.5): f(flt(slap(),'low',1300),t,g); f(boom(.5,70,9),t,g*.55); f(snap(),t,g*.18)
def technik(a): f(sq(84,.05,.5,30),a,.035); f(whoosh(.3,500,3000,True),a-.05,.08); f(sq(91,.05,.5,30),a+.08,.03)
szenen([(0,boot),(G(0,1),see,.7),(L[1],hafen),(G(1,2),hafen),(L[2],see,.8),(G(2,3)-.1,still),(L[3],innen,.7),(G(3,3),innen,1.2),(G(3,6),innen,1.3),(L[4],innen),(L[5],innen,.8),(G(5,4),innen,.6),(L[6],innen,.7),(L[7],innen,.7),(L[8],innen),(G(8,2),innen,.6),(L[9],innen,.4),(L[10],innen,.4),(G(10,2),hafen),(L[11],meerruhig)])
# 1 Boote fahren, etwas ruft
f(boom(2.4,33,2.2),0,.42); f(whoosh(.7,150,900,False),.0,.10); anzeige(.1); f(boom(1.8,30,2.4),G(0,1),.36); pfiff(G(0,1)+.25,.020,.4,.35); pfiff(G(0,1)+.85,.026,.4,.35)
# 2 Hafen am Morgen
anzeige(L[1]+.1); f(paper(),G(1,3),.10); f(flt(slap(),'low',1500),G(1,3)+.02,.22)
# 3 Flug, Querschnitt
f(whoosh(.9,120,900,False),L[2],.13); f(flt(creak(1.6,24),'low',480),L[2]+.5,.16,-.3); technik(G(2,3)-.10); herz(G(2,3)+.7,L[3]-.2,.95,.20)
# 4 Kippen, rutschen
[f(flt(snap(),'low',2500),L[3]+.35+i*.8,.03,-.4) for i in range(3)]; f(flt(creak(1.4,30),'low',800),G(3,2),.13); f(boom(2.0,31,2),G(3,3),.40); f(mahlen(max(.5,G(3,5)-G(3,3))),G(3,3)+.2,.13,-.3); alarm(G(3,3)+.12); f(flt(creak(1.6,26),'low',900),G(3,4),.20,.3); rumms(G(3,6)-.12,.22)
f(whoosh(.8,250,1600,False),G(3,6)+.1,.15); f(mahlen(.9),G(3,6)+.15,.16,.3); f(breath(True,.5),G(3,7),.10)
# 5 Kabine
f(flt(creak(1.8,21),'low',480),L[4],.18); atem(L[4]+.2,G(4,2),.05,1.5); f(paper(),G(4,2)+.05,.09); f(schluck(),G(4,3)+.35,.12)
# 6 Rufen ohne Stimme: nur Atem und Schlaege, dann Pfeife, dann Nachhall im leeren Gang
f(boom(1.4,38,2.6),L[5],.25); zug(L[5]+.02,.10,.4); [klopf(L[5]+x,.10) for x in(.55,.95)]; [pfiff(G(5,2)+.62+i*.52,.075,.1) for i in range(max(1,int((G(5,4)-G(5,2)-.6)/.52)))]; [pfiff(G(5,4)+.05+i*.5,g,.6,.35) for i,g in enumerate((.034,.018,.009))]
# 7 Strahl
f(riser(1.4,200,420),L[6],.04); motiv(L[6]+.2,.10,(62,69,74),.7); f(whoosh(.7,300,1500,True),G(6,3)-.1,.09)
# 8 dunkel
f(boom(2.8,28,1.5),L[7]+.2,.45); f(riser(1.2,120,50),L[7],.09)
# 9 Klopfen
geher(L[8]+.1,TK-.1,.46,.12); [f(flt(slap(),'low',900),L[8]+x,.10,.4) for x in(.5,.95,1.4) if L[8]+x<TK]
for i in range(3):
    for a in(.42,.60,.78): klopf(TK+(i+a)*TQ,.44-.04*i)
# 10 Antwort: drei leise Schlaege von innen
[f(flt(slap(),'low',620),G(9,1)+.10+x,.34) for x in(.0,.34,.68)]; pfiff(L[9]+.35,.016,.3,.3)
# 11 Tuer auf, hinaus
f(flt(creak(1.0,44),'low',1500),L[10]-.05,.14,.3); f(whoosh(.9,200,1600,False),L[10],.09); geher(G(10,2)+.05,L[11]-.9,.5,.07); motiv(G(10,2)+.2,.12,(62,66,69),.5)
# Musik
folgeM(0,L[1],[MOLL[0]],.48); folgeM(L[1],L[2],[MOLL[1],HELL[1]],.32,1200); folgeM(L[2],L[3],[MOLL[2],MOLL[3]],.40); folgeM(L[3],G(3,3),[HELL[0]],.28,1000); folgeM(G(3,3),L[4],[ENG[0],ENG[1]],.50); puls(G(3,3),L[4],25,.25,.22)
folgeM(L[4],L[5],[MOLL[0]],.32,800); folgeM(L[5],L[6],[MOLL[2],ENG[0]],.40,900); folgeM(L[6],L[7],[HELL[0],MOLL[1]],.34,1300); M(L[7],L[8],ENG[1],.44,600); folgeM(L[8],LEISE,[MOLL[0],MOLL[3]],.38); puls(TK,LEISE,26,.27,.16)
M(L[9],L[10],MOLL[1],.30,1000,.3); folgeM(L[10],L[11]-.7,[HELL[1],HELL[0]],.42,1700)
