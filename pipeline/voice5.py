import json, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
# shot: (min seconds, [(text, mark, gap_before)])
SH = [
 ("k", 4.6, [("Seoul, today.",None,0),("Cribs sit empty.","crib",0.18),("Shops close.","shop",0.18),("Classrooms go quiet.","class",0.18)]),
 ("o", 6.0, [("One family. One dinner table.",None,0),("Sixty-four years apart.","yrs",0.25),("Where did the children go?","q",0.35)]),
 ("c1", 6.2, [("Seoul, nineteen sixty.",None,0),("The average woman has six children.","n6",0.2),("So dinner is loud.","loud",0.25)]),
 ("c2", 4.6, [("By nineteen eighty-three, the average is two.","n2",0),("Dinner is cozy.","cozy",0.25)]),
 ("c3", 7.2, [("Today, the average is less than one.","n1",0),("Dinner is quiet.","quiet",0.3),("Eight times fewer children.","x8",0.3)]),
 ("c4", 6.4, [("Here is that fall.",None,0),("Six. Two. Less than one.","nums",0.2),("In just sixty-four years.","yrs",0.25)]),
 ("c5", 6.0, [("Meanwhile, in Nigeria, it is still more than four.","ng",0),("Same planet. Same year.","same",0.3)]),
 ("c6", 6.5, [("Korea is one of eighty-one countries already below the line.","e81",0),("Who else is falling, and how fast?","q",0.3)]),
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
sf.write("voice5.wav",np.concatenate(chunks),sr)
json.dump(dict(sr=sr,total=round(t,3),shots=out),open("timeline5.json","w"),indent=1)
for s in out: print(s["id"],s["start"],s["dur"],s["marks"])
print("total",round(t,2))
