"""Klaenge und Mischung, vollstaendig erzeugt. Laenge ueber DAUER=… (Sekunden)."""
import sys,subprocess,json,re,os,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
from scipy.ndimage import uniform_filter1d as glatt
SR=48000; D=float(os.environ.get('DAUER','17.2')); N=int(D*SR); rng=np.random.default_rng(5)
T=lambda d:np.arange(int(max(d,.02)*SR))/SR
def flt(x,k,f,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
nz=lambda d:rng.standard_normal(int(max(d,.02)*SR)); norm=lambda x,p=1:x*p/(np.abs(x).max()+1e-9); mid=lambda m:440*2**((m-69)/12)
class Bus:
    off=0
    def __init__(s): s.l=np.zeros(N+SR*6); s.r=np.zeros(N+SR*6)
    def add(s,x,t,g=1,p=0):
        i=int((t+s.off)*SR)
        if i>=N: return
        i=max(0,i); x=x[:len(s.l)-i]; s.l[i:i+len(x)]+=x*g*np.cos((p+1)*np.pi/4)*1.2; s.r[i:i+len(x)]+=x*g*np.sin((p+1)*np.pi/4)*1.2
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
def sq(m,d,du=.25,dec=6): t=T(d); f=mid(m); p=(f*t)%1; return (np.where(p<du,1.,-1.)-(2*du-1))*np.exp(-t*dec)*np.minimum(1,t*400)
def tri(m,d,dec=3): t=T(d); p=(mid(m)*t)%1; return np.round((4*np.abs(p-.5)-1)*7)/7*np.exp(-t*dec)*np.minimum(1,t*400)*np.clip((d-t)*60,0,1)
def nb(d,r,dec): n=int(d*SR); y=np.repeat(rng.choice([-1.,1.],n//r+1),r)[:n]; return y*np.exp(-T(d)*dec)
def mische(MU,FX,stimme,bild,ziel,MV=.4):
    sr,x=wavfile.read(stimme); x=x.astype(float)/32768; vo=np.zeros(N); vo[:min(N,len(x))]=x[:N]; vo=norm(vo,.8)
    env=np.sqrt(np.maximum(glatt(vo**2,3600),0)); duck=1/(1+ (glatt(np.clip(env*9,0,1),7200))*1.25)
    fd=np.clip((D-np.arange(N)/SR)/.35,0,1)**.7
    out=np.stack([vo*1.0+(MU.l[:N]*duck*MV+FX.l[:N]*(.35+.65*duck)*.62)*fd,vo*1.0+(MU.r[:N]*duck*MV+FX.r[:N]*(.35+.65*duck)*.62)*fd],1); out=np.tanh(out/np.abs(out).max()*1.35)*.7
    tmp=ziel+'.wav'; wavfile.write(tmp,SR,(out*32767).astype(np.int16))
    log=subprocess.run(['ffmpeg','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; I=float(json.loads(re.search(r'\{[^{}]+\}\s*$',log).group())['input_i'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',bild,'-i',tmp,'-map','0:v','-map','1:a',*(['-c:v','copy'] if os.environ.get('BILD')=='fertig' else ['-c:v','libx264','-crf',os.environ.get('CRF','17'),'-preset',os.environ.get('PRESET','medium'),'-pix_fmt','yuv420p']),'-af',f'volume={-14-I:.2f}dB,aresample=192000,alimiter=limit=0.76:level=false','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(D),ziel],check=True)
    ak=np.repeat(env>.02,1); rm=lambda x:20*np.log10(np.sqrt((flt(x,'high',200)**2)[:N][ak].mean())+1e-9)
    print(ziel[-12:],'Stimme gegen Musik dB',round(rm(vo)-rm(MU.l[:N]*duck*MV),1),'LUFS roh',I)
