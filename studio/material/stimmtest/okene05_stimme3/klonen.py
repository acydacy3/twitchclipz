"""Stimme 3 (Mann) oder 4 (Frau) spricht ganze Folgen: Qwen3-TTS Base, geklont aus runde3/stimme_N_referenz.
~/studio-engines/stimmen/qwen/bin/python klonen.py ZIEL okene:03:3 koepcke:02:4 ...   (Serie:Folge:Stimme[:Startwert[:klang|sprech]])
-> ZIEL/serie/NN_teil_startwert.wav. "klang" uebernimmt nur die Klangfarbe der Referenz, "sprech" auch die Sprechweise. Ohne Angabe gilt FEST,
weil Stimme 4 mit "sprech" abgehackt klang (Concordia-Stiltest). Verbessern: Variante gegen FEST hoeren lassen, bei Zustimmung FEST aendern.
Je Folge drei Teile auf einmal (fuenf sprengen den Speicher). Nur ein Lauf gleichzeitig, nichts nebenher rendern (2 statt 6-8 min je Folge)."""
import os,re,sys,time
H=os.path.dirname(os.path.abspath(__file__));G=H+'/../../../..'
AUS={'2013':'zweitausenddreizehn','2015':'zweitausendfünfzehn','56':'sechsundfünfzig','79':'neunundsiebzig'}
FEST={'3':('1','sprech'),'4':('2','klang')}      # Stimme: (Startwert, Art), vom Nutzer als fest bestaetigt 28.12.2026
def auftrag(j):
    se,nn,st,*r=j.split(':');sw,art=(r+list(FEST[st])[len(r):])[:2]
    if art not in('klang','sprech'):raise SystemExit(f'unbekannte Art {art!r} in {j}')
    return se,nn,st,sw,art=='klang'
def teile(serie,nn):
    Z=[l.strip() for l in open(f'{G}/serien/{serie}/skript/short_{nn}.txt',encoding='utf-8') if l.strip()]
    neu=sorted({x for z in Z for x in re.findall(r'\d+',z)}-set(AUS))
    if neu:raise SystemExit(f'Skript {serie} {nn}: Zahlen {neu} ausschreiben (1971 = neunzehnhundert einundsiebzig), sonst liest die Stimme sie falsch')
    Z=[re.sub(r'\d+',lambda m:AUS[m[0]],z) for z in Z]
    ges=sum(map(len,Z));k=3*max(1,round(ges/1000));Z=[z[0].upper()+z[1:] for z in Z];T=['']*k;n=0      # 3 Teile je Folge, lange Texte 6 oder 9
    for z in Z: T[min(k-1,int((n+len(z)/2)/ges*k))]+=z+' ';n+=len(z)
    return [t.strip() for t in T]
if __name__=='__main__':
    import torch,soundfile as sf
    from qwen_tts import Qwen3TTSModel as Q
    from huggingface_hub import snapshot_download      # feste Fassung fuer Modell UND Processor, sonst aendern sich Stimme 3 und 4 (wie studio/setup.sh)
    m=Q.from_pretrained(snapshot_download("Qwen/Qwen3-TTS-12Hz-1.7B-Base",revision="fd4b254389122332181a7c3db7f27e918eec64e3"),device_map="cpu",dtype=torch.float32,attn_implementation="sdpa");P={}
    for j in sys.argv[2:]:
        se,nn,st,sw,art=auftrag(j);Z=f'{sys.argv[1]}/{se}';os.makedirs(Z,exist_ok=True)
        if os.path.exists(f'{Z}/{nn}_2_{sw}.wav'):continue
        R=f"{H}/../runde3/stimme_{st}_referenz";k=(st,art)
        if k not in P:P[k]=m.create_voice_clone_prompt(ref_audio=R+".wav",ref_text=None if art else open(R+".txt").read().strip(),x_vector_only_mode=art)
        torch.manual_seed(int(sw));a=time.time()
        tt=teile(se,nn);w=[]
        for q in range(0,len(tt),3):
            x3,sr=m.generate_voice_clone(text=tt[q:q+3],language=["German"]*3,voice_clone_prompt=P[k]*3,max_new_tokens=420);w+=x3  # Bremse: 33 s; ohne sie redet ein Teil manchmal minutenlang weiter
        for i,x in enumerate(w):sf.write(f"{Z}/{nn}_{i}_{sw}.wav",x,sr)
        print(j,[round(len(x)/sr,1) for x in w],round(time.time()-a),'s',flush=True)
