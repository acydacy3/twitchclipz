# ton.py scarlett|stroh|brueder|smalls|ralston -> output/reels/ton_<name>.wav (52,05 s, -14 LUFS). Musik aus Bloecken auf dem Schlag verlaengert, Effekte nach Bild.
# Neue Geschichte: eigenen Zweig mit W (Schlag, Lautstaerke der Wischer) anlegen; Musikbau bleibt, oder eigener Bogen wie bei brueder (Pegel je Abschnitt in SZ). Raster gilt NUR fuer diesen Sound. Sound holen: REZEPT.md
import os,subprocess,sys; os.environ['DAUER']='52.05'; H=os.path.dirname(os.path.abspath(__file__))+'/../../'; sys.path.insert(0,H+'studio/stile')
from tonlib import *
from scipy.signal import butter,sosfiltfilt
K=H+'output/reels/'; w=sys.argv[1]; EIGEN=w in('brueder','smalls','ralston'); assert EIGEN or w in('scarlett','stroh'),'Name hier UND eigener Zweig mit W weiter unten fehlen'
sr,m=wavfile.read(K+'sound_voll.wav'); assert sr==SR,(sr,SR); m=m.astype(float)/32768
z=lambda k:.16+.6105*k; X=int(.012*SR); o=np.zeros((N+SR,2))
def block(a,b,ziel,g=1,lp=None):
    i,j=int(z(a)*SR)-X,int(z(b)*SR)+X
    if a==0 and ziel==0: i=0
    s=m[max(i,0):min(j,len(m))].copy()
    if lp: s=sosfiltfilt(butter(4,lp,'low',fs=SR,output='sos'),s,axis=0)
    f=np.ones(len(s)); r=np.linspace(0,1,2*X)
    if not(a==0 and ziel==0): f[:2*X]=np.sin(r*np.pi/2)
    f[-2*X:]=np.cos(r*np.pi/2); p=max(int(z(ziel)*SR)-X,0) if not(a==0 and ziel==0) else 0
    o[p:p+len(s)]+=s*f[:,None]*g
def rampe(a,b,ziel,g0,g1,lp0): # gefilterte Strophe unter dem ruhigen Teil, waechst an
    n=int(z(ziel+b-a)*SR)-int(z(ziel)*SR); s=m[int(z(a)*SR):int(z(a)*SR)+n].copy()
    s=sosfiltfilt(butter(4,lp0,'low',fs=SR,output='sos'),s,axis=0); p=int(z(ziel)*SR); e=np.linspace(g0,g1,n); e[:2000]*=np.linspace(0,1,2000); e[-2000:]*=np.linspace(1,0,2000)
    o[p:p+n]+=s*e[:,None]
if not EIGEN: # Bogen von Katze und Tusche; die Brueder und Smalls haben unten einen eigenen
    block(0,8,0,1.5); block(0,8,8,1.35); rampe(13,21,8,.12,.5,420); block(8,13,16,1.1)
    block(13,37,21)
    block(0,8,45,1.35); rampe(29,37,45,.35,.08,260); block(8,13,53,1.05)
    block(13,37,58); block(44,47.9,82,.9)
o=o[:N]; fx=Bus(); t=np.arange(N)/SR
if w=='scarlett':
    bed=flt(nz(D),'band',[70,420]); bed=norm(bed*(1+.4*np.sin(2*np.pi*.7*T(D)[:len(bed)]))); kn=np.zeros(N)
    for _ in range(800):
        i=int(rng.random()*(N-2000)); L=int(SR*rng.uniform(.002,.012)); kn[i:i+L]+=rng.standard_normal(L)*np.exp(-np.arange(L)/L*4)*rng.uniform(.2,1)**2
    kn=norm(flt(kn,'high',900)); P=[(0,.6),(5,1),(10,.35),(15,.3),(20,.08),(21,1),(26,.7),(31,1),(38,.9),(45,.3),(49,.6),(54,.25),(57.6,.05),(58,1),(64,.25),(71,.12),(77,0),(86,0)]
    lv=np.interp(t,[z(a) for a,_ in P],[b for _,b in P]); fx.add(bed[:N]*lv*.13+kn*lv*.17,0,1)
    W=[(21,.45),(26,.2),(31,.24),(38,.26),(58,.5),(64,.16),(77,.16)]
elif w=='stroh':
    W=[(5,.2),(15,.2),(21,.45),(29,.4),(30,.3),(33,.22),(58,.5),(64,.25),(66,.22),(68,.22),(71,.3),(77,.18)]
