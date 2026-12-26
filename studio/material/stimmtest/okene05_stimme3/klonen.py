"""Stimme 3 spricht ganze Folgen (Qwen3-TTS Base, geklont aus runde3/stimme_3_referenz).
~/studio-engines/stimmen/qwen/bin/python klonen.py SERIE ZIELORDNER "1 2" 01 02 ...   -> NN_teil_startwert.wav
Je Folge drei Teile (Batch 3; Batch 5 sprengt den Speicher)."""
import os,re,sys,time,torch,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));SERIE,ZIEL,SW,*NN=sys.argv[1:]
AUS={'2013':'zweitausenddreizehn','2015':'zweitausendfünfzehn','56':'sechsundfünfzig','79':'neunundsiebzig'}
def teile(nn):
    Z=[l.strip() for l in open(f'{SERIE}/skript/short_{nn}.txt',encoding='utf-8') if l.strip()]
    Z=[re.sub(r'\d+',lambda m:AUS[m[0]],z) for z in Z]          # unbekannte Zahl bricht ab: erst ausschreiben
    ges=sum(map(len,Z));Z=[z[0].upper()+z[1:] for z in Z];T=['','',''];n=0
    for z in Z: T[min(2,int((n+len(z)/2)/ges*3))]+=z+' ';n+=len(z)
    return [t.strip() for t in T]
if __name__=='__main__':
    from qwen_tts import Qwen3TTSModel as Q
    m=Q.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.float32,attn_implementation="sdpa")
    R=H+"/../runde3/stimme_3_referenz";p=m.create_voice_clone_prompt(ref_audio=R+".wav",ref_text=open(R+".txt").read().strip())
    for s in map(int,SW.split()):
        for nn in NN:
            if os.path.exists(f'{ZIEL}/{nn}_2_{s}.wav'):continue
            torch.manual_seed(s);a=time.time()
            w,sr=m.generate_voice_clone(text=teile(nn),language=["German"]*3,voice_clone_prompt=p*3)
            for i,x in enumerate(w):sf.write(f"{ZIEL}/{nn}_{i}_{s}.wav",x,sr)
            print(nn,s,[round(len(x)/sr,1) for x in w],round(time.time()-a),'s',flush=True)
