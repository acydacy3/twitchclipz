"""Tonspuren fuer die drei Fassungen, vollstaendig erzeugt. python3 klang.py a|b|c bild.mp4 ziel.mp4"""
import sys,subprocess,json,re,os,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
W=os.path.dirname(os.path.abspath(__file__)); SR=48000; D=16.8; N=int(D*SR); G=11.08; rng=np.random.default_rng(5)
T=lambda d:np.arange(int(d*SR))/SR
def flt(x,k,f,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
nz=lambda d:rng.standard_normal(int(d*SR)); norm=lambda x,p=1:x*p/(np.abs(x).max()+1e-9); mid=lambda m:440*2**((m-69)/12)
class Bus:
    def __init__(s): s.l=np.zeros(N+SR*6); s.r=np.zeros(N+SR*6)
    def add(s,x,t,g=1,p=0):
        i=int(t*SR); s.l[i:i+len(x)]+=x*g*np.cos((p+1)*np.pi/4)*1.2; s.r[i:i+len(x)]+=x*g*np.sin((p+1)*np.pi/4)*1.2
def hall(b,sec=1.8,wet=.25,lo=300,hi=5000):
    for ch in('l','r'):
        ir=flt(nz(sec)*np.exp(-T(sec)*5/sec),'band',[lo,hi]); ir/=np.sqrt((ir**2).sum()); x=getattr(b,ch); setattr(b,ch,x+wet*fftconvolve(x,ir)[:len(x)])
def boom(d=2.2,f=34,k=3): t=T(d); return norm(np.sin(2*np.pi*(f*t+14*(1-np.exp(-t*16))))*np.exp(-t*k)+.5*flt(nz(d),'low',300)*np.exp(-t*14))
def metal(d=2.6,f=190):
    t=T(d); return norm(sum(np.sin(2*np.pi*f*r*t+i)*np.exp(-t*(1.6+r*.6))/(1+i*.4) for i,r in enumerate((1,1.52,2.31,2.94,4.17,5.41,7.03)))+.6*flt(nz(d),'band',[900,5000])*np.exp(-t*40))
def creak(d=1.6,f=70):
    t=T(d); fr=f*(1+.5*np.sin(2*np.pi*.6*t)+.25*np.cumsum(nz(d))/2200); ph=np.cumsum(fr)/SR; pul=(np.diff(np.floor(ph),prepend=0)>0)*1.0
    return norm(flt(fftconvolve(pul,np.exp(-T(.05)*90)*np.sin(2*np.pi*430*T(.05)))[:len(t)],'band',[200,2600])*np.sin(np.pi*t/d)**.7)
def bubbles(d,n,lo=350,hi=1300):
    y=np.zeros(int((d+.3)*SR))
    for _ in range(n):
        s=rng.random()**1.6*d; L=.03+rng.random()*.07; t=T(L); f=rng.uniform(lo,hi); x=np.sin(2*np.pi*(f*t+f*3.5*t*t))*np.sin(np.pi*t/L)**.6*rng.uniform(.3,1); i=int(s*SR); y[i:i+len(x)]+=x
    return norm(y)
def breath(inh=True,d=1.3):
    t=T(d); return norm(flt(nz(d),'band',[500,2600] if inh else [180,1100])*np.sin(np.pi*(t/d)**(.6 if inh else .45))**1.4*(1+.35*np.sin(2*np.pi*(26 if inh else 17)*t)))
def heart(): t=T(.5); a=np.sin(2*np.pi*(48*t+3*(1-np.exp(-t*30))))*np.exp(-t*15); y=np.zeros(int(.8*SR)); y[:len(a)]+=a; i=int(.24*SR); y[i:i+len(a)]+=a*.65; return norm(y)
def whoosh(d=.5,lo=300,hi=5000,up=True):
    t=T(d); x=nz(d); y=np.zeros_like(x)
    for k in range(6): u=k/5; c=lo*(hi/lo)**(u if up else 1-u); y+=flt(x,'band',[c*.7,min(c*1.4,22000)])*np.exp(-((t/d-u*.8-.1)/.13)**2)
    return norm(y*np.sin(np.pi*t/d)**.6)
def riser(d,f0,f1): t=T(d); f=f0*(f1/f0)**(t/d); ph=np.cumsum(f)/SR; return norm((np.sin(2*np.pi*ph)+.6*np.sin(2*np.pi*ph*1.5)+.5*np.sin(2*np.pi*ph*1.06)+.35*flt(nz(d),'high',2500))*(t/d)**2.4)
def pluck(m,d=.5,br=.5):
    f=mid(m); n=int(SR/f); b=flt(np.r_[rng.uniform(-1,1,n),0],'low',min(1500+6000*br,20000))[:n]; y=np.zeros(int(d*SR)); y[:n]=b
    for i in range(n,len(y),n): e=min(i+n,len(y)); s=y[i-n:i]; y[i:e]=(.985*.5*(s+np.roll(s,1)))[:e-i]
    return norm(y*np.exp(-T(d)*2.5))
def bass(m,d=.42): t=T(d); f=mid(m); return norm((np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*7)+.25*np.sin(6*np.pi*f*t)*np.exp(-t*14))*np.exp(-t*4.2)*np.minimum(1,t*300)+.12*flt(nz(d),'band',[700,2500])*np.exp(-t*90))
def brass(ms,d=.35,v=1):
    t=T(d); y=0
    for m in ms:
        for dt in(-.06,.05): f=mid(m+dt); vib=1+.004*np.sin(2*np.pi*5.5*t); ph=np.cumsum(f*vib)/SR; y=y+sum(np.sin(2*np.pi*h*ph)/h**1.05*np.clip(t*60/h**.5,0,1) for h in range(1,12))
    e=np.minimum(1,t*70)*np.exp(-t*2.2)*np.clip((d-t)*30,0,1); return norm(flt(y*e,'low',4200))*v