elif w=='brueder':
    f2=lambda x,k,f,n=2: sosfiltfilt(butter(n,f,k,fs=SR,output='sos'),x,axis=0); sat=lambda x,d:np.tanh(x*d)/np.tanh(d); o=np.zeros((N+SR,2)); db=lambda x:10**(x/20)
    def st(a,b,ziel,g=1,f=None,zeit=None): # Stueck des Sounds ab Schlag a auf Schlag ziel, wahlweise gefiltert
        i,j=(max(int(z(a)*SR)-X,0) if a or ziel else 0),int(z(b)*SR)+X; s=m[i:j].copy(); s=f(s) if f else s; c=np.linspace(0,np.pi/2,2*X)[:,None]
        if i: s[:2*X]*=np.sin(c)
        s[-2*X:]*=np.cos(c); p=int(((z(ziel) if zeit is None else zeit)-z(a))*SR)+i; s=s[:len(o)-p]; o[p:p+len(s)]+=s*g
    leg=lambda x,t0,g: o.__setitem__(slice(int(t0*SR),int(t0*SR)+len(x)),o[int(t0*SR):int(t0*SR)+len(x)]+x[:,None]*g)
    funk=lambda s:sat(f2(s.mean(1),'band',[480,2600],3)*3,1.6)[:,None]*np.ones((1,2)); tp=lambda f:lambda s:f2(s,'low',f); hoch=lambda f:lambda s:f2(s,'high',f)
    st(0,5,0,1.25); st(29,34,0,.3,tp(220))                                  # Anflug: Anfang des Sounds, Bass grollt darunter
    st(13,18,5,.5,funk); st(5,8,5,.7,tp(900)); [leg(heart(),z(5+i),.16) for i in range(5)] # Versteck: Refrain aus dem Funkgeraet
    st(8,13,10,.75,tp(1500)); st(21,24,10,.55,tp(190)); st(0,2,13,.8)       # Fluss: waechst bis zum Lichtkegel
    st(0,2.6,15,.45,hoch(350)); [leg(heart(),z(15+i),.1) for i in range(3)]  # Bogen: ausgeduennt, dann fast Stille
    st(10,13,18,.95); st(13,28,21); st(28,33,36,1,tp(650)); st(28,33,36,.28,hoch(3000)); st(33,42,41) # Pfeil: Anlauf; Seil: erster Einsatz, laeuft durch; im Wachturm (36 bis 41) dumpf
    st(0,6.3,50,1,tp(520)); st(13,19,58); st(0,5,64,1,hoch(260)); [leg(heart(),z(64+i),.14) for i in range(5)] # Ruhe, zweiter Einsatz, Todesstreifen duenn
    st(11,13,69); st(13,24.2,71); st(5,7.76,82,1.2,None,52.0417+.16-3*.6105) # Landung: Anlauf, Jubel voll; Schluss: die drei Schlaege vor dem Anfang, damit die Schleife im Takt bleibt
    n=int(6*.6105*SR); i=int(z(58)*SR); v=o[i:i+n].copy(); q=f2(sat(v*3.5,1.5),'band',[150,6000]); d=int(.011*SR); q[d:,1]=q[:-d,1].copy(); o[i:i+n]+=q*.22+.5*f2(sat(f2(v,'low',130)*3,2.5),'band',[150,420]) # zweiter Einsatz breiter und dichter als der erste
    o=o[:N]; kl=lambda x:f2(x,'high',60)+.58*f2(x,'high',1500); pg=lambda x:20*np.log10(np.sqrt((kl(x)**2).mean())+1e-9)
    SZ=[(0,5,-4.3),(5,10,-7),(10,15,-5.5),(15,17.5,-11),(18,20.72,-4.5),(21,31,-3),(31,36,-3),(36,41,-5.5),(41,46,-3.5),(46,50,-2),(50,56.3,-19),(58,64,.8),(64,69,-9),(69,70.9,-5.5),(71,82,-.8),(82,85,-5)]; P=[] # Lautstaerke je Abschnitt (Schlag bis Schlag), gemessen und gesetzt
    for a,b,g in SZ: i,j=(int(z(a)*SR) if a else 0),min(int(z(b)*SR),N); g+=-14-pg(o[i:j]); P+=[((z(a) if a else 0)+(0 if a in(18,21,50,58,71) else .05),g),(z(b)-.01,g)]
    o*=db(np.interp(t,[a for a,_ in P],[b for _,b in P]))[:,None]
    ruhe=np.ones(N)                                                         # fast Stille vor Schuss und erstem Einsatz; vor dem zweiten schweigt alles bis auf den Helm
    for a,b in((z(18)-.28,z(18)),(z(21)-.17,z(21)),(z(56.35),z(58))): ruhe*=1-np.clip((t-a)/.08,0,1)*(t<b)*.995
    o*=ruhe[:,None]; f=lambda x,t0,g,p=0:fx.add(x,t0,g*.62,p); hz=lambda d:T(d); NB=lambda d,lo,hi:norm(flt(nz(d),'band',[lo,hi]))
    L=lambda *P:np.interp(t,[a for a,_ in P],[b for _,b in P])
    for f0,p,P in((74,-.3,((0,.5),(2.8,.9),(3.2,.7),(3.35,.1),(5.2,.4),(6.26,0),(22.1,0),(25.1,1.8),(25.3,.45),(28.2,.6),(29,.25),(30.66,.2),(30.7,0),(35.56,0),(35.6,1),(36.8,1.1),(39.1,.7),(39.3,.16),(42.3,.3),(43.4,0))),(81,.35,((0,.4),(3,.9),(3.3,0),(25.2,0),(25.4,.3),(28.2,.2),(28.4,0),(36.3,0),(36.9,.9),(39.1,.6),(39.3,.12),(42.3,.3),(43.4,0)))): # Motoren
        x=sum(np.sin(2*np.pi*f0*h*t+1.3*np.sin(2*np.pi*.6*t+h))/h**.8 for h in(1,1.5,2,3,4,6)); f(norm(x*(1+.5*np.sin(2*np.pi*18.5*t))+.5*flt(nz(D)[:N],'band',[200,1500]))*L(*P),0,.17,p)
    q=T(.34); f(NB(.34,900,3400)*(.35+.65*(np.sin(2*np.pi*31*q)>0))*np.exp(-q*5),3.25,.22)                                         # Funk
    q=T(1.2); f(NB(1.2,120,900)*np.sin(np.pi*q/1.2)**2,7.5,.22)                                                                   # Lichtkegel
    q=T(.6); f(norm(np.sin(2*np.pi*np.cumsum(165-50*q)/SR)*np.exp(-q*10)+.6*NB(.6,900,4500)*np.exp(-q*110)),z(18),.6); f(whoosh(.55,900,6500),z(18)+.02,.3,.3) # Sehne, Pfeil
    holz=lambda a=150:(lambda q:norm(np.sin(2*np.pi*a*q)*np.exp(-q*28)+.5*np.sin(2*np.pi*a*4.1*q)*np.exp(-q*45)+.5*NB(.3,600,3500)*np.exp(-q*60)))(T(.3))
    f(holz(210),z(20),.4,.25); q=T(3.05); f(NB(3.05,1100,3000)*(1+.6*np.sin(2*np.pi*np.cumsum(20+6*q)/SR))*np.interp(q,[0,.15,2.5,3.05],[.6,1,.6,0]),z(21)+.03,.12) # Pfeil steckt, Rolle
    f(holz(),17.25,.42,-.3); f(holz(165),17.28,.36,.3)                                                                            # Helme
    for i in range(9): q=T(.25); f(NB(.25,1500,6000)*np.sin(np.pi*q/.25)**.7,19.12+i*.27,.10,(-.3,.1)[i%2])                       # Pinsel
    f(holz(95),z(35),.4); f(heart(),z(39),.6); f(holz(80),z(46)+.02,.6); q=T(.9); f(NB(.9,200,2600)*np.exp(-q*4),z(46)+.05,.28)   # Stern fertig, Blick hoch, Aufsetzen mit Staub
    for i in range(8): q=T(.15); f(NB(.15,700,5200)*np.exp(-q*26)+.5*np.sin(2*np.pi*88*q)*np.exp(-q*40),28.24+i*.3055,.30+.02*i,(.45-.08*i)) # Schritte im Laub
    for i in range(21): k=46+i*.5; q=T(.09); h=(1,.82)[i%2]; f(norm(sum(np.sin(2*np.pi*a*h*q+j)*np.exp(-q*(70+25*j)) for j,a in enumerate((1180,2470,3920)))+.7*NB(.09,2200,7000)*np.exp(-q*200)),z(k),.34 if k<50 else .15,(.25,-.25)[i%2]) # Uhr, schweigt ab Schlag 56,5
    for k in(50,51): f(boom(.9,44,6),z(k),.34)
    q=T(.5); f(norm(.8*np.sin(2*np.pi*135*q)*np.exp(-q*20)+.35*np.sin(2*np.pi*560*q)*np.exp(-q*35)+.8*NB(.5,500,3800)*(np.exp(-q*40)+.5*np.exp(-((q-.13)/.05)**2))),34.87,.42) # Griff an den Helm
    f(NB(2.6,3000,15000)*np.exp(-T(2.6)*1.8),z(58),.30); f(sat(boom(2.6,38,2),2),z(58),1.0); q=T(1.3); f(NB(1.3,250,2600)*np.sin(np.pi*q/1.3)**2,36.2,.45) # zweiter Einsatz, Ueberflug
    f(boom(.9,44,6),z(66),.3); f(holz(80),42.3,.5); f(NB(2,3000,14000)*np.exp(-T(2)*2.2),z(71),.18)                               # Kasten, Landung, Jubel
    e=np.interp(t,np.arange(0,D+1,.11),rng.uniform(.35,1,int((D+1)/.11)+1)[:len(np.arange(0,D+1,.11))]); f(norm(flt(nz(D)[:N],'band',[420,1700])*e)*L((46.3,0),(46.9,1),(50,.9),(51.6,.5),(52.05,0)),0,.14) # Menge, fern
    f(creak(.75,34),47.15,.28); f(sat(boom(2.2,34,2.3),2),z(80),.75); q=T(1.1); f(NB(1.1,180,2400)*np.exp(-q*3.5),z(80),.4)       # Knirschen, Aufschlag
    for i in range(8): q=T(.14); f(NB(.14,700,3600)*np.exp(-q*60),z(80)+.12+rng.exponential(.25),.14*rng.uniform(.5,1),rng.uniform(-.6,.6))
    q=T(1.1); f(NB(1.1,1500,9000)*np.sin(np.pi*q/1.1)**2,50.4,.14)                                                                # Licht
    W=[]
