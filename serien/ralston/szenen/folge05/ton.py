# Ton Folge 5: Der Abschied. Ruhig: Bandlaufen, Atem, Kratzen im Stein, Nacht. Zeiten nur ueber G(i,j)
RZ=((G(7)+.05,G(7,1)-.12),(G(7,1)+.12,G(7,5)-.22),(G(7,5)+.10,G(8)-.6))
def band(a,b,g=.03): d=max(.3,b-a); t=T(d); f(norm(np.sin(2*np.pi*118*t)*.4+flt(nz(d),'band',[2200,5200])*(.8+.2*np.sin(2*np.pi*13*t)))*hu(d,.08,.08),a,g,.15)
def kratz(a,b,g=.17):
    x=a
    while x<b-.08: d=min(rng.uniform(.22,.42),b-x); f(kritzel(d),x,g*rng.uniform(.7,1),.35); x+=d+rng.uniform(.03,.10)
szenen([(0,schlucht),(G(3,2),still),(G(4),schlucht),(G(6),schlucht),(G(8),schlucht),(G(9),nacht),(G(10,2),nacht),(G(11),still),(G(12),schlucht)])
f(snap(),.04,.22); f(sq(84,.09,.5,20),.10,.05); band(0,G(3,2)); atem(.5,G(1),.09,1.5)
anzeige(G(1)); f(mahlen(.7),G(1,2),.2,-.4); f(boom(1.4,38,2.4),G(1,2),.3)
herz(G(2,3),G(3),.95,.14); anzeige(G(2,3)); f(snap(),G(3,2)+.02,.24); band(G(3,2),G(4),.05); alarm(G(3,3)+.1)
atem(G(4),G(4,2),.09,1.6); f(rausch(1.6,120,1400,.8),G(4,2),.10);
T5=G(5,2)-G(5); [(f(snap(),G(5)+.05+T5*.267*i,.2),f(boom(.9,44-2*i,3.),G(5)+.05+T5*.267*i,.22)) for i in range(4)]
atem(G(5,3),G(5,4),.12,1.5); f(tropfen(),G(5,4)+.6,.16); fehl(G(5,4)+.6)
anzeige(G(6)); f(hack(1.2),G(6,1)+.05,.09,.3); kratz(G(6,3),G(7)-.05,.15); [kratz(a,b) for a,b in RZ]
[f(stein(1.5),a+.4+i*.3,.05,.4) for a,b in RZ for i in range(2)]; [f(boom(1.3,38,2.4),b,.2) for a,b in RZ]
herz(G(8),G(9)-.2,1.0,.18); atem(G(8,2),G(9),.08,1.6)
f(sq(76,.12,.5,14),G(9)+.05,.05); f(sq(76,.12,.5,14),G(9)+.55,.04); atem(G(9,1),G(10),.09,1.6)
f(wind(G(11)-G(10),500,3200),G(10),.16); atem(G(10),G(10,2),.15,.95)
n=max(4,int((G(11)-G(10,2)-.3)/.14)); [f(snap(),G(10,2)+.1+i*.14,.05+.05*i/n,.2*(-1)**i) for i in range(n)]; f(boom(2.6,34,1.8),G(11)-.3,.4)
f(rausch(.55,500,4500),G(11,1),.26); f(pluck(62,2.,.3),G(11,1)+.5,.2)
zug(G(12,1)-.1,.26,1.); f(boom(2.,36,2.),G(12,1)+.1,.3); atem(G(12,1)+1.,D-.4,.10,1.5)
folgeM(0,G(2),MOLL[:2],.36,700); folgeM(G(2),G(4),[HELL[0],MOLL[2]],.34,1000); folgeM(G(4),G(5),[MOLL[2],MOLL[3]],.36); folgeM(G(5),G(7),ENG[:2],.38,700); folgeM(G(7),G(8),MOLL[:3],.42); folgeM(G(8),G(9),ENG[1:],.4,700)
folgeM(G(9),G(11),[ENG[0],ENG[1]],.36,600); folgeM(G(11),G(12),[MOLL[3]],.36); folgeM(G(12),D,[HELL[0]],.5,1700); motiv(G(12,1)+.15,.15,(62,66,69,74))
