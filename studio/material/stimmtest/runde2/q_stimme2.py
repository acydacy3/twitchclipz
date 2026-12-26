import torch,time,soundfile as sf
from qwen_tts import Qwen3TTSModel as Q
torch.set_num_threads(4)
m=Q.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",device_map="cpu",dtype=torch.float32,attn_implementation="sdpa")
t="Pass auf, das hier ist wirklich passiert. "+open('t.txt').read().strip()
B=" Native German speaker, pure standard High German. Real human speaking, not reading: connected words, varied melody, soft sentence endings, stress on the nouns."
V={'e':"Male, mid forties, low smooth resonant voice with a slight smile and light breathiness, premium German documentary narrator, flowing legato phrasing, understated, gripping, never theatrical."}
for s in (21,22,23):
  torch.manual_seed(s);a=time.time();w,sr=m.generate_voice_design(text=[t]*1,instruct=[v+B for v in V.values()],language=["German"]*1)
  for k,x in zip(V,w):sf.write(f'q{k}_{s}.wav',x,sr)
  print(s,[round(len(x)/sr,1) for x in w],round(time.time()-a),flush=True)
