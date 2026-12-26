"""Ton der Okene-Folgen. DAUER=46.8 python3 klang.py 01 stimme48.wav bild.mp4 ziel.mp4
Je Szene ein Raumklang (A), darueber Musikflaechen (M) und Einzelklaenge zu Untertitel-Zeiten U('...'). Fuer die Toten kein Schlag."""
import os,sys,re,json
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'../../../studio/stile'))
from tonlib import *
NR=sys.argv[1]; Q=open(f'{H}/folge{NR}/zeiten.js').read(); L=json.loads(re.search(r'L=(\[.*?\]),GR',Q)[1]); UT=json.loads(re.search(r'UT=(\[\[.*\]\]),ENDE',Q)[1])
MU,FX=Bus(),Bus(); L=L+[D]
def U(s,n=0): return [a for a,x,b,c in UT if x==s][n]
f=FX.add; r=lambda a=-.7,b=.7:rng.uniform(a,b)
def tropfen(): t=T(.16); return norm(np.sin(2*np.pi*np.cumsum(900+1500*t/.16)/SR)*np.exp(-t*30))
def wind(d,lo=180,hi=900): t=T(d); return norm(flt(nz(d),'band',[lo,hi])*(.6+.4*np.sin(2*np.pi*.35*t+r(0,6)))*np.clip(t*3,0,1)*np.clip((d-t)*4,0,1))
def regen(d): t=T(d); return norm(flt(nz(d),'band',[2500,9000])*np.clip(t*4,0,1)*np.clip((d-t)*4,0,1))
def rausch(d,lo=90,hi=1800,k=1.6): t=T(d); return norm(flt(nz(d),'band',[lo,hi])*np.minimum(1,t*3)*np.exp(-np.maximum(0,t-d*.35)*k))
def schluck(d=.7): t=T(d); return norm(flt(nz(d),'low',900)*np.exp(-t*7)+.7*np.sin(2*np.pi*np.cumsum(260*np.exp(-t*4)+60)/SR)*np.exp(-t*6))
def motor(d,fq=46): t=T(d); return norm(flt(np.sign(np.sin(2*np.pi*fq*t))+.5*np.sin(2*np.pi*fq*2.02*t),'low',240)*np.clip(t*4,0,1)*np.clip((d-t)*4,0,1))
def brummen(a,b,g=.40,m=36.7):
    d=b-a+.25; t=T(d); MU.add(norm(np.sin(2*np.pi*m*t)+.7*np.sin(2*np.pi*(m+.25)*t)+.35*np.sin(2*np.pi*2*m*t)+.4*norm(flt(nz(d),'low',160)))*np.clip(t*3,0,1)*np.clip((d-t)*5,0,1),a,g)
# Raumklaenge
def innen(a,b,atem=1):
    brummen(a,b); x=a+r(.2,.8)
    while x<b-.2: f(tropfen(),x,.08,r()); x+=r(.7,1.6)
    if atem:
        x=a+.25;i=0
        while x<b-.9: f(breath(i%2==0,1.05),x,.10*atem); x+=1.25;i+=1
def gang(a,b,g=1): brummen(a,b,.34,41); f(wind(b-a,60,300),a,.13*g); f(bubbles(b-a,int(9*(b-a)),260,900),a,.10*g,.2)
def tief(a,b): f(whoosh(.7,200,2500,False),max(0,a-.12),.17); f(boom(2.2,32,2.4),a,.38); f(bubbles(b-a,int(10*(b-a)),240,800),a,.07,.4); f(creak(min(2.0,b-a),48),a+(b-a)*.45,.09,-.4); brummen(a,b,.30)
def see(a,b,sturm=1): f(wind(b-a),a,.17*sturm); f(regen(b-a),a,.05*sturm); f(rausch(min(2.6,b-a),70,700,.7),a+.1,.16,-.3)
def still(a,b): brummen(a,b,.12)
def warm(a,b): pass
def kueche(a,b): f(regen(b-a),a,.035,.4); f(bubbles(b-a,int(16*(b-a)),200,500),a,.045,.5); f(metal(.5,520),a+.35,.05,.4)
# Musikflaechen: a,b,Akkord,Lautstaerke,Helligkeit
def M(a,b,ak,g=.15,cut=950,an=.9): MU.add(pad(ak,b-a+.5,min(an,(b-a)/2),cut),a,g)
def folgeM(a,b,aks,g=.15,cut=950):
    s=(b-a)/len(aks)
    for i,x in enumerate(aks): M(a+i*s,a+(i+1)*s,x,g,cut)