elif w=='smalls': # Bogen: Maschine pocht, ausgeduennt, erster Einsatz, unter Deck dumpf, Pfeife frei, nur Herz und Wasser, Holzschlaege, Stille, grosser Einsatz
    f2=lambda x,k,f,n=2: sosfiltfilt(butter(n,f,k,fs=SR,output='sos'),x,axis=0); sat=lambda x,d:np.tanh(x*d)/np.tanh(d); o=np.zeros((N+SR,2)); db=lambda x:10**(x/20)
    def st(a,b,ziel,g=1,f=None,zeit=None): # Stueck des Sounds ab Schlag a auf Schlag ziel, wahlweise gefiltert
        i,j=(max(int(z(a)*SR)-X,0) if a or ziel else 0),int(z(b)*SR)+X; s=m[i:j].copy(); s=f(s) if f else s; c=np.linspace(0,np.pi/2,2*X)[:,None]
        if i: s[:2*X]*=np.sin(c)
        s[-2*X:]*=np.cos(c); p=int(((z(ziel) if zeit is None else zeit)-z(a))*SR)+i; s=s[:len(o)-p]; o[p:p+len(s)]+=s*g
    leg=lambda x,t0,g: o.__setitem__(slice(int(t0*SR),int(t0*SR)+len(x)),o[int(t0*SR):int(t0*SR)+len(x)]+x[:,None]*g); tp=lambda f:lambda s:f2(s,'low',f); hoch=lambda f:lambda s:f2(s,'high',f)
    st(0,5,0,1.25); st(29,34,0,.3,tp(220)); st(5,8,5,.9,tp(1400)); st(8,10,8,.8,tp(1400)); st(8,13,10)    # Steuerhaus, Steg, Hut und Schaufelrad
    st(0,5.7,15,.5,tp(700)); [leg(heart(),z(15+i),.20) for i in range(6)]                                # Todesgefahr: Herzschlag
    st(13,18,21); st(18,23,26,1,tp(480)); st(18,23,26,.2,hoch(4000)); st(23,28,31); st(18,23,36,.8,tp(260)) # Familie, unter Deck, Kanonen, Pfeife
    st(0,5,41,.35,tp(300)); [leg(heart(),z(41+i),.22) for i in range(5)]; st(28,32,46)                   # Posten: nur Herz und Wasser; dann durch
    st(0,6.3,50,1,tp(520)); st(13,31,58); st(0,6,76,1,hoch(200)); st(5,7.76,82,1.2,None,52.0417+.16-3*.6105) # Klappen, grosser Einsatz bis zum Hut, Haus, Schleife in den Anfang
    n=int(6*.6105*SR); i=int(z(58)*SR); v=o[i:i+n].copy(); q=f2(sat(v*3.5,1.5),'band',[150,6000]); d=int(.011*SR); q[d:,1]=q[:-d,1].copy(); o[i:i+n]+=q*.22+.5*f2(sat(f2(v,'low',130)*3,2.5),'band',[150,420])
    o=o[:N]; kl=lambda x:f2(x,'high',60)+.58*f2(x,'high',1500); pg=lambda x:20*np.log10(np.sqrt((kl(x)**2).mean())+1e-9)
    SZ=[(0,5,-3.5),(5,10,-6.5),(10,15,-4.5),(15,20.7,-11),(21,26,-2),(26,31,-9),(31,36,-3.2),(36,41,-16),(41,45.9,-15),(46,50,-3.5),(50,56.3,-15),(58,64,.9),(64,69,-3.5),(69,71.8,-5),(72,76,-1.5),(76,82,-9),(82,85,-5)]; P=[] # Lautstaerke je Abschnitt (Schlag bis Schlag)
    for a,b,g in SZ: i,j=(int(z(a)*SR) if a else 0),min(int(z(b)*SR),N); g+=-14-pg(o[i:j]); P+=[((z(a) if a else 0)+(0 if a in(21,31,46,58,72) else .05),g),(z(b)-.01,g)]
    o*=db(np.interp(t,[a for a,_ in P],[b for _,b in P]))[:,None]; ruhe=np.ones(N)
    for a,b in((z(21)-.2,z(21)),(z(56.4),z(58))): ruhe*=1-np.clip((t-a)/.08,0,1)*(t<b)*.997              # Stille vor beiden Einsaetzen
    o*=ruhe[:,None]; f=lambda x,t0,g,p=0:fx.add(x,t0,g*.62,p); NB=lambda d,lo,hi:norm(flt(nz(d),'band',[lo,hi])); L=lambda *P:np.interp(t,[a for a,_ in P],[b for _,b in P])
    holz=lambda a=150:(lambda q:norm(np.sin(2*np.pi*a*q)*np.exp(-q*28)+.5*np.sin(2*np.pi*a*4.1*q)*np.exp(-q*45)+.5*NB(.3,600,3500)*np.exp(-q*60)))(T(.3))
    eisen=lambda a=70,d=.8:(lambda q:norm(np.sin(2*np.pi*a*q)*np.exp(-q*7)+.4*np.sin(2*np.pi*a*5.3*q)*np.exp(-q*14)+.25*np.sin(2*np.pi*a*9.7*q)*np.exp(-q*20)+.6*NB(d,200,2400)*np.exp(-q*26)))(T(d))
    see=NB(D+.1,180,1400)[:N]*(1+.5*np.sin(2*np.pi*.23*t))*(1+.3*np.sin(2*np.pi*.61*t+1)); f(see*L((0,.5),(3.2,.5),(3.3,.25),(6.3,.3),(12.9,.1),(13.1,.9),(16,.8),(16.1,.25),(19,.25),(19.2,.9),(25,.7),(25.3,1.3),(28.1,1.2),(28.4,1),(30.7,.7),(34.5,.6),(34.65,0),(35.5,0),(35.7,1),(46,.8),(46.5,0),(52.05,0)),0,.10)
    for k in np.arange(0,31.5,.5): # Dampfmaschine: Zylinder links, rechts
        g=np.interp(z(k),[0,3.2,3.3,8,8.15,9.3,9.4,13,16,16.1,19,19.3],[.5,.5,0,0,.7,.7,.12,.5,.4,.5,.45,.3])
        if g>.02: q=T(.28); f(norm(NB(.28,90,900)*np.exp(-q*16)+.7*np.sin(2*np.pi*58*q)*np.exp(-q*18)),z(k),.34*g*(1 if k%1==0 else .6),(-.25,.25)[int(k*2)%2])
    f(creak(.9,46),.1,.16,-.5); f(creak(.8,52),1.9,.12,-.4); f(whoosh(.4,300,3500),z(1)-.14,.28)          # Laterne, Kopfdrehung
    for i in range(10): f(holz(105+8*(i%3)),3.3+i*.3053,.30*(1-.07*i),.1+.05*(i%2))                         # Schritte auf dem Steg
    f(brush(.2,5000),z(12)-.03,.35,-.3); q=T(.7); f(NB(.7,300,3000)*np.exp(-q*5),z(12),.16,.4); f(holz(85),z(12)+.35,.3,.4) # Hut sitzt, Leine faellt
    for i in range(9): q=T(.22); f(NB(.22,250,3600)*np.sin(np.pi*q/.22),8.15+.13*i,.10+.008*i)            # Schaufeln im Wasser
    f(whoosh(.3,700,5000),z(17)-.06,.30,.3); f(slap(),z(17)+.33,.18,.3)                                  # Hut rutscht, Finger fangen ihn
    f(NB(2.2,2500,13000)*np.exp(-T(2.2)*2),z(21),.26); f(sat(boom(2.2,40,2.2),2),z(21),.8); f(slap(),z(21)+.3,.22); f(whoosh(.35,400,3000),z(23)-.3,.22,.4); f(holz(120),z(23),.3,.4) # Nebel reisst auf, Griff, Kind springt
    f(creak(.5,40),z(26)+.02,.22); f(holz(62),z(26)+.5,.75); f(holz(48),z(26)+.53,.5)                    # Luke zu
    for k in range(31,36): f(eisen(62+3*(k%2)),z(k),.62,(-.5,.5,-.4,.4,0)[k-31]); f(boom(1.0,40,5),z(k),.42) # Rohre schieben sich vor
    for (a,b),g in zip([(z(37),z(38.2)),(z(38.6),z(39.8)),(z(40.2),z(40.6))],(1,1,1)): # Dampfpfeife genau wie PFIFF in lang.js: lang, lang, kurz
        d=b-a; q=T(d+.18); sc=1-.07*np.exp(-q*28)-.05*np.clip((q-d)/.18,0,1); y=0
        for j,(h,v) in enumerate(((349,1),(440,.85),(523,.75),(698,.35),(880,.3),(1047,.2))): y=y+v*np.sin(2*np.pi*np.cumsum(h*sc*(1+.004*np.sin(2*np.pi*6.3*q+j)))/SR+j)
        e=np.clip(q/.045,0,1)*np.clip((d+.14-q)/.14,0,1); x=norm(sat(norm(y),1.6)+.32*NB(d+.18,1200,7000)); f(x*e,a,.98); f(x*e*.9,a+.19,.16,.6); f(x*e*.8,a+.37,.09,-.6); f(NB(d+.7,2500,12000)*np.clip(T(d+.7)/.03,0,1)*np.exp(-np.clip(T(d+.7)-d,0,9)*7),a,.20)
    f(creak(.7,60),z(41)+.1,.12,-.5); f(creak(.8,44),z(43)-.1,.14,-.5); f(breath(False,1.1),z(43)+.15,.16,.3)  # Laterne sucht, senkt sich
    f(breath(False,1.3),z(47)-.1,.28,-.3); f(whoosh(.9,200,2500),z(46)-.1,.24)                             # Ausatmen
    for i,k in enumerate((50,51,53,55)): f(holz(72+6*i),z(k),.95,(-.5,-.15,.2,.5)[i]); f(eisen(56,.9),z(k)+.14,.5,(-.5,-.15,.2,.5)[i]); f(boom(1.1,38,4.5),z(k),.45)
    q=T(.5); f(norm(NB(.5,300,6000)*np.exp(-q*22)+.8*np.sin(2*np.pi*70*q)*np.exp(-q*20)),z(58),.7); f(sat(boom(2.6,38,2),2),z(58),1.0); f(NB(2.6,3000,15000)*np.exp(-T(2.6)*1.8),z(58),.30) # Laken knallt hoch
    for i in range(22): a=z(58)+.45+i*.155+.05*rng.random(); f(paper(.2),a,.17*np.exp(-i*.10)*rng.uniform(.6,1),.3)     # Stoff schlaegt im Wind
    for i in range(6): f(creak(.25,80),z(58.6+i),.10,-.2)                                               # Seil durch die Rolle
    for k in range(65,69): f(holz(84),z(k)+.28,.30,.5)                                                   # Klappen zu
    f(whoosh(.7,250,3500),z(72)-.1,.32); f(NB(2,3000,13000)*np.exp(-T(2)*2),z(72),.16)                   # Hut ab
    for i,k in enumerate((80.25,80.9,81)): q=T(.12); f(norm(sum(np.sin(2*np.pi*a*q+j)*np.exp(-q*(60+20*j)) for j,a in enumerate((1650,2900,4300)))+.6*NB(.12,2000,8000)*np.exp(-q*150)),z(k),.30,-.3) # Schluessel
    f(holz(95),z(82)-.03,.45,-.3); f(creak(.8,38),z(82)+.03,.22,-.3); f(NB(1.4,1500,9000)*np.sin(np.pi*T(1.4)/1.4)**2,z(82),.10)
    W=[(5,.14),(10,.2),(31,.25),(64,.18),(76,.2)]
