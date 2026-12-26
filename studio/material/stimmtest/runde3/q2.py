import torch,time,soundfile as sf
from qwen_tts import Qwen3TTSModel as Q
torch.set_num_threads(4)
m=Q.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",device_map="cpu",dtype=torch.float32,attn_implementation="sdpa")
t="Pass auf, das hier ist wirklich passiert. "+open('t.txt').read().strip()
B=" Native German speaker, pure standard High German. Clean dry studio recording, firm clear voice, no audible breathing, no sighs, no whisper. Connected flowing sentences, wide lively pitch range, clear stress on the nouns, energy stays up to the last word."
V={'a':"Male, late thirties, warm deep voice, animated and engaged, tells a true story to friends who hang on every word, speeds up with excitement, then slows down right before the surprise.",
'b':"Male, mid forties, deep dark warm baritone, gripping thriller storyteller, expressive and dynamic, tension audibly rises from sentence to sentence, strong contrast between quiet menace and sudden force.",
'c':"Male, fifties, very deep dark gravelly voice, gripping crime radio narrator, highly expressive intonation, big melodic movement, urgent and alert, never monotone.",
'd':"Female, mid thirties, low alto voice, wide awake, alert and vivid true crime host, brisk tempo, curious and gripping, tension in the voice.",
'e':"Male, early forties, deep confident voice, smart and lively web documentary narrator, brisk conversational pace, genuinely amazed by the facts, natural melody, dry and precise."}
V={k:V[k] for k in 'bce'}
for s in (41,42):
  torch.manual_seed(s);a=time.time();w,sr=m.generate_voice_design(text=[t]*3,instruct=[v+B for v in V.values()],language=["German"]*3)
  for k,x in zip(V,w):sf.write(f'q{k}_{s}.wav',x,sr)
  print(s,[round(len(x)/sr,1) for x in w],round(time.time()-a),flush=True)
