import torch,time,soundfile as sf
from qwen_tts import Qwen3TTSModel as Q
torch.set_num_threads(4)
T="Ein Kreuzfahrtschiff läuft voll Wasser, und an Bord sind über viertausend Menschen. Doch durch die Lautsprecher heißt es nur: Stromausfall, alles unter Kontrolle. Da ruft eine Frau die Polizei, und die ist nicht einmal an Bord, sondern an Land. Währenddessen neigt sich das Schiff immer weiter, und erst nach fast siebzig Minuten kommt der Befehl, es zu verlassen."
m=Q.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",device_map="cpu",dtype=torch.float32,attn_implementation="sdpa")
B=" Native German speaker, pure standard High German, clean dry studio recording, no audible breathing, no whisper. Speaks in long connected phrases with natural sentence melody, never choppy, stresses only the one important word of each sentence, voice falls naturally at the end of a sentence."
V={'d1':"Female, early forties, warm low alto, calm and serious documentary narrator, quietly gripping, speaks like a journalist telling a true story to one person.",
'd2':"Female, mid thirties, clear mezzo voice, engaged podcast host telling a true disaster story, conversational and lively, disbelief in her voice when officials lie, unhurried.",
'd3':"Female, fifties, mature slightly husky voice, experienced radio reporter, restrained tension, dry and precise, small pauses only for effect."}
for s in (11,12):
  torch.manual_seed(s);a=time.time();w,sr=m.generate_voice_design(text=[T]*3,instruct=[v+B for v in V.values()],language=["German"]*3,max_new_tokens=420)
  for k,x in zip(V,w):sf.write(f'{k}_{s}.wav',x,sr)
  print(s,[round(len(x)/sr,1) for x in w],round(time.time()-a),flush=True)