def brush(d=.16,hi=7000): return norm(flt(nz(d),'band',[2500,hi+4000])*np.exp(-T(d)*24))
def snap(): t=T(.12); return norm(flt(nz(.12),'band',[1500,4200])*np.exp(-t*70)+.5*np.sin(2*np.pi*1900*t)*np.exp(-t*90))
def marim(m,d=.7): t=T(d); f=mid(m); return norm(np.sin(2*np.pi*f*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22))
def pop(f0=300,f1=1100,d=.09): t=T(d); return norm(np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**(t/d))/SR)*np.sin(np.pi*t/d)**.5)
def paper(d=.22): t=T(d); return norm(flt(nz(d),'band',[1200,9000])*(np.exp(-t*30)+.35*np.abs(np.sin(2*np.pi*37*t))*np.exp(-t*9)))
def slap(): t=T(.18); return norm(flt(nz(.18),'band',[250,5000])*np.exp(-t*60)+.8*np.sin(2*np.pi*95*t)*np.exp(-t*28))
def pad(ms,d,a=.8,cut=1400):
    t=T(d); y=0
    for m in ms:
        for dt in(-.08,.0,.09): f=mid(m+dt); y=y+sum(np.sin(2*np.pi*h*f*t+m*h+dt*40)/h**1.6 for h in range(1,7))
    return norm(flt(y,'low',cut)*np.minimum(1,t/a)*np.clip((d-t)/.7,0,1))
MU,FX=Bus(),Bus(); v=sys.argv[1]
if v in 'ae':   # Kino: Tiefe, Atem, Metall, Stille, Schlag
    t=T(10.75); dr=norm(np.sin(2*np.pi*36.7*t)+.7*np.sin(2*np.pi*36.95*t)+.35*np.sin(2*np.pi*73.6*t)+.22*np.sin(2*np.pi*103.8*t)*(t/10.7)+.5*norm(flt(nz(10.75),'low',160)))*np.clip((10.72-t)*14,0,1)*np.minimum(1,.35+t*.5); MU.add(dr,0,.42)
    MU.add(pad([50,53,57],6.6,1.6,900),4.2,.13); MU.add(pad([50,56,62],2.6,2.0,1300),8.1,.13); FX.add(riser(2.0,190,620),8.72,.20)
    FX.add(boom(2.0,40,3),0.0,.6); FX.add(metal(2.4,150),0.0,.12,.4); FX.add(boom(2.4,30,2.2),4.25,.55); FX.add(whoosh(.7,200,2500),3.95,.22); FX.add(whoosh(.35,300,3500),1.5,.14)
    for i,(a,b,g) in enumerate(((.55,1,.10),(1.95,0,.13),(3.2,1,.10),(8.5,1,.13),(9.75,1,.16))): FX.add(breath(b),a,g,.1)
    FX.add(bubbles(1.1,26),1.95,.09,-.3); FX.add(bubbles(1.6,30,260,900),5.0,.07,.4); FX.add(bubbles(.6,8),.15,.06)
    FX.add(creak(1.8,60),2.4,.09,-.5); FX.add(creak(2.2,48),6.1,.10,.5); FX.add(creak(1.2,85),9.0,.09,.6)
    for t0,g in((8.5,.30),(9.3,.36),(9.95,.42),(10.45,.5)): FX.add(heart(),t0,g)
    FX.add(boom(2.8,33,2.0),G,1.15); FX.add(metal(3.0,118),G,.36); FX.add(brass([38,44,50,51],1.1),G,.32); FX.add(slap(),G,.6); FX.add(bubbles(1.5,90,250,1500),G+.02,.30); FX.add(riser(.28,300,1900)[::-1],G+1.17,.10)
    FX.add(boom(1.2,45,5),12.27,.45); FX.add(breath(True,.55),12.32,.32); FX.add(bubbles(1.0,50),12.35,.16)
    FX.add(whoosh(.5,300,6000),13.15,.22); FX.add(norm(flt(nz(1.1),'band',[400,7000])*np.exp(-T(1.1)*4.5)),13.62,.30); FX.add(bubbles(1.8,34,500,1800),13.8,.10); FX.add(breath(True,.8),13.75,.26)
    MU.add(pad([38,45,50,54,57,62],3.4,.9,2300),13.4,.34); MU.add(pad([66,69,74],2.6,.8,3500),14.2,.10); hall(MU,2.6,.3); hall(FX,2.2,.28)
