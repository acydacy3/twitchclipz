import torch,time,soundfile as sf
from qwen_tts import Qwen3TTSModel as Q
torch.set_num_threads(4)
m=Q.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",device_map="cpu",dtype=torch.float32,attn_implementation="sdpa")
t="Pass auf, das hier ist wirklich passiert. "+open('t.txt').read().strip()
B=" Native German speaker, pure standard High German. Real human speaking, not reading: connected words, varied melody, soft sentence endings, stress on the nouns."
V={'a':"Male, late thirties, warm deep voice, relaxed and close to the microphone, tells a true story to a friend at the kitchen table, tension grows quietly.",
'b':"Male, early thirties, clear youthful medium voice, intelligent and slightly wry web documentary narrator, brisk conversational flow, genuinely fascinated by the story.",
'c':"Male, fifties, gravelly calm baritone, experienced radio storyteller, unhurried, serious, intimate, lets the tension breathe.",
'd':"Female, mid thirties, warm low alto voice, calm true crime podcast host, natural and engaging, conversational, quietly suspenseful."}
for s in (11,12):
  torch.manual_seed(s);a=time.time();w,sr=m.generate_voice_design(text=[t]*4,instruct=[v+B for v in V.values()],language=["German"]*4)
  for k,x in zip(V,w):sf.write(f'q{k}_{s}.wav',x,sr)
  print(s,[round(len(x)/sr,1) for x in w],round(time.time()-a),flush=True)
