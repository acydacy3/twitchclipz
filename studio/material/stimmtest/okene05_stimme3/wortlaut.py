# Im Ordner der wav aus klonen.py: wortlaut.py okene 03_1 (Serie, Folge_Startwert). Zeigt je Teil Laenge und Abweichungen vom Skript.
import sys,re,difflib;import soundfile as sf
A=sys.argv[1:]
from klonen import teile;SE=A.pop(0)
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
for a in A:
  n,s=a.split('_')
  for i,t in enumerate(teile(SE,n)):
    p=f'{n}_{i}_{s}.wav';h=re.findall(r'\w+',' '.join(x.text for x in m.transcribe(p,language='de')[0]).lower());z=re.findall(r'\w+',t.lower());x,sr=sf.read(p)
    print(p,round(len(x)/sr,1),[(z[a:b],h[c:d]) for o,a,b,c,d in difflib.SequenceMatcher(None,z,h).get_opcodes() if o!='equal'],flush=True)
