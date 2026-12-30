# ton.py scarlett|stroh|brueder -> output/reels/ton_<name>.wav (52,05 s, -14 LUFS). Musik aus Bloecken auf dem Schlag verlaengert, Effekte nach Bild.
# Neue Geschichte: eigenen Zweig mit W (Schlag, Lautstaerke der Wischer) anlegen; Musikbau und Raster bleiben, gelten aber NUR fuer diesen Sound. Sound holen: REZEPT.md
import os,subprocess,sys; os.environ['DAUER']='52.05'; H=os.path.dirname(os.path.abspath(__file__))+'/../../'; sys.path.insert(0,H+'studio/stile')
from tonlib import *
from scipy.signal import butter,sosfiltfilt
K=H+'output/reels/'; w=sys.argv[1]; assert w in('scarlett','stroh','brueder'),'Name hier UND eigener Zweig mit W weiter unten fehlen'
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
elif w=='brueder': # bisher nur bis Schlag 30 ausgearbeitet (Stiltest), Rest folgt mit der langen Fassung
    P=[(0,1),(5,.9),(5.4,.3),(9.6,.25),(10,0),(86,0)]; lv=np.interp(t,[z(a) for a,_ in P],[b for _,b in P]) # Motoren der Leichtflugzeuge
    mot=sum(np.sin(2*np.pi*f*t+1.3*np.sin(2*np.pi*.6*t+f))/(1+i) for i,f in enumerate((74,111,148,223))); fx.add(norm(mot*(1+.5*np.sin(2*np.pi*18.5*t)))*lv*.10,0,1)
    n=int(1.6*SR); q=np.arange(n)/SR; fx.add(norm(flt(nz(1.6)[:n],'low',500))*np.sin(np.pi*q/1.6)*.16,z(12.2),1) # Wasser am Scheinwerfer
    n=int(.5*SR); q=np.arange(n)/SR; fx.add(np.sin(2*np.pi*(150-60*q)*q)*np.exp(-q*11),z(18),.4) # Bogensehne
    n=int(2.6*SR); q=np.arange(n)/SR; fx.add(norm(flt(nz(2.6)[:n],'band',[1400,3200]))*(1+.6*np.sin(2*np.pi*(22+9*q)*q))*np.minimum(1,q*8)*np.clip((2.6-q)/.8,0,1),z(21),.08) # Rolle auf dem Stahlseil
    W=[(5,.2),(10,.22),(15,.22),(18,.4),(21,.5),(26,.25),(58,.5)]
else: sys.exit('Zweig mit W fuer %s fehlt'%w)
for k,g in W: fx.add(whoosh(.45,250,4000),z(k)-.12,g)
for k,g in((21,.3),(58,.42)): fx.add(boom(1.6,38,3.4),z(k),g)
o=np.stack([o[:,0]*.9+fx.l[:N],o[:,1]*.9+fx.r[:N]],1); o*=np.clip((D-t)/1.0,0,1)[:,None]
wavfile.write(K+'roh.wav',SR,(o/np.abs(o).max()*.9*32767).astype(np.int16))
subprocess.run(['ffmpeg','-v','error','-y','-i',K+'roh.wav','-af','loudnorm=I=-14:TP=-1.8:LRA=11','-ar','48000',K+'ton_%s.wav'%w],check=True); print(K+'ton_%s.wav'%w)
