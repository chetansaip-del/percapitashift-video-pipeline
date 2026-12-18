import json, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
# shot: (min seconds, [(text, mark, gap_before)])
SH = [
 ("a", 5.0, [("Here is the race to the line.",None,0),("The year is nineteen sixty.","yr",0.25)]),
 ("b", 8.0, [("Five countries start far behind.",None,0),("Nigeria, at six point four.","ng",0.2),("South Korea, at six.","kr",0.2),("India, at five point nine.","in",0.2)]),
 ("c", 4.0, [("Six rich countries start closer.","six0",0)]),
 ("d", 2.6, [("Now the clock runs.","go",0)]),
 ("e", 11.0, [("Germany crosses first, in nineteen seventy.","de",0),("Canada,","ca",0.3),("the U.K.,","uk",0.15),("Japan,","jp",0.15),("France,","fr",0.15),("and Italy,","it",0.15),("follow, one by one.",None,0.15)]),
 ("f", 5.0, [("By nineteen seventy-six, six countries are under the line.","six",0)]),
 ("g", 9.0, [("Look back at the rest.",None,0),("Nigeria,","ng2",0.3),("India,","in2",0.12),("Brazil,","br2",0.12),("South Korea,","kr2",0.12),("China.","cn2",0.12),("All still above it.","above",0.35)]),
 ("h", 3.6, [("Who crosses next?","q",0)]),
]
sr=24000; t=0; out=[]; chunks=[]
for sid,mn,segs in SH:
    lead=0.5 if sid=="zz" else 0.25
    pieces=[]; marks={}; pos=lead
    for si,(txt,mark,gap) in enumerate(segs):
        a,_=k.create(txt,voice="am_michael",speed=1.04,lang="en-us")
        pos+=gap
        if mark: marks[mark]=round(pos,3)
        marks[f"m{si}"]=round(pos,3); marks[f"d{si}"]=round(len(a)/sr,3)
        pieces.append((pos,a)); pos+=len(a)/sr
    vend=pos; dur=max(mn, vend+0.35)
    buf=np.zeros(int(dur*sr)+sr,dtype=np.float32)
    for p,a in pieces: i=int(p*sr); buf[i:i+len(a)]+=a
    buf=buf[:int(dur*sr)]
    out.append(dict(texts=[x[0] for x in segs],id=sid,start=round(t,3),dur=round(dur,3),voice_start=round(t+lead,3),voice_dur=round(vend-lead,3),marks=marks))
    chunks.append(buf); t+=dur
sf.write("voice6.wav",np.concatenate(chunks),sr)
json.dump(dict(sr=sr,total=round(t,3),shots=out),open("timeline6.json","w"),indent=1)
for s in out: print(s["id"],s["start"],s["dur"],s["marks"])
print("total",round(t,2))
