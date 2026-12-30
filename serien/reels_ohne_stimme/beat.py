# beat.py datei: Taktraster eines neuen Sounds messen (Periode, Start, Anschlaege, Pegel). Sucht nur 88 bis 109 Schlaege je Minute
import subprocess,sys,numpy as np
from scipy.signal import stft,find_peaks
sr=22050;H=128
y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
f,t,Z=stft(y,sr,nperseg=1024,noverlap=1024-H);P=np.abs(Z)**2
M=np.log10(np.array([P[(f>=a)&(f<b)].sum(0) for a,b in zip(np.geomspace(40,8000,30)[:-1],np.geomspace(60,9500,30)[1:])])+1e-8)
fl=np.maximum(M[:,4:]-M[:,:-4],0).mean(0);t=t[4:]
best=max(((fl[np.clip(((o+np.arange(0,int(22/p))*p)*sr/H).astype(int),0,len(fl)-1)].mean(),p,o) for p in np.arange(.55,.68,.0005) for o in np.arange(0,p,.01)))
if best[1]<.555 or best[1]>.675: print('ACHTUNG: Rand des Suchbereichs (89 bis 109 Schlaege je Minute), np.arange oben anpassen')
print('Raster Periode',round(best[1],4),'Start',round(best[2],3),'BPM',round(60/best[1],2),'Staerke',round(best[0]/fl.mean(),2))
pk,_=find_peaks(fl,height=fl.mean()+1.3*fl.std(),distance=int(.1*sr/H));print('Anschlaege',[(round(float(t[k]),2),round(float(fl[k]/fl.std()),1)) for k in pk if t[k]<20])
print('Pegel je 0,6 s',[round(float(10*np.log10((y[int(k*.606*sr):int((k+1)*.606*sr)]**2).mean()+1e-9)),1) for k in range(33)])
