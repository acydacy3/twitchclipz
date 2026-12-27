# Ton Langvideo. G(i,j) = Anfang von Zeile i, Gruppe j wie im Bild (plan.js). Musik zurueckhaltend; Ruhe nach dem Licht, vor "Schiff verlassen", bei den Toten und am Ende
MUSIK=.46
def see(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[120,1500])*(1+.5*np.sin(2*np.pi*.33*t+1)+.3*np.sin(2*np.pi*.9*t)))*hu(d,.15,.2),a,.105*g)
def fahrt(a,b,g=1): see(a,b,g); f(motor(b-a+.2,38),a,.12*g)
def boot(a,b,g=1): see(a,b,g); f(motor(b-a+.2,58),a,.10*g,.2)
def wind_(a,b,g=1): see(a,b,g); f(wind(b-a+.2,200,1400),a,.10*g)
def innen(a,b,g=1): d=b-a+.1; t=T(d); f(norm(np.sin(2*np.pi*50*t)+.4*np.sin(2*np.pi*100*t)+.5*flt(nz(d),'low',400))*hu(d,.1,.1),a,.06*g)
def flur(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',260))*hu(d,.1,.1),a,.05*g)
def buero(a,b,g=1): innen(a,b,.7*g); [f(sq(96,.03,.5,60),a+x,.010,-.5) for x in np.arange(.5,max(.6,b-a-.2),1.3)]
def wasser(a,b,g=1): d=b-a+.15; t=T(d); f(norm(flt(nz(d),'band',[90,3200])*(1+.25*np.sin(2*np.pi*1.9*t)+.2*np.sin(2*np.pi*5.3*t)))*hu(d,.06,.15),a,.19*g,-.25); f(bubbles(d,int(14*d),220,900),a,.08*g,.2)
def wrack(a,b,g=1): see(a,b,g); f(flt(creak(1.3,26),'low',620),a+.25,.16*g,r(-.4,.4))
def saal(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',240))*hu(d,.1,.1),a,.05*g)
def technik(a): f(sq(84,.05,.5,30),a,.035); f(whoosh(.3,500,3000,True),a-.05,.08); f(sq(91,.05,.5,30),a+.08,.03)
def gong(t): f(marim(76,1.2),t,.13); f(marim(72,1.4),t+.30,.13)
def knistern(a,b,g=.05): d=max(.2,b-a); f(flt(nz(d),'band',[900,3000])*hu(d,.03,.05)*.25,a,g)
def dumpf(t,g=.4,q=31,k=2.): f(boom(2.4,q,k),t,g)
def griff(t): f(flt(slap(),'low',2400),t,.18); f(snap(),t+.03,.12)
def frei(t): f(norm(np.sin(2*np.pi*425*T(.5)))*hu(.5,.02,.03),t,.045)
def klopf(t,g=.34): f(flt(slap(),'low',900),t,g); f(boom(.4,70,14),t,g*.6)
szenen([(0,see),(G(0,2),flur),(G(1),wasser),(G(1,3),see),(G(1,5),flur),(G(2),fahrt),(G(3),innen),(G(3,2),see),(G(4),fahrt),(G(4,3),wasser),(G(5),see,.6),(G(6),wasser),(G(6,2),flur),(G(7),wrack),(G(7,1),still),(G(8),buero),(G(9),zimmer),(G(9,4),still),(G(9,5),buero),(G(10),flur),(G(11),boot),(G(12),wind_),(G(13),wrack),(G(13,2),see),(G(14),see),(G(14,4),innen),(G(15,4),still),(G(16),boot),(G(17),saal),(G(18),wrack),(G(19),buero),(G(19,3),see),(G(20),buero),(G(20,1),see),(G(21),see),(G(23),flur),(G(23,3),still),(G(24),see),(G(25,1),flur),(G(28),see,.7),(G(29),saal),(G(29,2),flur),(G(29,5),saal),(G(30),see,.7),(G(31),flur,.7)])
# 0-1 Der stumme Lautsprecher, das Leck
dumpf(0,.7); zaehl(.1,12,max(.08,(G(0,2)-.5)/12)); f(flt(creak(max(1.,G(0,2)-.3),22),'low',620),.15,.34); f(riser(max(.8,G(0,2)-.1),55,130),0,.14); f(boom(2.,30,2.2),G(0,2),.5)
f(boom(2.4,29,1.7),G(1),.55); f(metal(2.0,92),G(1),.18,-.3); zaehl(G(1,3)+.05,12,.10); f(boom(1.4,40,2.6),G(1,3)+1.3,.26); [f(sq(33,.05,.2,8)*.8,G(1,5)+x,.05) for x in(.05,.2,.5)]
# 2-5 Fahrt, Kurve, Fels, Dunkel
f(whoosh(.5,200,1800,False),G(2),.12); anzeige(G(2)+.1); dumpf(G(2,3),.32); motiv(G(2,1),.09); alarm(G(3)+.1); motiv(G(3,2),.10,(66,69,74),.5)
[f(snap(),G(4)+.1+i*.08,.05,-.3+i*.05) for i in range(12)]; fehl(G(4,1)+.1); dumpf(G(4,2),.4); herz(G(4,2),G(4,3)-.2,.62,.26); f(riser(max(.5,G(4,3)-G(4,2)),55,130),G(4,2),.18)
S=G(4,3)+.12; e=max(.8,min(1.8,G(5)-S)); f(boom(2.4,28,1.6),S,.95); f(metal(2.0,92),S,.32); f(rumpeln(e),S,.38); f(mahlen(e),S,.32,-.3); f(flt(creak(e,34),'low',1600),S+.05,.32,.2)
f(boom(2.6,29,1.6),G(5),.55); [f(flt(slap(),'low',1500-90*i),G(5)+.02+i*.12,.15,(-.4,.4)[i%2]) for i in range(9)]; f(pop(170,38,1.0),G(5)+.05,.14)
# 6-7 Durchsage, Abteilungen
dumpf(G(6),.35); gong(G(6,2)+.1); knistern(G(6,3),G(7)-.3); technik(G(7,1)); [f(boom(1.4,38-3*i,2.6),G(7,1)+.35+i*.42,.26) for i in range(3)]; fehl(G(7,3))
# 8-11 Kuestenwache, Anruf, Westen, Boot
anzeige(G(8)+.1); f(boom(1.8,34,2.2),G(8,1),.22); anzeige(G(9)+.1); motiv(G(9,2),.08,(62,65,69)); [f(sq(88,.05,.5,30),G(9,4)+.35+x,.03) for x in(0,.4,.8)]; griff(G(9,5)+.35); f(paper(),G(10)+.25,.16); f(paper(),G(10,1),.14); f(kritzel(max(.4,G(10,3)-G(10,2))),G(10,2),.10); dumpf(G(10,3),.3); f(riser(max(.5,G(10,4)-G(10,3)),60,120),G(10,3),.09)
f(whoosh(.6,200,1800,True),G(11)-.1,.14); dumpf(G(11),.3,36)
# 12-13 Treiben, Grund
f(flt(creak(1.6,24),'low',560),G(12,1),.2,.3); [f(whoosh(1.1,140,900,i%2==0),G(12,3)+i*.95,.09,r(-.5,.5)) for i in range(4)]; motiv(G(12,5),.12,(62,66,69,74),.4)
f(rumpeln(1.6),G(13,1)-.1,.26); f(boom(2.4,28,1.6),G(13,1),.5); f(flt(metal(1.8,80),'low',1800),G(13,1),.12)
# 14-15 In die Boote, der Befehl
anzeige(G(14)+.1); f(paper(.4),G(14)+.45,.14); f(creak(.7,56),G(14,1),.10); geher(G(14,2)+.2,G(14,4)-.3,.5,.08); dumpf(G(14,4),.3); dumpf(G(15),.34,29); herz(G(15),G(15,2)-.2,.9,.2); griff(G(15,2)+.35); anzeige(G(15,2)+.1); f(snap(),G(15,3)+.5,.10)
technik(G(15,4)); gong(G(15,4)-.5); f(boom(2.8,28,1.5),G(15,4),.6); f(riser(1.2,80,160),G(15,4),.06)
# 16-18 Hafen, Kirche, Mitternacht
motiv(G(16)+.2,.12,(62,66,69,74),.5); f(creak(.9,40),G(17)+.2,.13); f(creak(.8,46),G(17,2)+.2,.12,.3); f(paper(.4),G(17,5),.12); f(paper(.4),G(17,6)+.1,.12); f(marim(74,1.2),G(17,3),.05)
f(rumpeln(1.8),G(18,1)-.2,.30); f(boom(2.8,27,1.5),G(18,1)-.1,.6); f(flt(creak(1.8,22),'low',600),G(18,1),.30); f(creak(.8,48),G(18,3),.12,.3); f(creak(.8,42),G(18,4),.12,-.3); anzeige(G(18)+.1)
# 19-20 Telefon
anzeige(G(19)+.1); griff(G(19,1)-.1); frei(G(19,1)+.4); knistern(G(19,2),G(19,3)-.1); dumpf(G(19,3),.5,29); knistern(G(20),G(20,1)); f(whoosh(.8,150,2200,True),G(20,1)-.1,.12); f(boom(2.6,27,1.6),G(20,2),.45)
# 21-23 Hinauf, Seil
f(whoosh(.6,150,1600,True),G(21)-.1,.12); [f(flt(slap(),'low',900+120*(i%3)),G(21,1)+.1+i*.42,.13,(-.3,.3)[i%2]) for i in range(int((G(21,3)-G(21,1))/.42))]; dumpf(G(21,3),.3); [f(flt(slap(),'low',1000),G(22)+.1+i*.42,.12) for i in range(3)]; atem(G(22),G(22,2)-.2,.06,1.1); motiv(G(22,2)+.2,.12,(62,66,69,74),.45)
[f(creak(.6,54+4*i),G(23)+.2+i*.8,.10,(-.3,.3)[i%2]) for i in range(int((G(23,3)-G(23))/.8))]; f(pressen(.6),G(23,1),.12); technik(G(23,3)); f(flt(creak(1.3,24),'low',620),G(23,3)+.5,.24); fehl(G(23,4)+.3)
# 24-27 Morgen, das Paar
anzeige(G(24)+.1); dumpf(G(25),.35); [f(whoosh(.5,300,900,False),G(25,3)+.1+i*.6,.06) for i in range(2)]; geher(G(26)+.1,G(26,2)-.2,.6,.07); [klopf(G(26,2)+.15+i*.75+j*.17) for i in range(3) if G(26,2)+i*.75<G(26,4)-.4 for j in range(3)]; zug(G(26,4),.12,.6); f(boom(2.,34,2),G(26,5),.3); [klopf(G(26,5)+.25+j*.3,.12) for j in range(3)]; f(creak(.9,44),G(27)-.35,.12)
# 29 Gericht
f(paper(),G(29)+.3,.12); f(boom(2.,31,2),G(29,2),.3); alarm(G(29,4)); f(flt(slap(),'low',1600),G(29,5)+.25,.34); f(boom(2.4,29,1.7),G(29,6),.45)
# 31 Der Satz
gong(G(31,4)-.55); knistern(G(31,4)-.1,UT[-1][2]-.5,.05); f(boom(3.,28,1.3),UT[-1][2]-.7,.35)
# Musik
folgeM(0,G(1),ENG[:1],.5); folgeM(G(1),G(2),[MOLL[0],MOLL[2]],.42); puls(G(1),G(1,3),26,.26,.18); folgeM(G(2),G(4),HELL[:2]+[MOLL[2]],.36,1400); folgeM(G(4),G(4,3),ENG[:2],.46); puls(G(4),G(4,3),25,.22,.26); M(G(4,3),G(5),ENG[0],.46,700,.1)
M(G(5)+.9,G(6),[26,33],.26,420,.3); folgeM(G(6),G(8),[MOLL[0],MOLL[2],ENG[0]],.42); puls(G(7),G(8),26,.24,.18); folgeM(G(8),G(11),MOLL,.38,1000); puls(G(10,3),G(12),27,.26,.2); folgeM(G(11),G(12),[MOLL[1]],.42); folgeM(G(12),G(14),[MOLL[2],MOLL[3],HELL[0]],.42,1200)
folgeM(G(14),G(15),[MOLL[0],MOLL[1]],.42); puls(G(14),G(15),26,.25,.2); M(G(15),G(15,3),ENG[0],.42,700); M(G(15,4)+.2,G(16)-.1,HELL[0],.34,1100,.4); folgeM(G(16),G(18),[HELL[1],HELL[0],HELL[2]],.46,1700); folgeM(G(18),G(19),ENG[:2],.5); puls(G(18),G(19),25,.23,.26)
folgeM(G(19),G(20,2),[MOLL[0],MOLL[3]],.42); puls(G(19),G(20,2),26,.26,.18); M(G(20,2)+.1,G(21)-.3,[25,37],.32,420,.3); folgeM(G(21),G(24),[HELL[0],MOLL[1],HELL[1]],.44,1500); puls(G(21),G(22,2),28,.25,.18); folgeM(G(24),G(25),[HELL[3]],.36,1400)
folgeM(G(25),G(26),[MOLL[0],MOLL[2]],.38,800); puls(G(26),G(26,4),26,.27,.18); folgeM(G(26),G(26,4),[MOLL[3]],.4); folgeM(G(27),G(28,2)-.3,[HELL[1],HELL[2]],.46,1700,); folgeM(G(29),G(30)-.4,[MOLL[0],MOLL[2]],.34,900); M(G(30)+.1,G(31),[38,45,50],.24,800,1.0); M(G(31),G(31,4)-.2,[26,38,45],.24,700,1.0)
