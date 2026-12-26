import torch,time,soundfile as sf,sys
from qwen_tts import Qwen3TTSModel as Q
torch.set_num_threads(4)
m=Q.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.float32,attn_implementation="sdpa")
R=__import__("os").path.dirname(__import__("os").path.abspath(__file__))+"/../runde3/stimme_3_referenz"
T=["In dem Wrack schwebt eine Hand. Der Taucher Nico van Heerden hält sie für die eines Toten. Drei Leichen hat sein Team schon geborgen. Über Funk meldet er eine Leiche. Dann greift er nach der Hand. Und die Hand greift zu.",
"„Er lebt! Er lebt!“ Der Mann im Wrack heißt Harrison Okene, er ist der Schiffskoch. Seit sechzig Stunden sitzt er in einer Luftblase, dreißig Meter tief. Einmal war das Licht schon da, und verschwand wieder.",
"Diesmal streckt er nur die Hand aus, ganz vorsichtig. Er will den Taucher nicht erschrecken. Dann taucht vor ihm ein Helm auf. Ein Gesicht. Harrison weint. Er ist gefunden. Aber wenn er jetzt nach oben schwimmt, stirbt er."]
p=m.create_voice_clone_prompt(ref_audio=R+".wav",ref_text=open(R+".txt").read().strip())
for s in (1,2,3):
    torch.manual_seed(s);a=time.time()
    w,sr=m.generate_voice_clone(text=T,language=["German"]*3,voice_clone_prompt=p*3 if isinstance(p,list) else p)
    for i,x in enumerate(w):sf.write(f"t{i}_{s}.wav",x,sr)
    print(s,[round(len(x)/sr,1) for x in w],round(time.time()-a),flush=True)
