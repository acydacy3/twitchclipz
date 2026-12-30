# Hoerprobe: drei Musiken unter derselben Stimme, ueber dem fertigen PS2-Testclip der drei Brueder (18,6 s, Bild unveraendert).
# python3 serien/brueder_reihe/musiktest.py [A B C] STIMME=Ordner (mit 00_0_1.wav ...) -> output/reels/musik_A.mp4 ...
# Instrumente fuer B und C: Aufnahmen aus FluidR3_GM (Frank Wen, MIT-Lizenz): apt-get install fluidsynth fluid-soundfont-gm. Melodien, Bass, Schlagzeug: hier erzeugt.
# A braucht output/reels/sound_voll.wav (reels_ohne_stimme/REZEPT.md).
import os,sys,re,subprocess,tempfile,struct; os.environ['DAUER']='18.584'; H=os.path.dirname(os.path.abspath(__file__))+'/../../'; sys.path.insert(0,H+'studio/stile')
from tonlib import *
from scipy.signal import sosfiltfilt
K=H+'output/reels/'; TMP=tempfile.mkdtemp(); ST=next((a[7:] for a in sys.argv if a.startswith('STIMME=')),None) or sys.exit('STIMME=Ordner fehlt')
z=lambda k:.16+.6105*k; b=.6105; DROP,LOS=z(21),z(18); M_=N+SR*6; db=lambda x:10**(x/20)
bp=lambda x,lo,hi,o=2: sosfiltfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x,axis=0)
lp=lambda x,f,o=2: sosfiltfilt(butter(o,f,'low',fs=SR,output='sos'),x,axis=0)
hp=lambda x,f,o=2: sosfiltfilt(butter(o,f,'high',fs=SR,output='sos'),x,axis=0)
sat=lambda x,d:np.tanh(x*d)/np.tanh(d)
def spur(): return np.zeros((M_,2))
def leg(o,x,t,g=1,p=0):                                                    # mono oder stereo ab Sekunde t
    if x.ndim==1: x=np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)],1)*1.3
    i=int(round(t*SR)); j=max(0,-i); i=max(0,i); x=x[j:j+M_-i]; o[i:i+len(x)]+=x*g; return o
def kurve(*P): return np.interp(np.arange(M_)/SR,[a for a,_ in P],[c for _,c in P])[:,None]
def raum(x,sec,wet,lo=250,hi=6000,vor=.02):                                # Hall: Hoehen verklingen schneller, links und rechts verschieden
    n=int(sec*SR); t=np.arange(n)/SR; y=np.zeros_like(x)
    for c in(0,1):
        ir=sum(flt(rng.standard_normal(n),'band',[l,h])*np.exp(-t*6.9/(sec*k)) for l,h,k in((lo,900,1),(900,2800,.75),(2800,hi,.45))); ir=np.r_[np.zeros(int(vor*SR)),ir/np.sqrt((ir**2).sum())]
        y[:,c]=fftconvolve(x[:,c],ir)[:len(x)]
    return x+wet*y
