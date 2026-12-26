# Ton Folge 3: Das Wasser. G(i,j) wie im Bild
szenen([(0,schlucht),(G(3),schlucht),(G(3,2),still),(G(3,3),schlucht),(G(4),still),(G(5),nacht),(G(7),schlucht),(G(7,1),weite),(G(7,3),schlucht),(G(11),zimmer)])
def lauf(a,b,g=.2):
    d=max(.2,b-a); t=T(d); f(norm(flt(nz(d),'band',[500,4200])*(.7+.3*np.sin(2*np.pi*7*t)*np.sin(2*np.pi*2.7*t)))*hu(d,.06,.18),a,g,-.1); f(bubbles(d,int(d*16),450,1500),a,g*.9,-.1)
gluck=lambda t,g=.3:[f(bubbles(.12,2,260,620),t+i*.17,g) for i in range(3)]
# 0-1 Wasser laeuft aus
lauf(0,G(0,1),.26); lauf(G(0,1),G(1),.32); gluck(.1); f(boom(1.6,36,2.2),0,.45); alarm(.2)
f(whoosh(.35,400,2600),G(1)-.05,.26); f(sq(76,.08,.5,18),G(1)+.35,.05); fehl(G(1)+.86); lauf(G(1)+.1,G(1,1),.26); lauf(G(1,1),G(1,3)+.5,.24); gluck(G(1,1)+.2,.24); zug(G(1),.34,.5); anzeige(G(1,1)+.05); alarm(G(1,2))
[f(tropfen(),G(1,3)+.75+i*.36,.16-.03*i,-.1) for i in range(3)]; herz(G(1,3),G(2)-.1,.6)
# 2 Hand, drei Tage
f(mahlen(.6),G(2)+.1,.18,-.4); alarm(G(2,1)); f(boom(1.6,34,2.2),G(2,1),.4); [f(whoosh(.22,300,3200,i%2==0),G(2,2)+i*(G(2,3)-G(2,2))/3,.13,(-.4,0,.4)[i]) or f(sq(69+2*i,.08,.5,18),G(2,2)+(i+.9)*(G(2,3)-G(2,2))/3,.05) for i in range(3)]; atem(G(2,3),G(3)-.2,.13,1.1)
# 3 Rueckblende: trinken
f(whoosh(.6,300,4000,False),G(3)-.25,.22); anzeige(G(3)); f(pluck(74,.5,.3),G(3,2),.13); gluck(G(3,2)+.05,.14)
x=G(3,3)+.55
while x<G(4)-.25: f(schluck(),x,.32); x+=.42
# 4 Inventar
[f(pop(300+60*i,1000+80*i),a,.15) for i,a in enumerate((G(4,1)-.12,G(4,1)+.14))]; [f(stein(1.7),G(4,2)+.12+i*.05,.06,r()) for i in range(5)]; f(pop(),G(4,2)+.1,.12); fehl(G(4,4)+.05)
# 5 Kaelte: Wind, Zaehne, Atem
f(wind(G(6)-G(5),500,3000),G(5),.10); zaehl(G(5)+.2,8,.16); f(boom(2.0,33,2),G(5),.4)
klapp=lambda a,b:[f(snap(),a+i*.075,.05*rng.uniform(.6,1),.1) for i in range(int((b-a)/.075)) if (i//6)%2==0]
klapp(G(5,3)+.1,G(6)-.2); atem(G(5,3),G(6)-.1,.16,.7); anzeige(G(5,4))
# 6 stehen, sitzen: Uhr tickt
atem(G(6),G(6,1)-.1,.14,1.3); tick=lambda a,b,s,g=.09:[f(snap(),a+i*s,g*(1 if i%2 else .6),.4) for i in range(int((b-a)/s))]
tick(G(6,1),G(6,2),.25); tick(G(6,2),G(6,3),.25); tick(G(6,3),G(7),.11,.07)
for a in(G(6,1)+.1,G(6,2)+.15): f(flt(creak(.7,50),'low',1400),a,.24,.2); f(brush(.16,3200),a+.2,.10)
f(sq(74,.09,.5,16),G(6,1),.05); f(sq(69,.09,.5,16),G(6,2),.05)
# 7 Rabe
zug(G(7)+.1,.22,.6); [f(rabe(),G(7,1)+a,g,p) for a,g,p in((.12,.24,-.4),(.62,.20,.1),(G(7,2)-G(7,1)+.35,.22,.4))]; [f(whoosh(.16,300,1500),G(7,1)+.1+i*.28,.07,-.4+.15*i) for i in range(6)]; anzeige(G(7,3)); f(boom(1.8,34,2),G(7,3),.35)
# 8 Zeitraffer
for a,b in((G(8),G(8,1)),(G(8,1),G(8,2))): f(whoosh(min(.9,b-a),250,3200),a,.18); f(sq(71,.08,.5,18),b-.12,.05)
gluck(G(8,2)+.2,.2); gluck(G(8,3)+.1,.12)
# 9 Deckel hakt: Ruck, Plopp, Wasser
R9=G(9,2)+.35
f(brush(.2,3000),G(9,1)+.6,.13); alarm(G(9,2)-.05); f(flt(creak(.35,60),'low',1600),R9-.35,.22); f(pop(200,900,.08),R9,.42); f(snap(),R9,.34); f(hack(.8),R9+.42,.12,-.4); lauf(R9+.06,G(9,3)+.45,.24); lauf(G(9,3)+.45,G(10)-.05,.30); fehl(R9+.5); zug(R9+.1,.32,.45)
# 10 letzter Schluck
gluck(G(10)+.2,.12); [f(schluck(),G(10,2)+.5+i*.4,.36-.06*i) for i in range(2) if G(10,2)+.5+i*.4<G(10,3)]; f(tropfen(),G(10,3)+.75,.26); f(boom(2.0,32,2),G(10,4),.5); [alarm(G(10,4)+i*.5) for i in range(2) if G(10,4)+i*.5<G(11)-.3]
# 11 Colorado
f(telefon(),G(11)+.02,.17,-.3); f(boom(1.4,38,2.2),G(11,1)+.35,.35); f(snap(),G(11,2)-.03,.14,-.2)
frei=lambda:norm(np.sin(2*np.pi*440*T(.8)))*hu(.8,.03,.05); f(flt(frei(),'band',[350,2500]),G(11,2)+.3,.035,-.1); tick(G(11),D,.5,.05)
folgeM(0,G(2),ENG,.55); puls(0,G(1,3),26,.2,.28); folgeM(G(2),G(3),MOLL[2:],.45); folgeM(G(3),G(4),HELL[:3],.36,1700); folgeM(G(4),G(5),MOLL[:2],.36); folgeM(G(5),G(7),MOLL,.46); folgeM(G(7),G(8),HELL[1:3],.32,1500); folgeM(G(8),G(9),MOLL[1:3],.42); puls(G(8),G(9),26,.24,.2); folgeM(G(9),G(10),ENG,.52); puls(G(9,1),G(10),26,.18,.28); folgeM(G(10),G(11),MOLL[2:],.45); folgeM(G(11),D,[MOLL[1],MOLL[0]],.45); motiv(G(11,2)+.4,.14)