def puls(a,b,m=38,s=.52,g=.17,zu=0):
    x=a;i=0
    while x<b: MU.add(bass(m+(0,0,3,-2)[(i//8)%4],.4),x,g*(.6+.4*(x-a)/(b-a))); x+=s*(1-zu*(x-a)/(b-a)); i+=1
def herz(a,b,s=.8,g=.26):
    x=a
    while x<b: f(heart(),x,g); x+=s
def rumms(t,g=1): f(boom(1.8,40,3.4),t,.7*g); f(slap(),t,.35*g); f(rausch(1.0,80,900,3),t,.2*g)
def schlag(t,g=1,m=142,p=0): f(metal(2.4,m),t,.38*g,p); f(boom(1.4,50,5),t,.75*g); f(slap(),t,.4*g); [f(tropfen(),t+.4+k*.07,.05,r()) for k in range(4)]
def anzeige(t): f(sq(81,.07,.5,25),t,.045); f(sq(88,.09,.5,20),t+.07,.045)
def alarm(t): f(sq(76,.10,.5,14),t,.05); f(sq(70,.14,.5,12),t+.11,.05)
def zug(t,g=.24,d=.8): f(breath(True,d),t,g)
MOLL=[[50,53,57],[46,53,58],[43,50,58],[45,52,57]]; HELL=[[50,57,62,66],[43,50,59,62],[45,52,61,64],[50,57,62,66]]
def szenen(liste):
    for i,(a,k,*o) in enumerate(liste): k(a,liste[i+1][0] if i+1<len(liste) else D,*o)
def F01():
    kab=U('IN EINE KLEINE KABINE.'); st=U('EIN STOSS.')
    szenen([(0,still),(L[1],see),(L[2],kueche),(U('ZWÖLF MÄNNER'),see),(L[3],see,1.6),(L[4],still),(L[5],gang),(L[6],gang),(L[7],gang),(L[8],gang),(L[9],gang,1.8),(kab,innen),(st-.32,tief),(L[11],innen,.8),(L[12],innen,.5)])
    f(creak(2.6,52),.05,.30); f(wind(3.3),0,.16); f(whoosh(.9,200,1800),1.0,.2); f(metal(.8,430),1.35,.12,.5); f(slap(),1.9,.2,-.5); f(metal(.6,610),2.3,.08,-.4); puls(.1,3.3,38,.5,.2)
    anzeige(L[1]+.1); folgeM(L[1],L[3],MOLL,.15); [f(pop(300,800),U('ZWÖLF MÄNNER')+i*.045,.05,-.5+i/11) for i in range(12)]
    # Welle: anlaufen, einen Moment still, dann der Schlag
    f(riser(1.0,70,260),L[3]-.35,.22); f(rausch(2.6,60,2600,1.0),L[3]+.55,.75); rumms(L[3]+.72,1.25); f(creak(1.4,45),L[3]+1.1,.4); f(rausch(1.2,300,6000,3),L[3]+.75,.3)
    f(whoosh(1.2,250,1600),L[4],.26); f(metal(1.2,300),L[4]+.5,.2,.4); rumms(L[4]+1.25,.6); [f(slap(),L[4]+x,.16,r()) for x in(.75,1.0,1.55)]
    lic=U('GEHT AUS.'); [f(snap(),lic-.4+x,.12) for x in(0,.09,.22)]; f(boom(1.4,60,6),lic,.4); f(sq(45,.5,.5,9),lic,.10)
    for x in np.arange(L[5]+.5,L[8],1.25): f(sq(69,.32,.5,3),x,.026,.3)
    puls(L[5],L[8],38,.52,.19); folgeM(L[5],L[8],MOLL[:3],.13); [f(slap(),U('FEST.')+x,.12,.5) for x in(-.7,-.45,.02,.25)]; [f(boom(.5,70,9),U('FEST.')+x,.25,.5) for x in(-.7,-.45,.02,.25)]
    for i,x in enumerate(np.arange(L[7]+.2,L[8]-.3,.52)): f(rausch(.35,300,1800,6),x,.12,(-.3,.3)[i%2])
    w=U('DAS WASSER'); f(riser(.8,80,300),w-.85,.2); f(rausch(1.9,60,3500,1.6),w,.72); f(boom(2,38,3),w,.7)
    f(rausch(kab-L[9],80,900,.3),L[9]-.3,.24); f(bubbles(kab-L[9],50,250,900),L[9],.12); puls(L[9],kab,38,.36,.2); f(creak(1.6,60),U('SIE DRÜCKT IHN')+.26,.16,.5)
    f(rausch(.7,300,4000,5),kab+.02,.42); zug(kab+.1,.34,.6)
    f(riser(.5,60,160),st-.55,.12); rumms(st,1.35); f(creak(2.4,40),st+.5,.28); anzeige(U('DREISSIG METER TIEF.')+.1)
    f(rausch(3.4,90,700,.25),U('DAS WASSER STEIGT.'),.2); f(riser(3.2,55,150),U('DAS WASSER STEIGT.'),.16); herz(U('BIS ZUM BAUCH.'),L[12]-.4,.62,.24); folgeM(L[11],L[12]-.3,MOLL[:2],.14)
    zug(U('EINFACH AUF.')+.35,.16,1.1); M(U('EINFACH AUF.')+.1,D,[50,57,64],.12,1200)
def F02():
    ov,la,co,li=U('OVERALLS,'),U('ZWEI KLEINE LAMPEN'),U('UND EINE COLA.'),U('GEHT DAS LICHT AUS.')
    szenen([(0,gang),(L[1],tief),(L[2],innen),(L[3],innen,.6),(L[4],innen,.5),(L[5],innen,.5),(L[6],innen,0),(L[7]-.45,gang),(L[8],gang),(L[9],gang),(L[10],gang),(L[11],innen,0),(L[12],innen,.7),(L[13],innen,.5)])
    f(rausch(.6,200,1500,4),.02,.24); puls(0,3.5,38,.5,.2); M(0,3.6,[50,53,57],.14); anzeige(U('DREISSIG METER TIEF,')); folgeM(L[1],L[3],MOLL,.14); herz(L[2],L[3],.7,.24)
    f(paper(.4),ov,.16); anzeige(ov+.1); f(snap(),la+.36,.2); f(snap(),la+.6,.2); f(pop(500,1300),la+.38,.08); M(la+.35,L[5],[53,57,62,65],.14,1600); anzeige(la+.4); f(metal(.4,760),co+.05,.12); anzeige(co+.15)
    [f(paper(.35),U('REISST ER')+x,.26,(-.3,.3)[i%2]) for i,x in enumerate((0,.45,.85,1.25))]; [f(paper(.18),U('EIN SEIL',1)+x,.12) for x in(0,.3,.62)]
    f(paper(.2),U('MACHT ER FEST.'),.16,-.4); f(creak(.5,120),U('MACHT ER FEST.')+.35,.14,-.4)
    zug(U('DANN HOLT ER LUFT.')+.15,.42,1.0); tau=U('UND TAUCHT.'); f(rausch(.8,200,5000,5),tau+.42,.45); f(schluck(),tau+.45,.45); f(bubbles(1.2,50,300,1300),tau+.5,.25)
    puls(L[7],L[10],38,.5,.19,.35); folgeM(L[7],L[10],MOLL,.13); [f(boom(.8,48,6),U(x),.3) for x in('TÜREN.','TREPPEN.','GÄNGE.')]
    [f(boom(.6,64,8),U(x)+.05,.6) or f(slap(),U(x)+.05,.22) for x in('EINE WAND.','NOCH EINE WAND.','KEIN AUSGANG.')]; herz(U('EINE WAND.'),L[11]-.3,.6,.26); alarm(U('WIRD KNAPP.')); alarm(U('WIRD KNAPP.')+.4); alarm(U('ZIEHT ER SICH')-.04); alarm(U('ZURÜCK.')+.12)
    f(riser(2.6,90,340),L[11]-2.75,.15); [f(creak(.35,130),x,.10) for x in(U('HAND FÜR HAND')+.06,U('ZIEHT ER SICH')+.11,U('AM SEIL')+.16,U('ZURÜCK.')+.22)]
    f(rausch(.8,300,6000,5),L[11]+.05,.5); zug(L[11]+.2,.5,.8); f(breath(False,.8),L[11]+1.1,.26); zug(L[11]+1.9,.24,.8); f(breath(False,.9),L[11]+2.6,.16)
    M(L[12],L[13],[45,52,57],.16); [f(snap(),li-.15+x,.14) for x in(0,.12,.3)]; f(sq(45,.5,.5,9),li+.55,.08); f(boom(1.6,44,4),li+.55,.45); M(li+.6,D,[38,45],.16,500)
def F03():
    kr,hoert=U('KNABBERN KREBSE'),U('ETWAS.')
    szenen([(0,innen,1.4),(L[1],tief),(L[2],innen),(L[3],innen),(L[5],innen),(L[6],innen,.6),(L[7],innen,.4),(L[8],innen),(L[9],innen,.4),(U('ER DENKT')-.0,warm),(L[10],innen),(L[13]-.45,innen,0)])
    zug(1.95,.34,.8); f(breath(False,1.0),2.75,.34); f(boom(1.8,38,3),2.26,.45); M(0,4.0,[50,53,57],.14); herz(.1,1.9,.75,.2)
    folgeM(L[1],L[3],MOLL,.14); anzeige(U('SAUERSTOFF')); alarm(U('GIFTIGER.')); puls(U('ABER MIT JEDEM'),L[5]-.2,38,.52,.15)
    [f(snap(),x,.05) for x in np.arange(L[3]+1.2,L[4]+1.6,.16)]; [f(boom(1.2,44,5),U(x)+.2,.4) for x in('NACH 56 STUNDEN','NACH 79 STUNDEN')]; folgeM(L[3],L[5]-.2,[[45,51,57],[44,50,56]],.15); f(sq(57,1.2,.5,3),U('BEWUSSTLOS.'),.04)
    herz(U('WER ANGST HAT,'),L[6]-.1,.42,.32); [f(breath(i%2==0,.42),U('WER ANGST HAT,')+.1+i*.42,.2) for i in range(4)]
    f(wind(3.4,300,1400),U('DAS WASSER'),.10); M(L[6],L[7],[50,56,57],.14); [f(slap(),L[7]+x,.12,.3) for x in(.5,.9,1.3)]; [f(boom(.4,90,10),L[7]+x,.25,.3) for x in(.5,.9,1.3)]; f(rausch(.7,300,3000,5),U('UM HÖHER ZU SITZEN.')-.05,.2); M(L[7],L[8],[48,55,60],.12)
    M(L[8],L[9],[49,50,56],.13); [f(snap(),kr+x,.09,r()) for x in np.cumsum(rng.uniform(.06,.17,14))]; f(flt(nz(.5),'high',4000)*np.exp(-T(.5)*7),U('BRENNT'),.05)
    M(L[9],L[10],[53,57,60,65],.24,1800); M(U('ER DENKT'),L[10],[72,77],.06,3000)
    for x,m in((L[10],45),(L[11],44),(L[12],42)): f(boom(1.5,m,4),x,.55); f(snap(),x,.12); f(breath(False,1.0),x+.3,.13)
    puls(L[10],L[13]-.5,36,.5,.17); alarm(L[12]+.05)
    # Stille, dann Schlaege von aussen
    schlag(hoert+.5,1.0,142,-.2); schlag(hoert+1.0,.9,142,.2)
def F04():
    H1=(.03,.52,1.02,1.45); H2=[L[2]+x for x in(.10,.55,1.0,1.45,1.9)]; lic=U('EIN LICHT!'); hin=U('UND SCHWIMMT')
    szenen([(0,innen,0),(L[1],innen),(U('AM MEERESGRUND.')-.85,tief),(L[2],innen,0),(L[3],still),(L[4],tief),(U('SIE SIND HIER,'),gang),(L[5],innen,.4),(L[7],innen,0),(hin,gang),(L[8],gang),(L[9],still),(L[10],gang),(L[11],gang),(U('ZURÜCK'),innen,0),(L[12],tief),(L[13],innen,.6)])
    [schlag(x,(1.1,.8,.85,.8)[i],142,(-.1,.3,-.3,.1)[i]) for i,x in enumerate(H1)]; zug(1.0,.2,.6); folgeM(L[1],L[2],MOLL[:3],.14); [schlag(x,.62,210,.3) for x in H2]; puls(L[2],L[3]-.1,38,.45,.18); herz(L[3]+.4,L[4]-.1,.72,.3)
    folgeM(L[4],L[5],MOLL[:2],.13); f(riser(1.7,180,560),L[5]+.05,.13); f(bubbles(2.4,40,300,1100),L[5]+.2,.12); M(lic,U('WIEDER WEG.')-.7,[50,57,62,66],.30,2200,.3); M(lic+.1,U('EIN TAUCHER')+1.6,[74,78],.07,3500); f(boom(1.6,40,3),lic,.35)
    f(rausch(.8,300,3500,4),U('EIN TAUCHER')+.1,.25); f(bubbles(1.4,60,250,1200),U('EIN TAUCHER')+.1,.2); f(whoosh(.9,300,2500,False),U('IST ER SCHON'),.24); f(boom(1.8,36,3),U('WIEDER WEG.')-.1,.4); f(bubbles(1.0,30,250,900),U('IST ER SCHON'),.18)
    zug(L[7]+.15,.42,.95); f(rausch(.7,200,5000,5),hin-.05,.42); f(schluck(),hin,.42); f(bubbles(1.0,45,300,1300),hin+.05,.24)
    puls(L[8],L[9]-.1,38,.48,.21,.3); folgeM(L[8],L[9]-.1,[[50,57,62],[46,53,58]],.17); f(boom(2.2,34,2.4),U('VERSCHWUNDEN.'),.5); herz(L[10],L[11],.55,.32); M(L[10],L[11],[49,50,56],.15); alarm(U('GEHT IHM AUS.')); alarm(U('GEHT IHM AUS.')+.45); alarm(L[11]+.3)
    f(riser(1.4,100,380),L[11]-.1,.17); a=U('ZURÜCK')+.05; f(rausch(.8,300,6000,5),a,.48); zug(a+.12,.46,.7); f(breath(False,.7),a+.9,.22)
    M(L[12],L[13],[45,52,57],.18); folgeM(L[13],D,[[46,53,58],[50,57,62]],.17,1300)
def F05():
    gr=U('GREIFT ZU.'); leb=(U('„ER LEBT!'),U('ER LEBT!“')); auf=U('EIN HELM AUF.')
    szenen([(0,gang),(L[1],gang),(L[2],tief),(L[3],gang),(L[4],gang,.5),(L[5],still),(L[6],gang,.8),(L[7],innen,.6),(L[8],tief),(L[9],innen,.5),(L[10],innen,.4),(L[11],innen,0),(L[12],innen,.3),(L[13],tief),(U('ABER WENN ER'),gang)])
    M(0,L[2],[50,53,57],.14); f(boom(2.0,34,2.6),.9,.36); [f(breath(i%2==0,1.0),L[1]+.1+i*1.15,.13) for i in range(3)]; M(L[2],L[3],[43,50,58],.14)
    [f(flt(nz(.12),'band',[1200,3200])*np.exp(-T(.12)*20),x,.12) for x in(L[3]+.05,U('EINE LEICHE.')+1.05)]; f(flt(nz(1.9),'band',[1500,3000]),L[3]+.1,.018)
    herz(L[4],gr-.55,.72,.24); f(riser(1.5,60,150),L[4]+.3,.10)
    # Stille, dann greift die Hand zu
    rumms(gr+.02,1.0); f(slap(),gr+.02,.5); f(bubbles(1.0,60,300,1500),gr+.05,.36); zug(gr+.15,.4,.45); f(riser(.9,300,900),gr+.45,.12)
    for i,x in enumerate(leb): f(boom(1.3,46,4.5),x,.5); f(brass([50,57,62],.5),x,.08); f(bubbles(.8,30,300,1300),x+.1,.2)
    puls(leb[0],L[7],38,.36,.2); M(leb[0],L[7],[50,57,62,66],.24,2000,.2); folgeM(L[7],L[9],HELL[:3],.15,1300); anzeige(U('HARRISON OKENE.')); anzeige(L[8]+.3)
    M(L[9],U('UND VERSCHWAND'),[50,57,62,66],.2,1900); f(whoosh(.8,300,2200,False),U('UND VERSCHWAND'),.2); M(L[10],L[11],[53,57,62],.17,1300); [f(bubbles(.6,10,300,900),x,.1) for x in(L[10]+.8,L[10]+2.4,L[10]+4.0)]
    f(riser(.8,120,420),L[11]+.05,.14); f(rausch(1.0,300,5000,4),auf-.02,.42); f(bubbles(1.0,40,300,1200),auf,.22); M(auf,L[13],[50,57,62,66],.32,2300,.3); M(L[12]-.2,L[13],[74,78,81],.09,3600); [f(breath(i%2==0,.5),L[12]+.1+i*.5,.12) for i in range(2)]
    M(L[13],U('ABER WENN ER'),[50,57,62],.16); puls(U('ABER WENN ER'),D-1.3,38,.42,.2,.3); herz(U('JETZT NACH OBEN'),D-1.2,.5,.3); f(riser(1.5,90,420),U('STIRBT ER.')-1.55,.2); f(boom(2.4,32,2.2),U('STIRBT ER.'),.75); alarm(U('STIRBT ER.'))
def F06():
    zi=U('ZU SCHNELL ÖFFNET.'); helm=U('EINEN HELM AUF.')
    szenen([(0,innen,0),(U('TROTZDEM NICHT')-.3,tief),(L[2],still),(L[3],still),(U('WIE IN'),still),(L[4],still),(L[5],innen,1.4),(L[6],innen,.3),(L[7],innen,.6),(L[8],gang),(U('HINAUS'),tief),(L[9],tief),(L[10],tief),(L[11],still),(L[12],still)])
    M(0,1.35,[50,57,62,66],.32,2200,.15); f(bubbles(1.2,30,300,1200),.1,.15); no=U('NACH OBEN.'); f(whoosh(.5,300,1500),no-.35,.16); f(boom(1.6,38,3),no+.1,.55); alarm(no+.1); folgeM(L[1],L[2],MOLL[:3],.14); zug(L[1]+3.2,.2); f(breath(False,1),L[1]+4.4,.2)
    herz(L[2],U('WIE IN'),.68,.36); puls(L[3],U('WIE IN'),38,.42,.19,.3); M(L[2],L[3],[45,51,57],.15); M(L[3],U('WIE IN'),[44,50,56],.16); f(bubbles(3.2,110,400,1800),L[3]+.3,.24); f(riser(2.2,90,330),L[3]+.8,.15)
    # Flasche: Pause, Plopp, Zischen
    f(pop(260,1200,.12),zi+.12,.7); f(boom(.6,80,9),zi+.12,.3); f(norm(flt(nz(1.5),'high',3000)*np.exp(-T(1.5)*2)),zi+.15,.30); f(bubbles(1.4,120,500,2400),zi+.15,.32)
    f(bubbles(1.4,120,300,1600),L[4],.3); f(boom(2.0,34,2.5),L[4]+.45,.65); herz(L[4],L[5],.42,.3); alarm(U('IST FAST VERGIFTET.')); alarm(U('IST FAST VERGIFTET.')+.45); M(L[5],L[6],[49,50,56],.14); [f(breath(i%2==0,.42),U('ER KEUCHT.')+i*.33,.3) for i in range(3)]
    fr=U('FRISCHE LUFT'); f(norm(flt(nz(2.6),'band',[700,5000])*np.clip(T(2.6)*4,0,1)*np.clip((2.6-T(2.6))*3,0,1)),U('BLASEN IHM'),.15,.3); f(bubbles(2.2,60,300,1300),U('BLASEN IHM')+.1,.16,.3); M(fr,L[7],[50,57,62,66],.24,1900); zug(fr+.3,.32,1.0)
    f(whoosh(.4,300,1500),helm-.1,.14); f(metal(.6,240),helm+.55,.2); f(slap(),helm+.55,.24); [f(breath(i%2==0,1.0),L[7]+2.0+i*.95,.16) for i in range(2)]; M(L[7],L[8],MOLL[1],.13)
    puls(L[8],L[9],38,.46,.21); folgeM(L[8],L[9],[[50,57,62],[46,53,58]],.17); f(riser(.9,100,300),U('OHNMÄCHTIG.')-.9,.12); f(sq(57,1.4,.5,2.5),U('OHNMÄCHTIG.')+.1,.035); f(boom(2,34,2.6),U('OHNMÄCHTIG.')+.1,.5); M(L[9],L[10],[45,51,57],.15)
    f(motor(L[11]-L[10],52),L[10],.10); f(metal(1.4,120),L[10]+.05,.16); folgeM(L[10],L[11],HELL[:3],.2,1500); anzeige(L[10]+.2)
    f(motor(L[12]-L[11],60),L[11],.05); [f(snap(),x,.05) for x in np.arange(L[11]+.4,L[11]+2.0,.13)]; M(L[11],L[12],[43,50,59],.15,1200)
    [f(pop(300,800),L[12]+.05+i*.045,.05,-.5+i/11) for i in range(12)]; [f(snap(),U('NUR EINER')-.05+i*.03,.045) for i in range(11)]
    f(metal(1.8,95),U('NUR EINER')+.05,.2); f(creak(1.2,60),U('NUR EINER')+.15,.14); M(U('NUR EINER'),D,[50,57,62,66],.32,2300,.5); M(U('STEIGT WIEDER AUS.'),D,[69,74],.08,3400)
def F07():
    st=U('INS WASSER.'); b=U('SCHRECKT ER HOCH')
    szenen([(0,see,.5),(L[1],tief),(U('ELF KOLLEGEN NICHT.')-.12,still),(L[2],still),(U('ER FÜRCHTET'),still),(L[3],still),(L[4],kueche),(L[5],warm),(st+.4,gang),(L[7],gang),(L[8],gang),(L[9],see,.4),(L[10],gang),(L[11],warm),(L[12],tief),(L[13],gang,.6)])
    M(0,L[1],[50,57,62],.17); M(L[1],U('ELF KOLLEGEN NICHT.')-.3,[43,50,58],.15); M(U('ELF KOLLEGEN NICHT.')-.1,L[2],[50,53,57,65],.22,1300); folgeM(L[2],L[3],[[46,53,58],[45,52,57]],.18,1100)
    f(rausch(1.5,70,3200,1.8),.08,.5); f(boom(1.4,42,3.4),.12,.5); zug(.3,.4,.4)
    zug(b-.05,.45,.6); f(boom(1.6,42,3.6),b,.6); f(slap(),b,.2); herz(b+.4,L[4]-.1,.5,.32); sk=U('„DAS BETT SINKT!“'); f(rausch(1.4,100,1500,1.5),sk-.35,.32); f(bubbles(1.3,40,250,900),sk,.22); M(b,L[4],[49,50,56],.15)
    M(L[4],L[5],[53,57,60,65],.18,1700); f(motor(U('VON EINER BRÜCKE.')-L[5]+.2,58),L[5],.17); M(L[5],U('STÜRZT SEIN AUTO'),[50,57,60],.14); f(creak(.5,200),U('STÜRZT SEIN AUTO')+.35,.2); f(slap(),U('VON EINER BRÜCKE.')-.05,.4); f(metal(.9,260),U('VON EINER BRÜCKE.')-.05,.3); f(whoosh(1.1,250,1600,False),U('VON EINER BRÜCKE.')+.1,.2)
    rumms(st,1.2); f(rausch(1.5,200,7000,3),st,.65); f(bubbles(2.0,90,220,1200),st+.4,.3)
    puls(L[6],L[9]-.2,38,.46,.2,.25); folgeM(L[6],L[8],MOLL,.14); [f(boom(.45,80,9),U('SITZT NOCH')+x,.3,.2) for x in(0,.28,.6,.85)]; herz(L[7],L[8],.6,.24); f(rausch(.8,200,4000,5),U('TAUCHT HINUNTER.')-1.4,.2); M(L[8],L[9],[50,57,62,66],.32,2200,.3); f(bubbles(1.4,50,300,1300),L[8],.2)
    M(L[9],L[10],[43,50,59],.18,1300); f(riser(1.4,110,420),L[10]-1.45,.10); f(boom(1.8,40,3),L[10],.5); M(L[10],L[11],[50,57,62,66],.32,2300,.15); puls(L[10],L[12],38,.46,.18); M(L[11],L[12],[45,52,61,64],.24,2000); f(paper(.4),U('ÜBERREICHT IHM'),.2)
    M(L[12],L[13],[46,53,62],.18,1400); M(L[13],D,[50,57,62,66],.3,2100,.5); M(L[13]+.2,D,[74,78],.07,3500); [f(breath(i%2==0,1.0),L[13]+.4+i*1.0,.14) for i in range(2)]
globals()['F'+NR](); hall(MU,2.4,.28); hall(FX,1.6,.20)
mische(MU,FX,sys.argv[2],sys.argv[3],sys.argv[4],float(os.environ.get('MV',{'01':1.4,'02':1.25,'03':1.25,'04':1.0,'05':.8,'06':.85,'07':.75}[NR])))