def fluid(prog,noten):                                                     # [(Zeit, Ton, Staerke, Dauer)] -> Spur mit aufgenommenen Instrumenten
    ev=[]
    for t,m,v,d in noten: t=max(0,t+rng.normal(0,.004)); v=int(np.clip(v+rng.normal(0,3),1,127)); ev+=[(int(t*1000),1,m,v),(int((t+d)*1000),0,m,0)]
    def vl(n): return bytes([(n>>7)|128,n&127]) if n>127 else bytes([n])
    tr=b'\0\xff\x51\x03\x0f\x42\x40\0'+bytes([0xc0,prog]); u=0
    for t,an,m,v in sorted(ev): tr+=vl(t-u)+bytes([0x90 if an else 0x80,m,v]); u=t
    tr+=vl(5000)+b'\xff\x2f\0'; f=TMP+'/x.mid'; open(f,'wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,1000)+b'MTrk'+struct.pack('>I',len(tr))+tr)
    subprocess.run(['fluidsynth','-niq','-r','48000','-R','0','-C','0','-g','.5','-o','synth.dynamic-sample-loading=1','-F',f+'.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f],check=True,capture_output=True)
    x=wavfile.read(f+'.wav')[1].astype(float)/32768; o=spur(); n=min(len(x),M_); o[:n]=x[:n]; return o/(np.abs(o).max()+1e-9)
# ---------- Bausteine
def b808(m,d,gl=None,dr=5.):                                               # Bass: angezerrt, damit 150 bis 400 Hz auf dem Handy bleiben
    t=T(d); f=mid(m)*(1+1.6*np.exp(-t*42))
    if gl: f=f*2**((gl-m)/12*np.clip((t-d*.45)/(d*.35),0,1)**1.5)
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t*400)*np.exp(-t*.9)*np.clip((d-t)/.07,0,1); y=np.tanh(s*dr+.35*s*s*dr)-.12*s*s; y=y-lp(y,18); return norm(lp(y,1500)+1.1*bp(y,150,420))
def kick(): t=T(.4); return norm(sat(np.sin(2*np.pi*(47*t+3.6*(1-np.exp(-t*34))))*np.exp(-t*9),2.5)+.25*flt(nz(.4),'band',[1500,6000])*np.exp(-t*160))
def clap(): t=T(.35); return norm(flt(nz(.35),'band',[850,5200])*sum((t>=a)*np.exp(-np.maximum(0,t-a)*k) for a,k in((0,150),(.011,150),(.023,17)))+.4*np.sin(2*np.pi*190*t)*np.exp(-t*30))
def hut(d=.05,g=90): t=T(d+.02); return norm(flt(nz(d+.02)+.5*sum(np.sign(np.sin(2*np.pi*f*t)) for f in(3180,4270,5430,7210)),'high',7200)*np.exp(-t*g))
def tick(hoch=1): t=T(.09); return norm(sum(np.sin(2*np.pi*f*hoch*t+i)*np.exp(-t*(70+25*i)) for i,f in enumerate((1180,2470,3920)))+.7*flt(nz(.09),'band',[2200,7000])*np.exp(-t*200))
def glocke(m,d=3.2):                                                       # Glocke: leicht verstimmte Lagen, weicher Anschlag
    t=T(d); f=mid(m); o=np.zeros((len(t),2))
    for c,dt in((0,-.05),(1,.05),(0,.01),(1,-.01)): g=f*2**(dt/12); o[:,c]+=sum(a*np.sin(2*np.pi*g*r*t+c+r)*np.exp(-t*k) for r,a,k in((.5,.35,2.2),(1,1,2.6),(2,.45,3),(2.76,.22,4),(4.07,.10,8),(5.4,.06,14)))*np.minimum(1,t*180)
    return o/np.abs(o).max()
def anlauf(d,lo=300,hi=7000): t=T(d); return norm(whoosh(d,lo,hi)*.4+flt(nz(d),'band',[lo*2,hi])*(t/d)**3+.5*flt(nz(d),'low',500)*(t/d)**2)*np.clip((d-t)/.02,0,1)
def schlag(o,t,g): leg(o,sat(boom(2.6,40,2.1),2.2),t,g); leg(o,bp(sat(boom(1.4,52,4),6),140,600),t,g*.5); leg(o,kick(),t,g*.8)
def funk(x): return sat(bp(x.mean(1),480,2600,3)*3,1.6)[:,None]*np.ones((1,2))       # klingt wie aus dem Funkgeraet
def fenster(x,a,c,ein=.02,aus=.05): return x*kurve((a-ein,0),(a,1),(c-aus,1),(c,0))
def glanz(x,g): h=hp(x,2200); q=np.abs(h).max()+1e-9; return x+g*q*hp(sat(h/q*6,1.5),5000)       # Hoehen aus Obertoenen, gegen dumpfen Klang
def enger(x,w): mi=x.mean(1,keepdims=True); return mi+(x-mi)*w                                  # traegt auch auf einem einzelnen Handy-Lautsprecher
def luecken(y,vor): return fenster(y,-1,LOS-vor,.001,.06)+fenster(y,LOS,DROP-.17,.001,.05)+fenster(y,DROP,24,.002)+.02*y  # fast Stille vor Schuss und Einsatz, auch der Hall
# ---------- A: unser Reel-Sound, neu gelegt
def musik_A():
    sr,m=wavfile.read(K+'sound_voll.wav'); assert sr==SR; m=m.astype(float)/32768; X=int(.012*SR); o=spur()
    def st(a,c,ziel,g=1,f=None):
        i,j=max(int(z(a)*SR)-X,0) if a or ziel else 0,int(z(c)*SR)+X; s=m[i:j].copy(); s=f(s) if f else s; r=np.linspace(0,1,2*X); s[:2*X]*=np.sin(r*np.pi/2)[:,None] if i else 1; s[-2*X:]*=np.cos(r*np.pi/2)[:,None]; leg(o,s,z(ziel)-(z(a)-i/SR),g)
    st(0,5,0,1.25); st(29,34,0,.30,lambda s:lp(s,220))                                              # Daemmerung: Anfang des Sounds, der Bass grollt schon darunter
    st(13,18,5,.5,funk); st(5,8,5,.7,lambda s:lp(s,900)); [leg(o,heart(),z(5+i),.16) for i in range(5)]  # Versteck: der Refrain nur aus dem Funkgeraet
    st(8,13,10,.75,lambda s:lp(s,1500)); st(21,24,10,.55,lambda s:lp(s,190)); st(0,2,13,.8)         # Fluss: dumpf, waechst bis zum Lichtkegel (Schlag 13)
    st(0,2.6,15,.45,lambda s:hp(s,350)); [leg(o,heart(),z(15+i),.10) for i in range(3)]              # Bogen: ausgeduennt, dann Stille
    st(10,13,18,.95); leg(o,anlauf(1.5),DROP-.22-1.5,.10); st(13,18,21,1.1); schlag(o,DROP,.10)      # Pfeil fliegt: der Anlauf des Sounds; Seil: sein Einsatz
    st(0,2,26,1.2); st(39,41,26,.35,lambda s:lp(s,260)); st(8,10.4,28,1.1)                          # Helme: ruhig, der Anlauf beginnt neu und reisst ab
    return luecken(o+.5*bp(sat(lp(o,130)*3,2.5),150,420),.28)                                        # Obertoene des Basses fuers Handy
# ---------- B: Dunkler Beat, fis-phrygisch. Motiv: cis cis d a g fis (Achtel 0 1 3 5 6 8), am Ende fehlt das fis
MB=[(0,73),(1,73),(3,74),(5,69),(6,67),(8,66)]
def musik_B():
    G,B,S,L,R=[spur() for _ in range(5)]; e=b/2
    def mot(k,g=1,o8=0,n=6,o=G):
        for i,(a,m) in enumerate(MB[:n]): leg(o,glocke(m+o8,3.6),z(k)+a*e+rng.normal(0,.003),g*(1,.72,1.15,.9,.9,1)[i])
    mot(0); mot(5,1,0,6,R); mot(10,.8,-12); [leg(G,glocke(m,3.),z(15)+a*e,g) for a,m,g in((0,73,.6),(1,73,.45),(3,74,.7))]; mot(21,1.15); mot(21,.5,12); mot(26,.9,0,5)
    ech=fluid(14,[(z(k)+a*e,m-12,v,2.6) for k,v,n in((0,86,6),(10,80,6),(21,115,6),(26,90,5)) for a,m in MB[:n]]); dose=fluid(10,[(z(k)+a*e,m+12,96,1.5) for k,n in((0,6),(21,6),(26,5)) for a,m in MB[:n]])
    G=raum(G+ech*.55+dose*.22+funk(fenster(raum(R,1.2,.5),z(5),z(10)+.1))*.55,3.4,.55)
    for k,m,d,gl,g in((0,30,4.6,None,.62),(5,30,2.3,None,.34),(7.5,26,2.3,None,.34),(10,26,3,None,.55),(13,31,2,30,.75),(18.5,30,2.1,42,.42),
                      (21,30,1.5,None,1),(22.5,30,.75,None,.9),(23.25,33,.7,None,.85),(24,31,1,None,1),(25,30,1,None,.95),(26,30,1.9,None,.6),(28,31,2.6,None,.8)): leg(B,b808(m,d*b,gl),z(k),g)
    for k in(0,2.5,10,11.5,13,21,21.75,22.5,24,24.75,25.5,26,28): leg(S,kick(),z(k),.9 if k>=21 else .6)
    for k,g in((2,.35),(4,.35),(12,.3),(23,.8),(25,.8),(27,.4),(29,.5)): leg(S,clap(),z(k),g)
    for k in np.arange(0,5,.5): leg(S,hut(),z(k),.30,.3)
    for k in range(5,10): leg(S,tick(),z(k),.32,.35); leg(S,tick(.84),z(k+.5),.22,-.35)
    for k in np.arange(21,26,.25): leg(S,hut(),z(k),(.75,.35,.55,.4)[int(k*4)%4],.35)
    for k in np.r_[22.75+np.arange(4)/16,24.5+np.arange(6)/12,25.75+np.arange(4)/16]: leg(S,hut(.03,130),z(k),.45,-.3)
    for i,k in enumerate(np.r_[18.5:19.5:.5,19.5:20.25:.25,20.25:20.7:.125]): leg(S,clap(),z(k),.06+.03*i)
    for k in(15,16,17): leg(S,heart(),z(k),.4)
    ch=fluid(52,[(z(k),m,v,d*b) for k,v,d,ms in((10,70,3.1,(38,45,50)),(21,112,2.9,(42,49,54,57)),(24,112,1,(43,50,55,59)),(25,112,1,(42,49,54,57)),(26,72,2,(42,49,54)),(28,80,3,(43,50,55))) for m in ms])
    ch=raum(sat(lp(ch,2600)*1.4,1.3),2.6,.6)*kurve((z(10),.25),(z(13),.75),(z(13)+.15,.2),(z(15),0),(DROP-.01,0),(DROP,.75),(z(26),.6),(z(28),.45),(z(30),.8))
    hoch=fluid(44,[(z(15),85,70,3.2*b),(z(18.3),78,90,2.3*b),(z(18.3),79,90,2.3*b)])*kurve((z(15),.05),(z(17),.3),(LOS-.3,.45),(LOS-.2,0),(z(18.3),.05),(z(20.6),.5),(z(20.7),0))
    leg(L,anlauf(1.45),DROP-.2-1.45,.32); schlag(L,.02,.55); schlag(L,z(13),.35); schlag(L,LOS,.22); schlag(L,DROP,.7); leg(L,flt(nz(2.2),'high',3500)*np.exp(-T(2.2)*2.2),DROP,.13); leg(L,glocke(66,2.)[::-1],z(10)-2.,.35)
    y=G*.62+sat(B,1.3)*.60+raum(S,1.1,.16)*.55+ch*.55+raum(hoch,2,.4)*.5+raum(L,2.2,.15)*.8
    i=np.arange(M_); w=.0009*SR*np.sin(2*np.pi*.55*i/SR)*np.clip(np.abs(i/SR-DROP)*3,0,1); return luecken(enger(glanz(np.stack([np.interp(i-w,i,y[:,c]) for c in(0,1)],1),.35),.6),.28)   # Bandleiern wie bei verlangsamten Sounds
# ---------- C: Kinopuls, g-Moll. Motiv: g d es cis d (Schlag 0 1,5 2 3 4), am Ende fehlt das letzte d
MC=[(0,55,1.5),(1.5,62,.5),(2,63,1),(3,61,1),(4,62,1.1)]
def musik_C():
    s=b/4; mo=lambda k,o8,v,n=5:[(z(k)+a*b,m+o8,v,d*b*.97) for a,m,d in MC[:n]]
    def ost(k0,k1,gr,v0,v1,o8=0):                                          # Ostinato: Grundton, Quinte, Oktave in Sechzehnteln, Betonung 3-3-2
        r=[]; n=int((k1-k0)*4)
        for i in range(n): r.append((z(k0)+i*s,gr[int(i/n*len(gr))]+o8+(0,7,12,0,7,12,0,12)[i%8],(v0+(v1-v0)*i/n)*(1.12 if i%8 in(0,3,6) else .8),s*.72))
        return r
    ce=ost(0,5,[43,43,43,42,43],70,92)+ost(18.5,20.5,[43,44,45,46],70,112)+ost(21,26,[43,43,39,45,43],118,118)+ost(28,30.2,[43,42],66,104)
    str_=fluid(48,ce)*.8+fluid(45,ce+ost(5,10,[43,39],62,70,12))*.55+fluid(48,ost(21,26,[43,43,39,45,43],112,112,24))*.42
    tr=fluid(44,[(z(10),m,88,5*b) for m in(43,50,55)]+[(z(13),61,80,2*b)]+[(z(15),86,70,3*b)])*kurve((z(10),.15),(z(13)-.05,1.),(z(13)+.12,.25),(z(15),.12),(z(17),.4),(LOS-.35,.55),(LOS-.24,0),(24,0))
    horn=fluid(60,mo(0,0,84)+mo(21,0,122)+mo(21,12,118)); pos=fluid(57,mo(21,-12,118)+[(DROP,m,120,1.4*b) for m in(31,43)]); vc=fluid(42,mo(10,-12,92)+mo(26,0,92,4)); vl=fluid(48,mo(21,12,112)+mo(21,24,96)); geige=fluid(40,mo(5,12,70))
    ch=fluid(52,[(z(a),m,v,d*b) for a,v,d,ms in((10,84,3,(31,43,50)),(21,120,2,(43,50,55,62)),(23,120,1,(39,51,55,63)),(24,120,1,(45,49,57,61)),(25,120,1,(43,50,55,62)),(26,82,4,(31,43,50))) for m in ms])
    k_=[(0,110),(1.5,70),(3,84),(4.5,76),(10,86),(11.5,70),(13,120),(18.5,70),(19,78),(19.5,88),(19.75,84),(20,98),(20.25,98),(20.5,108)]+[(g0+a,v) for g0 in range(21,26) for a,v in((0,124),(.5,92),(.75,104))]+[(26,96),(28,80),(29,96),(29.5,106),(30,116)]
    ta=fluid(116,[(z(k),m,v,1.2) for k,v in k_ for m in((38,45) if v>100 else (45,))]); pk=fluid(47,[(.02,31,112,1.5),(z(13),38,104,1.5),(DROP,31,127,2),(DROP,43,127,2),(z(23),39,118,1),(z(24),45,118,1),(z(25),43,118,1),(z(26),31,92,2)]+[(z(20)+i*.05,37,50+i*5,.1) for i in range(10)])
    t,L=spur(),spur()
    for k in np.arange(0,30.4,.5):
        g=next(g for bis,g in((5,.3),(10,.55),(15,.22),(17.4,.75),(18.5,0),(20.6,.4),(21,0),(26,.3),(99,.62)) if k<bis)
        if g: leg(t,tick(1 if k%1==0 else .82),z(k),g,.3 if k%1==0 else -.3)
    schlag(L,.02,.45); schlag(L,z(13),.4); schlag(L,LOS,.2); schlag(L,DROP,1.15); schlag(L,z(26),.3); leg(L,anlauf(1.5),DROP-.2-1.5,.22); leg(L,flt(nz(2.8),'high',3000)*np.exp(-T(2.8)*1.7),DROP,.15)
    for k in(5,6,7,8,9,15,16,17): leg(L,heart(),z(k),.38 if k<15 else .22)
    y=raum(str_*.85+tr*.6+vc*.8+horn*kurve((0,.62),(DROP-.01,.62),(DROP,1.05))+vl*.75+geige*.55,2.0,.34)+raum(pos*.5+ch*kurve((0,.5),(DROP-.01,.5),(DROP,.42),(z(26),.42),(z(26.2),.32)),2.6,.4)+raum(ta*.62+pk*.6,1.8,.22,120)+raum(t,.7,.15)*.26+raum(L,2.2,.12,120)*.62
    return luecken(enger(glanz(y+.45*bp(sat(lp(y,140)*2.5,2.5),150,420),.45),.7),.24)
# ---------- Effekte (fuer alle drei gleich), nur Sichtbares
def effekte():
    o=spur()
    for f0,p,P in((74,-.35,[(0,.55),(1.2,.7),(2.8,1),(3.2,.8),(3.35,.10),(4.6,.12),(5.2,.5),(6.1,.3),(6.27,0)]),(81,.35,[(0,.45),(1.6,.6),(3,1),(3.2,.7),(3.35,0)])):     # Motoren
        t=np.arange(M_)/SR; x=sum(np.sin(2*np.pi*f0*h*t+1.3*np.sin(2*np.pi*.6*t+h))/(h**.8) for h in(1,1.5,2,3,4,6)); x=norm(x*(1+.5*np.sin(2*np.pi*18.5*t))+.5*flt(rng.standard_normal(M_),'band',[200,1500])); leg(o,x*kurve(*P)[:,0],0,.085,p)
    q=T(.6); leg(o,norm(np.sin(2*np.pi*np.cumsum(165-50*q)/SR)*np.exp(-q*10)+.5*np.sin(2*np.pi*331*q)*np.exp(-q*18)+.6*flt(nz(.6),'band',[900,4500])*np.exp(-q*110)),LOS,.34)   # Sehne
    leg(o,whoosh(.55,900,6500),LOS+.02,.20,.3)                                                      # Pfeil
    q=T(3.05); r=norm(flt(nz(3.05),'band',[1100,3000])*(1+.6*np.sin(2*np.pi*np.cumsum(20+6*q)/SR))+.5*flt(nz(3.05),'band',[260,520])); leg(o,r*np.interp(q,[0,.15,1,2.5,3.05],[.6,1,.7,.6,0]),DROP+.03,.085)      # Rolle auf dem Stahlseil
    q=T(.3); h=norm(np.sin(2*np.pi*150*q)*np.exp(-q*28)+.5*np.sin(2*np.pi*620*q)*np.exp(-q*45)+.5*flt(nz(.3),'band',[600,3500])*np.exp(-q*60)); leg(o,h,z(27),.26,-.3); leg(o,h,z(27)+.03,.22,.3)               # Helme sitzen
    return raum(o,1.2,.12)
# ---------- Stimme: an den Pausen schneiden, jeder Satz auf seine Einstellung. (Teil, Satz, Beginn, Tempo); "schiesst" erst NACH dem Schuss, verraet ihn so nicht
AUFNAHME=(1,1,1); ZAHL=(3,3,4)
PLAN=[(0,0,.10,1),(0,1,1.74,1),(0,2,3.55,1),(1,0,6.17,1.04),(1,1,None,1.04),(1,2,11.24,1.06),(2,0,13.59,1.04),(2,1,None,1.03),(2,2,16.30,1),(2,3,17.24,1.02)]
KB=lambda x:hp(x,60)+.58*hp(x,1500)                                        # naeherungsweise K-Bewertung (wie LUFS)
pg=lambda x:20*np.log10(np.sqrt((KB(x)**2).mean())+1e-9)
def stimme():
    T_=[]
    for n in(0,1,2):
        p=f'{ST}/00_{n}_{AUFNAHME[n]}.wav'; subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-ac','1','-ar','48000',TMP+'/v.wav'],check=True); x=wavfile.read(TMP+'/v.wav')[1].astype(float)/32768
        h=480; e=np.array([np.sqrt((x[i:i+960]**2).mean()) for i in range(0,len(x)-h,h)]); R=[]
        for j in np.flatnonzero(20*np.log10(e/np.percentile(e,95)+1e-6)>-32):
            if R and j-R[-1][1]<20: R[-1][1]=j
            else: R.append([j,j])
        R=[r for r in R if r[1]-r[0]>25]; assert len(R)==ZAHL[n],(p,'Saetze gefunden:',[(a*.01,c*.01) for a,c in R]); T_.append((x,R))
    vo=np.zeros(M_); S=[]; ende=0
    for n,i,t,tempo in PLAN:
        x,R=T_[n]; a=max(0,R[i][0]*480-int(.05*SR)); vorlauf=(R[i][0]*480-a)/SR/tempo; c=min(len(x),R[i][1]*480+int(.12*SR)); s=x[a:c].copy(); k=int(.03*SR); s[:k]*=np.linspace(0,1,k); s[-2*k:]*=np.linspace(1,0,2*k)
        wavfile.write(TMP+'/s.wav',SR,(norm(s,.9)*32767).astype(np.int16)); subprocess.run(['ffmpeg','-v','error','-y','-i',TMP+'/s.wav','-af',f'highpass=f=75,atempo={tempo},acompressor=threshold=-20dB:ratio=2.2:attack=8:release=120:makeup=2,equalizer=f=3200:t=q:w=1:g=1.5','-ar','48000',TMP+'/s2.wav'],check=True)
        s=wavfile.read(TMP+'/s2.wav')[1].astype(float)/32768; s*=db(-20-pg(s)); t=ende+.12 if t is None else t; i0=int((t-vorlauf)*SR); vo[i0:i0+len(s)]+=s; ende=t+(R[i][1]-R[i][0])*.01/tempo; S.append((round(float(t),2),round(float(ende),2)))
    return vo,S
# ---------- Mischung: Szenenpegel gleich fuer alle drei, unter Saetzen ABSTAND unter der Stimme, Mitten zusaetzlich frei
SZ=[(0,3.213,-7),(3.213,6.265,-8),(6.265,9.318,-6),(9.318,LOS-.3,-9),(LOS,DROP-.17,-6),(DROP,16.033,0),(16.033,18.584,-4)]; ABSTAND,SEIL=13,12   # Tiefen (unter 140 Hz) weichen nur halb, sie verdecken die Stimme nicht
def mess(p): s=subprocess.run(['ffmpeg','-hide_banner','-i',p,'-map','0:a','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1]; return [float(re.search(k+r':\s+(-?[\d.]+)',s)[1]) for k in('I','LRA','Peak')]
def mischung(name,mu,fx,vo,S):
    t=np.arange(M_)/SR; P=[]
    for a,c,ziel in SZ: g=-17.5+ziel-pg(mu[int(a*SR):int(c*SR)]); P+=[(a if a in(DROP,LOS) else a+.06,g),(c-.01,g)]
    mu=mu*db(kurve(*P)); lei=mu-.45*bp(mu,1000,4000); tief=lp(mu,140); D_=np.zeros(M_); frei=min(a for a,_ in S if a>DROP)
    for a,c in S:                                                          # je Satz eigene Absenkung, kurz vorher hinein, danach wieder hinaus
        i,j=int(a*SR),int(c*SR); soll=pg(vo[i:j])-(SEIL if DROP<a<16 else ABSTAND); u,o=-40.,0.
        for _ in range(12): q=(u+o)/2; u,o=(u,q) if pg((lei-tief)[i:j]*db(q)+tief[i:j]*db(q/2))>soll else (q,o)
        D_=np.minimum(D_,u*np.interp(t,[a-.14,a-.01,c-.02,c+.28],[0,1,1,0]))
    D_[(t>=DROP)&(t<frei-.14)]=0; an=np.clip(-D_/6,0,1)[:,None]; m2=(mu*(1-an)+lei*an-tief)*db(D_)[:,None]+tief*db(D_/2)[:,None]; f2=fx*db(np.clip(D_,-6,0))[:,None]
    ab=[round(float(pg(vo[int(a*SR):int(c*SR)])-pg(m2[int(a*SR):int(c*SR)])),1) for a,c in S]
    y=(m2+f2+vo[:,None])[:N]*np.clip((D-np.arange(N)/SR)/.06,0,1)[:,None]; tmp=TMP+'/mix.wav'; ziel=K+f'musik_{name}.mp4'; wavfile.write(tmp,SR,(y/np.abs(y).max()).astype(np.float32)); g=-14-mess(tmp)[0]
    for _ in range(4):                                                     # am fertigen MP4 nachmessen und nachstellen
        subprocess.run(['ffmpeg','-v','error','-y','-i',K+'brueder_ps2.bild.mp4','-i',tmp,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.79:attack=4:release=60:level=false,aresample=48000','-c:a','aac','-b:a','256k','-movflags','+faststart','-t','18.583',ziel],check=True); I,LRA,TP=mess(ziel)
        if abs(I+14)<.15: break
        g+=-14-I
    if os.environ.get('SPUREN'): [wavfile.write(f"{os.environ['SPUREN']}/{name}_{n}.wav",SR,x[:N].astype(np.float32)) for n,x in(('musik',mu),('unter',m2),('mix',y),('stimme',vo),('fx',f2))]
    print(f'{name}: {I} LUFS, Spitze {TP} dBTP, LRA {LRA}, Begrenzer nimmt hoechstens {g+2.05:.1f} dB; Stimme ueber Musik je Satz (dB): {ab}',flush=True)
if __name__=='__main__':
    vo,S=stimme(); print('Saetze:',S,flush=True); fx=effekte()
    for n in [a for a in sys.argv[1:] if a in('A','B','C')] or 'ABC': mischung(n,globals()['musik_'+n](),fx,vo,S)
