import json, os, soundfile as sf, numpy as np
from scipy.signal import resample_poly
from pocketsphinx import Decoder, get_model_path
a,sr=sf.read("voice4.wav"); a=resample_poly(a,2,3)
pcm=(np.clip(a,-1,1)*32767).astype("int16").tobytes()
mp=get_model_path(); d=Decoder(hmm=os.path.join(mp,"en-us","en-us"),lm=os.path.join(mp,"en-us","en-us.lm.bin"),dict=os.path.join(mp,"en-us","cmudict-en-us.dict"),loglevel="FATAL")
d.start_utt(); d.process_raw(pcm,False,True); d.end_utt()
W=[(s.word.split("(")[0],s.start_frame/100,s.end_frame/100) for s in d.seg() if s.word not in("<s>","</s>","<sil>","[NOISE]")]
json.dump(W,open("words4.json","w"))
tl=json.load(open("timeline4.json")); S={s["id"]:s for s in tl["shots"]}
# anchors: shot -> list of (key, accepted words, use 'start'|'end'); sequential within shot
A={"c1":[("six",["six","sex","sick"],"start")],
   "c2":[("two",["to","two","too"],"start")],
   "c3":[("one",["one","won"],"start"),("eight",["eight","ate"],"start")],
   "c4":[("six",["six","sex"],"start"),("two",["to","two","too"],"start"),("one",["one","won"],"start"),("sixty",["sixty"],"start")],
   "c5":[("four",["four","for"],"start")],
   "c6":[("eighty",["eighty"],"start"),("one81",["one","won"],"end")]}
for sid,lst in A.items():
    s=S[sid]; lo=s["start"]+s["voice_start"]-s["start"]-0.05; hi=s["start"]+s["dur"]; i0=0
    cand=[w for w in W if lo<=w[1]<hi]
    pos=0
    for key,acc,edge in lst:
        for j in range(pos,len(cand)):
            if cand[j][0] in acc:
                t=(cand[j][1] if edge=="start" else cand[j][2])-s["start"]
                s["marks"]["w_"+key]=round(t,3); pos=j+1; print(sid,key,round(t,2),cand[j]); break
        else: print("MISSING",sid,key)
json.dump(tl,open("timeline4.json","w"),indent=1)