elif w=='ralston': # Bogen: Stein mahlt, tief, Metall auf Fels, erster Einsatz, bricht ab, Herz wird langsamer und lauter, Kinderschritte, nur Atem, grosser warmer Einsatz, fast still, Befreiung, Schleife
    f2=lambda x,k,f,n=2: sosfiltfilt(butter(n,f,k,fs=SR,output='sos'),x,axis=0); sat=lambda x,d:np.tanh(x*d)/np.tanh(d); o=np.zeros((N+SR,2)); db=lambda x:10**(x/20)
    def st(a,b,ziel,g=1,f=None,zeit=None): # Stueck des Sounds ab Schlag a auf Schlag ziel, wahlweise gefiltert
        i,j=(max(int(z(a)*SR)-X,0) if a or ziel else 0),int(z(b)*SR)+X; s=m[i:j].copy(); s=f(s) if f else s; c=np.linspace(0,np.pi/2,2*X)[:,None]
        if i: s[:2*X]*=np.sin(c)
        s[-2*X:]*=np.cos(c); p=int(((z(ziel) if zeit is None else zeit)-z(a))*SR)+i; s=s[:len(o)-p]; o[p:p+len(s)]+=s*g
    leg=lambda x,t0,g: o.__setitem__(slice(int(t0*SR),int(t0*SR)+len(x)),o[int(t0*SR):int(t0*SR)+len(x)]+x[:,None]*g); tp=lambda f:lambda s:f2(s,'low',f); hoch=lambda f:lambda s:f2(s,'high',f)
    st(0,5,0,1.25); st(29,34,0,.35,tp(220)); st(5,8,5,.9,tp(1800)); st(8,10,8,.9); st(8,13,10)             # Block, Hochebene, Ziehen und Druecken
    st(0,5.4,15,.8,tp(900)); st(29,34.4,15,.4,tp(200)); st(13,18,21)                                     # Messer; erster Einsatz
    st(18,23,31,.8,tp(420)); st(23,28,36,.8,tp(560)); st(28,33,41,.9,tp(800)); [leg(heart(),z(k),.20) for k in (28.9,29.9,30.9,31.9,32.9,34,35.1,36.3,37.5,38.8,40.1,41.5,42.9,44.4)] # Herz wird langsamer, die Musik darunter oeffnet sich
    st(28,32,46); st(0,6,50,1,tp(600)); st(13,19,58); st(0,5,64,.8,hoch(260)); [leg(heart(),z(64+1.25*i),.12) for i in range(4)]
    st(11,13,69); st(13,18,71); st(0,6.3,76,1,hoch(160)); st(5,7.76,82,1.2,None,52.0417+.16-3*.6105)         # Schritt ins Licht, Wiese, Schleife in den Anfang
    n=int(6*.6105*SR); i=int(z(58)*SR); v=o[i:i+n].copy(); q=f2(sat(v*3.2,1.4),'band',[130,4200]); d=int(.011*SR); q[d:,1]=q[:-d,1].copy(); o[i:i+n]+=q*.24+.55*f2(sat(f2(v,'low',130)*3,2.5),'band',[110,400]) # zweiter Einsatz breiter und waermer
    o=o[:N]; kl=lambda x:f2(x,'high',60)+.58*f2(x,'high',1500); pg=lambda x:20*np.log10(np.sqrt((kl(x)**2).mean())+1e-9)
    SZ=[(0,5,-3.8),(5,10,-6.5),(10,15,-4.5),(15,20.7,-8),(21,26,-2),(28.9,31,-20),(31,36,-12),(36,41,-11),(41,45.9,-9.5),(46,50,-4),(50,56,-14),(58,64,.9),(64,69,-15),(69,70.9,-6),(71,76,-1.5),(76,82,-6),(82,85,-5)]; P=[] # Lautstaerke je Abschnitt (Schlag bis Schlag)
    for a,b,g in SZ: i,j=(int(z(a)*SR) if a else 0),min(int(z(b)*SR),N); g+=-14-pg(o[i:j]); P+=[((z(a) if a else 0)+(0 if a in(21,58,71) else .05),g),(z(b)-.01,g)]
    o*=db(np.interp(t,[a for a,_ in P],[b for _,b in P]))[:,None]; ruhe=np.ones(N)
    for a,b in((z(20)+.05,z(21)),(z(26)-.02,z(28.9)),(z(55.95),z(58))): ruhe*=1-np.clip((t-a)/.10,0,1)*(t<b)*.997 # Stille: er lauscht, keine Antwort, nur Atem
    o*=ruhe[:,None]; f=lambda x,t0,g,p=0:fx.add(x,t0,g*.62,p); NB=lambda d,lo,hi:norm(flt(nz(d),'band',[lo,hi])); L=lambda *P:np.interp(t,[a for a,_ in P],[b for _,b in P])
    stein=lambda a=70,d=.5:(lambda q:norm(np.sin(2*np.pi*a*q)*np.exp(-q*17)+.7*NB(d,180,2400)*np.exp(-q*24)+.25*NB(d,1500,6000)*np.exp(-q*60)))(T(d))
    stahl=lambda a=2350:(lambda q:norm(np.sin(2*np.pi*a*q)*np.exp(-q*30)+.6*np.sin(2*np.pi*a*1.53*q+1)*np.exp(-q*42)+.35*np.sin(2*np.pi*a*2.41*q)*np.exp(-q*60)+.9*NB(.4,1400,9000)*np.exp(-q*95)+.7*np.sin(2*np.pi*130*q)*np.exp(-q*35)))(T(.4))
    wind=NB(D+.1,160,900)[:N]*(1+.5*np.sin(2*np.pi*.19*t))*(1+.3*np.sin(2*np.pi*.47*t+1)); f(wind*L((0,.3),(3.2,.3),(4.3,1),(6.2,.9),(6.3,.25),(12.4,.35),(12.95,.1),(16,.15),(16.2,.55),(19,.4),(25,.3),(28.3,.35),(30.6,.3),(30.8,.12),(34.2,.05),(34.4,0),(39.2,0),(39.5,.35),(42.3,.3),(46.5,.5),(50.5,.5),(52.05,.3)),0,.10)
    mahl=f2(NB(D+.1,70,620)[:N],'low',700)*(.35+.65*np.abs(f2(nz(D)[:N],'low',14)*28).clip(0,1)); f(norm(mahl)*L((0,1),(.70,1.15),(.78,.2),(1.2,.35),(1.38,.9),(1.7,.25),(1.98,.9),(2.3,.25),(2.6,1),(3.0,.5),(3.2,0),(6.25,0),(6.35,.7),(6.85,.5),(6.9,1),(7.9,.6),(8.1,1.1),(8.9,.7),(9.2,0),(50.6,0),(51.5,.5),(52.05,1)),0,.50) # Stein mahlt, am Schluss wieder
    f(stein(52,.8),z(1),.85); f(sat(boom(1.2,40,4),1.6),z(1),.6); [f(stein(150,.2),z(1)+.25+.28*i,.12,(-.5,.3)[i%2]) for i in range(7)]
    f(whoosh(1.1,200,2600),z(5)-.05,.30); f(whoosh(.5,500,5000),4.12,.26); [f(stein(64+6*i,.5),z(k),.5,-.25) for i,k in enumerate((10,11,13))]; f(creak(.9,40),z(13)+.1,.16,-.3)
    for i,k in enumerate(range(15,20)): f(stahl(2250+90*(i%3)),z(k),.95,-.2); f(stein(118,.3),z(k),.34,-.2); [f(stein(300,.12),z(k)+.12+.09*j,.07,-.3) for j in range(3)]
    f(breath(True,.8),z(20)+.02,.22); f(NB(2.2,2500,13000)*np.exp(-T(2.2)*2),z(21),.26); f(sat(boom(2.2,40,2.2),2),z(21),.85); [f(whoosh(.5,350,2600),z(k)-.10,.20) for k in(22,23,24,25)]
    for a in(26.55,26.75,27.1,27.25,27.6): f(paper(.16),z(a),.13,.35)                                      # Rascheln
    f(stein(190,.25),z(28),.16); [f(stein(420+40*(i%3),.08),z(28.6)+.05*i,.17*(1-.05*i),.2+.06*i) for i in range(11)]; f(creak(.8,58),z(29.1),.16,.2); f(breath(False,1.0),z(29.5),.14)  # Ratte weg, Gurt knarzt
    for i,k in enumerate((31,32,33,34)): f(bubbles(.34,5,420,1100),z(k),.24,-.1); f(whoosh(.3,300,2400),z(k)-.1,.12)
    q=T(.5); dr=norm(np.sin(2*np.pi*np.cumsum(900+1500*np.exp(-q*40)+260*q)/SR)*np.exp(-q*19)); [f(dr,z(35)+.14*i,.5*.45**i,(0,.5,-.5,.3)[i]) for i in range(4)] # letzter Tropfen mit Hall
    q=T(.07); [f(np.sin(2*np.pi*a*q)*np.hanning(len(q)),z(k)+d,.13) for a,k,d in((1850,36,.02),(1850,36,.14),(1400,40.7,0))]; [f(NB(.22,700,2200)*np.hanning(len(T(.22))),z(k),.13) for k in(37,39)]; f(breath(False,1.2),z(38.9),.15)
    for i,k in enumerate(range(41,46)): q=T(.44); f(norm(NB(.44,1900,7500)*(.5+.5*np.abs(np.sin(2*np.pi*(21+4*i)*q)))*np.sin(np.pi*q/.44)**.5+.4*NB(.44,300,900)*np.exp(-q*12)),z(k),.34,-.25+.12*i); f(stahl(2600),z(k),.16,-.25+.12*i)
    q=T(.10); [f(norm(np.sin(2*np.pi*2048*q)+.3*np.sin(2*np.pi*4096*q))*np.hanning(len(q))**.4,z(47)+d,.26) for d in(0,.16)]; f(boom(1.3,42,3.6),z(47),.45); f(breath(True,.55),z(48)-.02,.34); f(breath(False,1.2),z(49),.28) # 0:00 Uhr, er atmet
    k=z(50)
    while k<z(56)-.05: # Kinderschritte, je Sprung naeher; 12 rad/s wie im Bild
        g=(.07,.15,.28,.46)[sum(k>=z(a)-.01 for a in(51,53,55))]; q=T(.13); f(norm(np.sin(2*np.pi*165*q)*np.exp(-q*45)+.8*NB(.13,500,4200)*np.exp(-q*55)),k,g,(-.2,.2)[int(round((k-z(50))/.2618))%2]); k+=.2618
    f(breath(False,1.0),z(56)+.12,.34); f(breath(True,.55),z(57)+.12,.20)
    f(NB(2.8,3000,15000)*np.exp(-T(2.8)*1.6),z(58),.30); f(sat(boom(2.6,38,2),2),z(58),1.0); f(whoosh(.5,400,5000),z(58)-.03,.34); [f(stein(90+30*(i%4),.4),z(58)+.05+.11*i,.20*(1-.08*i),(-.7,.7)[i%2]) for i in range(8)] # Waende weichen
    for k in np.arange(65,69,.5): q=T(.06); f(norm(np.sin(2*np.pi*1500*q)*np.exp(-q*110)+.5*NB(.06,2500,8000)*np.exp(-q*200)),z(k),.10,.15)
    f(breath(False,1.5),z(64)+.1,.20); f(stein(74,.5),z(69)+.50,.55,-.1); f(stein(82,.4),z(70)+.25,.4,.1); f(whoosh(.5,300,3500),z(69)-.05,.24); f(NB(2.4,3000,14000)*np.exp(-T(2.4)*1.9),z(71),.24); f(sat(boom(2,40,2.4),2),z(71),.7); f(breath(False,1.6),z(73.2),.26)
    for a,b,g,p in((76.3,3300,1,.5),(76.55,3900,.8,.5),(77.9,2900,.8,-.6),(78.1,3500,1,-.6),(78.3,3100,.7,-.6),(80.2,3600,.6,.4),(80.45,4100,.5,.4)): q=T(.11); f(np.sin(2*np.pi*np.cumsum(b+700*np.sin(2*np.pi*q/.11))/SR)*np.hanning(len(q)),z(a),.07*g,p) # Voegel
    f(whoosh(.5,500,4500),z(76)-.05,.30); f(paper(.3),z(76)+.1,.10); f(whoosh(1.2,2400,200,False),z(82),.24)
    W=[(10,.14),(15,.14),(31,.14),(36,.16),(46,.18),(64,.14)]
