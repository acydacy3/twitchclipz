# Ton Folge 1: Vorlage. G(i,j) = Anfang von Satz i, Gruppe j (wie im Bild)
HIT=G(2,1)+.30; ZU=G(2,3)+.10
szenen([(0,schlucht),(G(6),weite),(G(6,4),schlucht),(G(8,2),still),(G(9),weite),(G(10),schlucht),(G(10,2)-.1,nacht)])
f(rumpeln(HIT-.62-.1),.05,.32); [f(stein(rng.uniform(.6,1.2)),.2+i*.33,.12,r()) for i in range(9)]
anzeige(.12); alarm(G(0,1)); zug(G(1),.3,.5); f(rausch(.7),HIT-.62,.4); fehl(G(1,1)+.45)
rumms(HIT); f(mahlen(.5),ZU-.1,.42); f(snap(),ZU,.3); f(pressen(.6),ZU+.15,.34)
herz(G(3),G(4)-.2); atem(G(3),G(4)-.3)
for i,a in enumerate((G(4),G(4,1),G(4,2)+.2)): f(pressen(.75),a+.05,.26); f(mahlen(.5),a+.2,.2,-.3); fehl(a+.5)
for x in (.47,1.09): f(stein(.6),G(4,2)+x,.5,-.2); f(flt(slap(),'low',900),G(4,2)+x,.3)
atem(G(5),G(6)-.2,.14,1.4); zaehl(G(5),10,.12); f(boom(1.4,38,2.2),G(5,2),.4)
geher(G(6),G(6,4)-.1); anzeige(G(6)); f(boom(1.6,36,2),G(6,4),.35)
zaehl(G(7)+.5,12,.13); anzeige(G(8)); anzeige(G(8,2)); f(pluck(74,.5,.3),G(8,2)+.1,.12); f(hack(),G(8,4)+.05,.12)
[anzeige(G(9)+i*.7) for i in range(2)]; alarm(G(9,2)); f(boom(2.4,31,2.6),G(10,2)-.1,.6)
folgeM(0,G(3),ENG,.55); puls(G(1),HIT,26,.16,.3); puls(G(4),G(5),26,.2,.28); folgeM(G(3),G(6),MOLL,.45); folgeM(G(6),G(6,4),HELL[:2],.32,1600); folgeM(G(6,4),G(9),MOLL,.45); folgeM(G(9),D,[MOLL[2],MOLL[0]],.5); motiv(G(10,2)+.2)