if v in 'bf':   # Zeichentrick: Bild darf verspielt sein, Musik bleibt ernst und leise (Rueckmeldung des Nutzers)
    t=T(10.75); MU.add(norm(np.sin(2*np.pi*36.7*t)+.6*np.sin(2*np.pi*36.95*t)+.4*np.sin(2*np.pi*73.4*t)+.3*np.sin(2*np.pi*77.8*t)*(t/10.7)**2)*np.clip((10.6-t)*8,0,1)*np.minimum(1,.4+t*.4),0,.40)
    for k,(t0,ms,d) in enumerate(((0,[50,57],4.4),(4.2,[46,53,58],4.4),(8.4,[45,52,56],2.35))): MU.add(pad(ms,d,.7,750+150*k),t0,.17)
    for k in range(29):
        t0=.05+k*.36
        if t0>10.4: break
        MU.add(pluck(38 if k%4 else 26,.45,.12),t0,.13+.004*k,-.1)
        if k%2==0: MU.add(flt(brush(.05,9000),'high',5000),t0,.03+.001*k,.4)
    MU.add(riser(1.9,147,311),8.75,.11)
    FX.add(boom(1.4,46,4),0,.5); FX.add(bubbles(.7,9),.3,.08); FX.add(whoosh(.35,400,4000),1.48,.18,-.3); FX.add(pop(),2.37,.20,.2); FX.add(pop(420,1300,.07),2.47,.13,.3)
    FX.add(whoosh(.95,250,3000,False),4.2,.28); FX.add(boom(1.6,34,3),4.35,.35)
    for k in range(16): FX.add(snap(),4.42+1.05*(1-(1-k/16)**.6),.08+.003*k,-.2+.03*k)
    FX.add(boom(.8,60,7),5.5,.22); FX.add(pop(500,1000),5.97,.18,.3); FX.add(creak(1.6,55),6.3,.07,.4); FX.add(whoosh(.8,250,3000),7.4,.20)
    FX.add(bubbles(2.6,20),8.4,.07); FX.add(breath(True,.9),9.75,.12)
    for t0,g in((8.6,.24),(9.35,.30),(9.98,.36),(10.45,.44)): FX.add(heart(),t0,g)
    FX.add(slap(),G,.8); FX.add(boom(2.2,38,2.6),G,1.05); FX.add(metal(2.2,130),G,.20); FX.add(brass([38,50,56,59],.8),G,.22); FX.add(bubbles(1.7,80),G+.05,.26); FX.add(breath(True,.5),G+.4,.18)
    FX.add(whoosh(.6,400,5000),13.4,.22); MU.add(pad([38,50,57,62,66],3.3,.7,1900),13.5,.30)
    for k,m in enumerate((62,66,69,74)): MU.add(marim(m,1.2),14.98+k*.2,.09,(-1)**k*.3)
    FX.add(bubbles(1.0,14),15.1,.06); hall(MU,2.0,.28); hall(FX,1.2,.16)