else: sys.exit('Zweig mit W fuer %s fehlt'%w)
for k,g in W: fx.add(whoosh(.45,250,4000),z(k)-.12,g)
for k,g in((21,.3),(58,.42)) if not EIGEN else((21,.12),): fx.add(boom(1.6,38,3.4),z(k),g)
o=np.stack([o[:,0]*.9+fx.l[:N],o[:,1]*.9+fx.r[:N]],1); o*=np.clip((D-t)/(1.0 if not EIGEN else .012),0,1)[:,None]
if os.environ.get('SPUREN'): wavfile.write(os.environ['SPUREN']+'/fx.wav',SR,np.stack([fx.l[:N],fx.r[:N]],1).astype(np.float32)); wavfile.write(os.environ['SPUREN']+'/ges.wav',SR,o.astype(np.float32))
wavfile.write(K+'roh.wav',SR,(o/np.abs(o).max()*.9*32767).astype(np.int16))
if EIGEN: # feste Verstaerkung statt loudnorm: loudnorm gleicht laut und leise an und nimmt dem zweiten Einsatz die Groesse
    import re; I=lambda p:float(re.search(r'I:\s+(-?[\d.]+)',subprocess.run(['ffmpeg','-hide_banner','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1])[1]); g=-14-I(K+'roh.wav')
    for _ in range(5):
        subprocess.run(['ffmpeg','-v','error','-y','-i',K+'roh.wav','-af','volume=%.2fdB,aresample=192000,alimiter=limit=%s:attack=4:release=60:level=false,aresample=48000'%(g,'0.80' if w=='brueder' else '0.72'),K+'ton_%s.wav'%w],check=True); i=I(K+'ton_%s.wav'%w)
        if abs(i+14)<.06: break
        g+=-14-i
    print('Verstaerkung %.1f dB, %.1f LUFS'%(g,i)); sys.exit(print(K+'ton_%s.wav'%w))
subprocess.run(['ffmpeg','-v','error','-y','-i',K+'roh.wav','-af','loudnorm=I=-14:TP=-1.8:LRA=11','-ar','48000',K+'ton_%s.wav'%w],check=True); print(K+'ton_%s.wav'%w)
