"""Ausdrucksstaerkere Stimme (Chatterbox Multilingual, MIT, lokal). Referenz ref.flac: Thorsten-Voice, CC0.
Einrichten: python3 -m venv /root/studio-engines/chatterbox/venv; pip install chatterbox-tts "setuptools<81"  (torch cpu)
  /root/studio-engines/chatterbox/venv/bin/python sprechen.py skript.txt ordner [fassungen=2]   rund 20 s je Zeile und Fassung
Danach JEDE Zeile mit Whisper gegenhoeren (Wiederholungen, verschluckte Woerter), beste Fassung waehlen, zusammensetzen:
  ... sprechen.py bauen ordner ziel.mp3 1,0,2,...   (Fassung je Zeile)
"""
import os,re,subprocess,sys
import numpy as np
HIER=os.path.dirname(os.path.abspath(__file__)); SR=24000
AUS={'1971':'neunzehnhundert einundsiebzig','Koepcke':'Köpke'}   # nur fuer die Aussprache, nie fuer Untertitel
def sprich(skript,ziel,n):
    import torch,torchaudio as ta; from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
    torch.set_num_threads(4); os.makedirs(ziel,exist_ok=True); m=C.from_pretrained(device='cpu'); m.prepare_conditionals(HIER+'/ref.flac',exaggeration=.5)
    for i,z in enumerate(l.strip() for l in open(skript,encoding='utf-8') if l.strip()):
        for a,b in AUS.items(): z=z.replace(a,b)
        for k in range(n): torch.manual_seed(1000+100*k+i); ta.save(f'{ziel}/{i:02d}_{k}.wav',m.generate(z,language_id='de',exaggeration=.48,cfg_weight=.5,temperature=.6),m.sr); print('fertig',i,k,flush=True)
def lies(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32); n=240
    r=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1)); k=np.where(r>r.max()*.03)[0]; x=x[max(0,k[0]*n-600):(k[-1]+1)*n+1600].copy(); x[-600:]*=np.linspace(1,0,600)
    m=len(x)//n; q=np.sqrt((x[:m*n].reshape(-1,n)**2).mean(1))<np.abs(x).max()*.02; keep=np.ones(len(x),bool); i=0
    while i<m:                                   # Pausen in der Zeile hoechstens 0,36 s
        j=i
        while j<m and q[j]: j+=1
        if j-i>36: keep[(i+18)*n:(j-18)*n]=False
        i=max(j,i+1)
    return x[keep]
def bauen(ordner,ziel,wahl,pause=.45):
    o=[]
    for i,k in enumerate(wahl): o+=[lies(f'{ordner}/{i:02d}_{k}.wav'),np.zeros(int(pause*SR),np.float32)]
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','highpass=f=60,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-1.5,aresample=48000','-b:a','192k',ziel],input=np.concatenate(o).tobytes(),check=True)
if __name__=='__main__':
    if sys.argv[1]=='bauen': bauen(sys.argv[2],sys.argv[3],sys.argv[4].split(','))
    else: sprich(sys.argv[1],sys.argv[2],int((sys.argv+['2'])[3]))