if v=='c':   # Plakat: Kontrabass, Besen, Schnipser, Blechstoesse auf jedem Schnitt
    b=60/132; walk=[38,41,43,44,45,44,43,41]; stop=[(10.5,11.7)]
    for i in range(60):
        t0=i*b
        if t0>16.0: break
        if any(x<=t0<y for x,y in stop): continue
        MU.add(bass(walk[i%8]+(0 if t0<13.5 else 0)),t0,.50,-.1)
        if i%2: MU.add(snap(),t0,.20,.35)
        MU.add(brush(),t0,.085,.2); MU.add(brush(.08),t0+b*.66,.055,.3)
    for t0,ms,d,g in((0,[50,57,60,65,69],.3,.50),(1.55,[48,56,60,63],.26,.40),(2.64,[62,63],.16,.26),(4.22,[50,57,62,65],.3,.42),(5.9,[53,59,62],.2,.28),(6.12,[52,58,61],.2,.28),(5.45,[38,45,50],.6,.40),(8.4,[50,56,62],.26,.36),(G,[38,50,56,59,62,68,74],1.0,.70),(12.0,[50,57,60],.14,.34),(12.46,[51,58,61],.14,.36),(12.86,[52,59,62],.2,.42),(13.5,[50,57,62,66],.24,.34),(14.98,[50,57,62,66,69,74],1.3,.55)): MU.add(brass(ms,d),max(0,t0-.008),g,.1)
    for t0 in(0,.12,.56,1.62,2.68,4.86,5.0,5.95,6.62,7.3,8.5,9.0,11.72,12.36,14.34,14.98): FX.add(paper(),t0,.26,rng.uniform(-.5,.5)); FX.add(slap(),t0+.05,.18)
    FX.add(boom(1.2,48,4.5),0,.55)
    for k in range(12): FX.add(slap(),4.3+.65*(1-(1-k/12)**.5),.12+.008*k)
    FX.add(whoosh(1.1,250,2500,False),4.3,.24); FX.add(boom(1.6,38,3),5.45,.65)
    for t0 in(9.7,10.0,10.27,10.5,10.68,10.82): FX.add(norm(np.sin(2*np.pi*98*T(.2))*np.exp(-T(.2)*18)),t0,.34)
    FX.add(boom(2.0,36,2.6),G,1.05); FX.add(slap(),G,.8); FX.add(slap(),G+.17,.4); FX.add(slap(),G+.33,.4)
    for k in range(14): FX.add(paper(.12),G+.1+k*.05,.16*(1-k/16),rng.uniform(-.8,.8))
    FX.add(whoosh(1.0,250,5000),13.45,.26); FX.add(whoosh(.55,300,5000),16.2,.28); hall(MU,1.1,.17,200,6000); hall(FX,.7,.10)
