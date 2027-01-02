# Ton der Reihe „Schnee“: Musik A und Mischung (Abschnittspegel, Stimme ueber Musik, -14 LUFS) kommen aus dem Baukasten der Brueder-Reihe, Erklaerung dort im Kopf.
# Erste Zeile jeder folgeNN/ton.py:  exec(open(H+'/gemeinsam/klang.py').read())
exec(open(H+'/../../brueder_reihe/szenen/gemeinsam/klang.py').read()); ABSTAND=12
def sturmwind(a,c,g=1,lo=220,hi=1900): d=c-a+.25; t=T(d); f(norm(flt(nz(d),'band',[lo,hi])*(1+.5*np.sin(2*np.pi*.47*t+r(0,6))+.3*np.sin(2*np.pi*1.3*t+r(0,6)))+.10*np.sin(2*np.pi*np.cumsum(620+150*np.sin(2*np.pi*.4*t))/SR))*hu(d,.12,.2),a,.12*g)
def dumpf(a,c,g=1): d=c-a+.2; f(norm(flt(nz(d),'low',420)*(1+.5*np.sin(2*np.pi*.5*T(d))))*hu(d,.1,.15),a,.10*g)
def lokmotor(a,d,g=.2,fq=38,p=0): t=T(d); f(norm(flt(np.sign(np.sin(2*np.pi*fq*t))*(1+.6*np.sin(2*np.pi*fq/3*t)),'low',260)+.35*flt(nz(d),'band',[200,900]))*hu(d,.15,.15),a,g,p)
def horn(t,d=.8,g=.10): x=T(d); f(norm(sum(np.tanh(2*np.sin(2*np.pi*q*x)) for q in(311,370)))*hu(d,.05,.25),t,g)
def knirsch(d=.18): t=T(d); return norm(flt(nz(d),'band',[900,5200])*(.4+np.abs(np.sin(2*np.pi*43*t)))*np.sin(np.pi*t/d)**.7)
def schnee(t,g=.3,p=0,d=.6): x=T(d); f(norm(flt(nz(d),'band',[180,2600])*np.exp(-x*6)+.9*np.sin(2*np.pi*62*x)*np.exp(-x*12)),t,g,p)
def schaufel(t,g=.1,p=0): f(knirsch(.22),t,g,p); f(whoosh(.3,300,1800),t+.28,g*.5,p); schnee(t+.55,g*.5,p,.3)
def glocke(t,g=.12): x=T(2.2); f(norm(sum(np.sin(2*np.pi*q*x)*np.exp(-x*k) for q,k in((262,1.6),(524,2.2),(659,2.6),(1048,4)))),t,g)
def sprengung(t,g=1): f(boom(3.2,30,1.3),t,.95*g); f(boom(1.6,55,3),t+.02,.5*g); f(rausch(2.6,70,3200,1.3),t,.55*g); f(slap(),t,.7*g); [f(stein(rng.uniform(.5,1.1)),t+.25+rng.exponential(.5),.10*g,r()) for _ in range(16)]
