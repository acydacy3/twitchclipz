# Ton Langvideo. Zeilen wie folgelang/plan.txt, G(zeile, gruppe)
szenen([(0,schlucht),(G(2),nacht),(G(3),weite),(G(5),schlucht),(G(10),still),(G(11),nacht),(G(12),schlucht),(G(21),nacht),(G(22),schlucht),(G(25),zimmer),(G(28),still),(G(29),schlucht),(G(33),nacht),(G(36),still),(G(41),nacht),(G(42),schlucht),(G(45),weite),(G(52),schlucht),(G(54),weite)])
f(boom(2.4,31,2.6),.05,.6); herz(.4,G(2)-.2,.95,.22); f(boom(2,34,2.4),G(2),.45); motiv(G(2)+.3)
[f(stein(1.3),G(3)+i*.42,.05,r()) for i in range(12)]; geher(G(4),G(5)-.2,.45)
H=G(7,1)+.3; f(rumpeln(G(6)-G(5)),G(5),.28); alarm(G(5,2)); zug(G(6),.3,.5); f(rausch(.7),H-.62,.4); rumms(H); f(mahlen(.5),G(7,3),.4); f(pressen(.6),G(7,3)+.2,.3)
for j in range(3): f(pressen(.7),G(8,j)+.05,.26); f(mahlen(.5),G(8,j)+.2,.2); fehl(G(8,j)+.5)
zaehl(G(9),10,.12); f(boom(1.4,38,2.2),G(9,1),.35); anzeige(G(10)); f(hack(),G(10,2),.10); f(boom(2,31,2.4),G(11,1),.5)
x=G(12)
while x<G(13)-.2: f(hack(rng.uniform(.9,1.1)),x,.24,r(-.3,.3)); x+=.46
f(rausch(1.1,900,5000,2),G(13),.1); [ (f(rausch(.35,500,3000,5),a,.25), f(slap(),a+.75,.14)) for a in (G(14)+.2,G(14,3),G(15),G(15,1)) ]
f(snap(),G(16),.35); atem(G(16,1),G(17)-.1,.18,1.5); f(creak(1.4,50),G(17,1),.12); f(pressen(.9),G(18),.3); f(creak(1.2,44),G(18,1),.16); fehl(G(18,3))
zug(G(19,2),.3,.5); f(stein(1.6),G(20),.12,.4); [f(stein(2.2),G(20)+.2+i*.11,.05,.5) for i in range(6)]
atem(G(21),G(22)-.1,.18,.7); anzeige(G(22)); anzeige(G(22,1)); f(snap(),G(23),.2); [f(tropfen(),G(23,1)+i*.16,.14,r()) for i in range(9)]; [f(schluck(),G(24,1)+i*.4,.2) for i in range(2)]; f(boom(1.8,34,2.2),G(24,2),.45)
f(telefon(),G(25)+.1,.10); f(telefon(),G(26)-.6,.10); zaehl(G(27),12,.17); fehl(G(27,3)); anzeige(G(28)); f(slap(),G(28,3),.3)
f(snap(),G(29),.3); anzeige(G(29,2)); atem(G(30),G(31)-.2,.12,1.7); f(kritzel(G(33)-G(31)-.4),G(31,1),.16,.3); f(boom(1.8,34,2.2),G(33,1),.4); [f(snap(),G(34)+i*.5,.08) for i in range(6)]; herz(G(34),G(35)-.3,1.05,.3); zug(G(35),.34,1.1)
[f(pluck(m,1.6,.3),G(36)+i*.35,.16) for i,m in enumerate((74,78,81,86,81,78))]; geher(G(36,3),G(37),.24,.1); motiv(G(39),.2,(74,78,81,86)); f(rausch(1.4,200,900,1.5),G(41),.2)
f(pressen(.8),G(42),.26); f(boom(1.8,36,2),G(42,3),.4); [f(snap(),G(42,5)+i*.45,.07) for i in range(6)]; geher(G(43,1),G(44)-.1,.8,.2); zug(G(44)-.2,.4,1.3)
[f(creak(.7,60),G(46)+i*.9,.12,r()) for i in range(5)]; [f(tropfen(),G(48)+i*.3,.16,r()) for i in range(6)]; f(schluck(),G(48,1),.25); geher(G(49),G(50)-.1,.40); geher(G(50),G(50,3),.5); [f(schluck(),G(50,3)+i*.4,.18) for i in range(3)]
f(heli(G(52)-G(51)+.3,.25,1.),G(51),.4); zaehl(G(52),13,.15); [f(creak(1.0,42),G(52,2)+i*.9,.18) for i in range(3)]; f(mahlen(1.2),G(53)-.1,.5); f(rumpeln(1.3),G(53,1),.35)
f(wind(G(55)-G(54),500,3000),G(54),.16); geher(G(54),G(55)-.2,.6,.14); motiv(G(55,2),.18,(74,78,81,86)); motiv(G(56),.2,(78,81,86,90))
folgeM(0,G(3),MOLL[:2],.5); folgeM(G(3),G(5),HELL[:2],.34,1600); puls(G(5),H,26,.18,.28); folgeM(G(5),G(8),ENG,.5); puls(G(8),G(10),26,.21,.24); folgeM(G(8),G(12),MOLL,.45); puls(G(12),G(14),28,.24,.18); folgeM(G(12),G(19),MOLL,.42); folgeM(G(20),G(25),[MOLL[2],MOLL[0],MOLL[1]],.42)
puls(G(25),G(29),31,.25,.17); folgeM(G(25),G(29),MOLL[1:],.38,1200); folgeM(G(29),G(34),[MOLL[0],MOLL[2]],.42,700); M(G(34),G(35),ENG[0],.3); folgeM(G(36),G(41),HELL,.55,2000); folgeM(G(41),G(43),MOLL[:2],.4); folgeM(G(44),G(46),[HELL[0],HELL[1]],.55,1700)
folgeM(G(46),G(51),MOLL,.42); puls(G(46),G(48),26,.24,.2); folgeM(G(51),G(54),[HELL[1],HELL[2]],.5,1500); folgeM(G(54),D,HELL,.55,2000)
