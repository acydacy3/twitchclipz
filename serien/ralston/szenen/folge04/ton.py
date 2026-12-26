# Ton Folge 4: Die Suche. Zeiten nur ueber G(i,j)
MO=G(6,4); NA=G(9,3)
szenen([(0,zimmer),(G(1),schlucht),(G(2),zimmer),(G(4),zimmer),(G(5),schlucht),(G(6),still),(G(8),weite),(G(11),still),(G(11,2),weite),(G(11,3),schlucht),(G(12),weite),(G(12,2),nacht)])
def uhrwerk(a,b,g=.05):
    x=a;i=0
    while x<b: f(snap(),x,g*(1 if i%2 else .7),.2); x+=.5;i+=1
def flug(a,b,g=.3): f(heli(max(.4,b-a),.6,1.),a,g)
f(telefon(),.12,.20); f(telefon(),G(0,2)+.15,.13,-.2); anzeige(.1); alarm(G(0,2)+.35)
f(boom(1.8,36,2.2),G(1),.55); f(mahlen(.6),G(1)+.05,.22,-.3); atem(G(1,2),G(1,4),.11,1.4); f(rausch(1.2,80,900),G(1,4),.16); anzeige(G(1,5))
uhrwerk(G(2),G(3)); anzeige(G(2)); f(boom(1.2,40,2.4),G(2,5),.25); fehl(G(2,5)+.15)
f(snap(),G(3)+.05,.3); alarm(G(3,1)); f(boom(1.2,42,2.4),G(3,1),.3)
n=int((G(4,2)-G(4)-.1)/.13); [f(snap(),G(4)+.1+i*.13+r(-.02,.02),.09,r(-.3,.3)) for i in range(max(1,n))]
[f(sq(76+2*i,.05,.5,25),G(4,2)+.1+i*.25,.04) for i in range(4)]; anzeige(G(4,4)); fehl(G(4,5)+.05)
atem(G(5),G(5,3)-.1,.12,1.4); f(schluck(),G(5,3)+.25,.18); f(tropfen(),G(5,4)+.25,.22); fehl(G(5,4)+.35)
f(rausch(.5,300,3000),G(6),.16); f(pluck(74,.6,.3),G(6,1),.14); f(pluck(81,.6,.3),G(6,2),.12)
f(rausch(.3,400,3000),MO-.25,.2); f(hack(.8),MO+.05,.32); f(boom(1.,50,3.),MO+.05,.4); anzeige(MO+.12)
anzeige(G(7,1)); f(rausch(.5,200,1800),G(7,2)-.1,.2); f(boom(1.,46,2.8),G(7,2)+.35,.3); zaehl(G(7,3),7,.10)
geher(G(8),G(8,2)-.1); anzeige(G(8,2)+.1); f(boom(1.4,40,2.4),G(8,2),.35); anzeige(G(8,5))
f(rausch(max(.8,NA-G(9)),200,2400,.8),G(9),.12); flug(G(9),NA,.30); flug(NA,G(9,5),.24); flug(G(9,5),G(10),.32); flug(G(10),G(11),.16); flug(G(11),G(11,2),.26)
zaehl(NA+.1,int(max(2,(G(10)-NA)/.25)),.25); x=G(10)
while x<G(10,2): anzeige(x); x+=.5
fehl(G(10,2)+.05); f(snap(),G(11)+.08,.12); f(rausch(max(.7,G(11,3)-G(11,2)),70,900,.6),G(11,2),.34); f(boom(2.,33,2.),G(11,3),.5); fehl(G(11,4)+.1)
anzeige(G(12)); f(boom(2.4,31,2.6),G(12,2),.55)
folgeM(0,G(1),ENG[:2],.42); puls(G(1),G(1,4),26,.24,.2); folgeM(G(1),G(2),ENG,.5); folgeM(G(2),G(4),MOLL[:2],.36); puls(G(3),G(4),33,.2,.22)
folgeM(G(4),G(5),[MOLL[2],MOLL[3]],.4); folgeM(G(5),G(6),ENG[:2],.45); folgeM(G(6),G(7),HELL[:2],.34,1500); folgeM(G(7),G(8),MOLL[:2],.4); folgeM(G(8),G(9),HELL[1:3],.36,1500)
puls(G(9),G(10),26,.2,.24); folgeM(G(9),G(10),MOLL[:3],.42); folgeM(G(10),G(12),ENG,.48); folgeM(G(12),D,[MOLL[2],MOLL[0]],.5); motiv(G(12,2)+.2)
