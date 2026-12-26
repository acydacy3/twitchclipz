import torch,time,soundfile as sf
from voxcpm import VoxCPM
torch.set_num_threads(4)
m=VoxCPM.from_pretrained("openbmb/VoxCPM2",load_denoiser=False,optimize=False,device="cpu")
t=open('text.txt').read().strip()
V={'v1':"(A German man in his late thirties, warm slightly husky baritone, telling a gripping true story to a friend, calm, curious, natural emphasis, flowing)",
'v2':"(Ein deutscher Erzähler Mitte dreißig, klare tiefe Stimme, lebendig und neugierig, erzählt spannend und natürlich wie in einer YouTube-Doku)"}
for s in (1,2):
  for k,i in V.items():
    torch.manual_seed(s);a=time.time();w=m.generate(text=i+t,cfg_value=2.0,inference_timesteps=10);sf.write(f'{k}_{s}.wav',w,m.tts_model.sample_rate);print(k,s,len(w)/m.tts_model.sample_rate,time.time()-a,flush=True)