def sq(m,d,du=.25,dec=6): t=T(d); f=mid(m); p=(f*t)%1; return (np.where(p<du,1.,-1.)-(2*du-1))*np.exp(-t*dec)*np.minimum(1,t*400)
def tri(m,d,dec=3): t=T(d); p=(mid(m)*t)%1; return np.round((4*np.abs(p-.5)-1)*7)/7*np.exp(-t*dec)*np.minimum(1,t*400)*np.clip((d-t)*60,0,1)
def nb(d,r,dec): n=int(d*SR); y=np.repeat(rng.choice([-1.,1.],n//r+1),r)[:n]; return y*np.exp(-T(d)*dec)
def lauf(t0,t1,m0,m1,g,n=10):
    for k in range(n): FX.add(sq(m0+(m1-m0)*k/n,.06,.5,20),t0+(t1-t0)*k/n,g)
if v=='d':   # Pixel: alter Spielechip, aber duester. Kein Gedudel.
    for k in range(30):
        t0=.02+k*.355
        if t0>10.5: break
        MU.add(tri([26,26,29,26,25,25,28,25][(k//2)%8],.34,4),t0,.42)
        if t0>4.2: MU.add(sq([50,53,57,56][k%4]+(12 if k%8>5 else 0),.3,.125,9),t0+.177,.055,.35 if k%2 else -.35)
        if k%2==0: MU.add(nb(.05,3,70),t0+.177,.05)
    FX.add(boom(1.4,44,4),0,.5); FX.add(nb(.5,30,8),0,.25)
    for a,b,n in((.02,.5,9),(.58,1.0,9),(1.62,2.3,16),(2.3,2.75,11),(2.78,3.3,12),(4.3,5.1,15),(5.3,6.05,16),(6.14,6.8,16),(6.9,7.3,12),(8.52,8.95,9),(9.02,9.45,9),(11.7,12.3,12),(12.38,13.0,14),(14.4,14.95,15),(15.02,15.3,5)):
        for k in range(n): FX.add(sq(74+(k%2),.022,.5,40),a+(b-a)*k/n,.055)
    FX.add(nb(.3,6,9)*np.linspace(0,1,int(.3*SR)),1.4,.12); lauf(2.55,2.75,60,54,.10,4)
    for k in range(14): FX.add(sq(62+k,.04,.25,30),4.4+k*.07,.06)
    FX.add(np.sin(2*np.pi*np.cumsum(420*np.exp(-T(1.9)*.9))/SR)*np.exp(-T(1.9)*1.2),4.4,.10); FX.add(boom(1.6,36,3),6.25,.55); FX.add(nb(.6,24,7),6.25,.16)
    for t0,g in((8.6,.26),(9.35,.32),(9.98,.38),(10.45,.46)): FX.add(heart(),t0,g)
    FX.add(boom(2.2,36,2.6),G,1.05); FX.add(nb(.9,10,6),G,.42); FX.add(nb(.25,2,14),G,.3); lauf(G+.08,G+.24,74,86,.22,3); FX.add(sq(86,.35,.25,7),G+.24,.18); FX.add(bubbles(1.5,60),G+.1,.2)
    FX.add(nb(.5,5,6)*np.linspace(0,1,int(.5*SR)),13.35,.14); FX.add(nb(.5,14,8),13.62,.12)
    for ms,t0 in(([50,57,62],13.6),([53,60,65],14.35),([50,57,62,66],15.0)):
        for m in ms: MU.add(tri(m,1.0 if t0<15 else 1.7,1.3),t0,.17)
    for k,m in enumerate((74,78,81,86)): FX.add(sq(m,.3,.25,7),15.0+k*.09,.12)
    for k in range(10): FX.add(nb(.04,8,50),16.36+k*.04,.10)
    hall(MU,1.4,.12); hall(FX,1.0,.10)
if v=='e':   # PS2: gleicher Ton wie Kino, dazu Bedienlaute
    for t0 in(1.6,4.3,8.45): FX.add(sq(81,.07,.5,25),t0,.07); FX.add(sq(88,.09,.5,20),t0+.07,.07)
    for k in range(9): FX.add(sq(76,.05,.5,30),9.7+k*.16-(k**2)*.002,.05+.008*k)
    FX.add(sq(88,.12,.5,14),G,.14); FX.add(sq(93,.3,.5,9),G+.1,.12)
if v=='f':   # Comic: Panels knallen auf die Seite
    for t0 in(0,1.55,2.45,4.25,8.45,9.2,9.95,11.7,12.36,13.5): FX.add(paper(),t0,.26); FX.add(slap(),t0+.04,.26)
sr,x=wavfile.read(W+'/vo/vo.wav'); x=x.astype(float)/32768; vo=np.zeros(N); vo[:min(N,len(x))]=x[:N]; vo=norm(vo,.8)
env=np.sqrt(np.convolve(vo**2,np.ones(3600)/3600,'same')); duck=1/(1+ (np.convolve(np.clip(env*9,0,1),np.ones(7200)/7200,'same'))*(1.25 if v!='c' else 1.4))
MV=float(os.environ.get('MV',{'a':.46,'b':.42,'c':.34,'d':.30,'e':.42,'f':.40}[v])); fd=np.clip((D-np.arange(N)/SR)/.35,0,1)**.7
out=np.stack([vo*1.0+(MU.l[:N]*duck*MV+FX.l[:N]*(.35+.65*duck)*.62)*fd,vo*1.0+(MU.r[:N]*duck*MV+FX.r[:N]*(.35+.65*duck)*.62)*fd],1); out=np.tanh(out/np.abs(out).max()*1.35)*.7
tmp=f'{W}/{v}/mix.wav'; wavfile.write(tmp,SR,(out*32767).astype(np.int16))
log=subprocess.run(['ffmpeg','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; I=float(json.loads(re.search(r'\{[^{}]+\}\s*$',log).group())['input_i'])
if len(sys.argv)>3: subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[2],'-i',tmp,'-map','0:v','-map','1:a','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-af',f'volume={-14-I:.2f}dB,aresample=192000,alimiter=limit=0.76:level=false','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(D),sys.argv[3]],check=True)
ak=np.repeat(env>.02,1); rm=lambda x:20*np.log10(np.sqrt((flt(x,'high',200)**2)[:N][ak].mean())+1e-9)
print(v,'Stimme gegen Musik dB',round(rm(vo)-rm(MU.l[:N]*duck*MV),1),'LUFS roh',I)
