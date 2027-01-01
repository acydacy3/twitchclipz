# Ton der drei Stiltests: Musik A der Brueder-Reihe (output/reels/sound_voll.wav), auf Schlag 0,6 s gestreckt. Anlauf bis 7,0, Stille mit gedaempftem Rotor, Einsatz auf 8,2.
# python3 ton.py BILD.mp4 ZIEL.mp4 [pixel]   setzt den Ton unter das Bild, -14 LUFS am fertigen MP4 gemessen
import os,sys,re,subprocess,tempfile; os.environ['DAUER']='10'; H=os.path.dirname(os.path.abspath(__file__)); R_=H+'/../../../../'; sys.path.insert(0,R_+'studio/stile')
from tonlib import *
from scipy.signal import sosfiltfilt,resample_poly
Z=open(H+'/zeiten.js').read(); num=lambda k:[float(x) for x in re.search(k+r'=\[([^\]]*)\]',Z)[1].split(',')]; SC=num('SC'); FACK=num('FACK'); DROP=float(re.search(r'DROP=([\d.]+)',Z)[1]); ST=float(re.search(r'STILLE=([\d.]+)',Z)[1]); AN=float(re.search(r'AN=([\d.]+)',Z)[1])
M_=N+SR*3; t_=np.arange(M_)/SR; TMP=tempfile.mkdtemp(); f_=lambda x,k,g,n=2:sosfiltfilt(butter(n,g,k,fs=SR,output='sos'),x,axis=0)
m=wavfile.read(R_+'output/reels/sound_voll.wav')[1].astype(float)/32768; m=resample_poly(m,600,611,axis=0)*1.0; q=611/600; b=.6105/q; z=lambda k:(.16+.6105*k)/q; X=int(.012*SR)   # gut 1,8 % schneller, Schlag = 0,5996 s
MU,FX=np.zeros((M_,2)),np.zeros((M_,2))
def leg(o,x,t,g=1,p=0):
    if x.ndim==1: x=np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)],1)*1.3
    i=int(round(t*SR)); j=max(0,-i); i=max(0,i); x=x[j:j+M_-i]; o[i:i+len(x)]+=x*g
def st(a,c,ziel,g=1,fl=None):
    i,j=max(0,int(z(a)*SR)-X),int(z(c)*SR)+X; s=m[i:j].copy(); s=fl(s) if fl else s; r=np.linspace(0,np.pi/2,2*X)[:,None]; s[:2*X]*=np.sin(r); s[-2*X:]*=np.cos(r); leg(MU,s,ziel-(z(a)-i/SR),g)
