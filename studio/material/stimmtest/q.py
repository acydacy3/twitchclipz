import torch,time,soundfile as sf
from qwen_tts import Qwen3TTSModel as Q
torch.set_num_threads(4)
m=Q.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",device_map="cpu",dtype=torch.float32,attn_implementation="sdpa")
t=open('text.txt').read().strip()
V={'q1':"Native German male narrator, late thirties, warm slightly husky baritone. Tells a gripping true story to a friend: calm, curious, flowing phrases, natural emphasis and lively intonation, tension building towards the end. Never like an announcer. No accent, standard High German.",
'q2':"Native German male storyteller, early thirties, clear friendly medium-deep voice, wry and intelligent YouTube documentary narrator. Conversational, engaged, varied melody, quick natural flow, small meaningful pauses, astonished at the turning point. Standard High German, no accent."}
for s in (1,2):
  for k,i in V.items():
    torch.manual_seed(s);a=time.time();w,sr=m.generate_voice_design(text=t,instruct=i,language="German");sf.write(f'{k}_{s}.wav',w[0],sr);print(k,s,len(w[0])/sr,time.time()-a,flush=True)