S=lambda k:DROP+b*k                                                            # k Schlaege relativ zum Einsatz
st(0,5,S(-14),1.1); st(4,5,S(-9),1.0); st(5,8,S(-8),1.05); st(8,11,S(-5),1.0); [leg(MU,heart(),S(k),.20) for k in range(-13,-8)]
st(13,16.2,DROP,1.15); leg(MU,np.tanh(boom(2.4,40,2.1)*2.2),DROP,.16); leg(MU,f_(np.tanh(boom(1.4,52,4)*6),'band',[140,600]),DROP,.07)
stumm=np.where(t_<ST-.03,1,np.where(t_<DROP-.002,0,1.)); stumm=np.where((t_>=ST-.03)&(t_<ST+.02),np.clip((ST+.02-t_)/.05,0,1),stumm)
MU+= .5*f_(np.tanh(f_(MU,'low',130)*7.5),'band',[150,420])*.35; MU*=stumm[:,None]
# Rotor: fuenf Blaetter, innen dumpf, aussen offen, naeher beim Sinken
ph=(t_*11.3)%1; nzx=rng.standard_normal(M_); rot=norm(flt(nzx,'band',[60,900])*np.exp(-ph*7)+.8*np.sin(2*np.pi*46*t_)*np.exp(-ph*4)+.2*flt(nzx,'band',[1200,3800])*np.exp(-ph*9)); du=f_(rot,'low',260)
g=np.interp(t_,[0,1.95,2.05,3.6,5.15,5.25,6.9,7.05,7.2,8.1,8.19,8.21,9.0,10],[.34,.30,.03,.035,.07,.16,.34,.0,.0,.0,0,.30,.22,.16]); d=np.interp(t_,[0,.05,1.95,2.05,6.95,7.05,8.15,8.2],[.0,.28,.28,0,0,.42,.36,0]); leg(FX,rot*g*.62+du*d*1.15,0,.9)
w=flt(rng.standard_normal(M_),'band',[260,1900]); w=norm(w*(1+.45*np.sin(2*np.pi*.55*t_)+.25*np.sin(2*np.pi*1.7*t_))); leg(FX,w*np.interp(t_,[0,2,2.1,5.2,6.9,7.0,8.19,8.25,9,10],[.05,.05,.12,.10,.24,.012,.012,.26,.14,.08]),0,1,.2)
def zuend(k=1): t=T(.7); return norm(flt(nz(.7),'band',[250,3600])*np.minimum(1,t*30)*np.exp(-t*7)+.6*flt(nz(.7),'low',300)*np.minimum(1,t*25)*np.exp(-t*9))
leg(FX,zuend(),AN,.34,.3); [leg(FX,zuend(),a,.16,p) for a,p in zip(FACK[1:],(-.4,.5,-.2,.3,-.5,.4,0))]
t=T(.5); leg(FX,norm(flt(nz(.5),'band',[500,5200])*np.exp(-t*9)+.9*np.sin(2*np.pi*70*t)*np.exp(-t*16)),DROP,.30)      # Rad in den Schnee
if 'pixel' in sys.argv: [leg(FX,sq(84,.05,.5,30),a,.035) for a in np.arange(5.5,6.9,.13)]; leg(FX,sq(52,.25,.5,8),7.02,.05)
KB=lambda x:f_(x,'high',60)+.58*f_(x,'high',1500); pg=lambda x:20*np.log10(np.sqrt((KB(x)**2).mean())+1e-9); db=lambda x:10**(x/20)
P=[]
for a,c,zl in ((0,2,-7),(2,3.6,-8),(3.6,5.2,-5.5),(5.2,ST-.05,-3.5),(DROP,10,0)): h=-16+zl-pg(MU[int(a*SR):int(c*SR)]); P+=[(a if a==DROP else a+.05,h),(c-.01,h)]
y=(MU*db(np.interp(t_,[a for a,_ in P],[c for _,c in P]))[:,None]+FX*.30)[:N]*np.clip((D-np.arange(N)/SR)/.12,0,1)[:,None]; tmp=TMP+'/x.wav'; wavfile.write(tmp,SR,(y/np.abs(y).max()).astype(np.float32))
def mess(p): s=subprocess.run(['ffmpeg','-hide_banner','-i',p,'-map','0:a','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1]; return [float(re.search(k+r':\s+(-?[\d.]+)',s)[1]) for k in('I','LRA','Peak')]
g=-14-mess(tmp)[0]; bild,ziel=sys.argv[1:3]
for _ in range(4):
    subprocess.run(['ffmpeg','-v','error','-y','-i',bild,'-i',tmp,'-map','0:v','-map','1:a','-c:v','libx264','-crf','19','-preset','medium','-threads','2','-pix_fmt','yuv420p','-af',f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.79:attack=4:release=60:level=false,aresample=48000','-c:a','aac','-b:a','192k','-movflags','+faststart','-t','10',ziel],check=True); I,LRA,TP=mess(ziel)
    if abs(I+14)<.2: break
    g+=-14-I
s1=lambda a,c:round(float(pg(y[int(a*SR):int(c*SR)])),1); print(f'{ziel}: {I} LUFS, Spitze {TP}; Pegel je Abschnitt',[s1(a,c) for a,c in((0,2),(2,3.6),(3.6,5.2),(5.2,7),(7.1,8.15),(8.2,10))])
