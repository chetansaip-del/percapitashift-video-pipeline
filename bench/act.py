import sys,subprocess,numpy as np
f,dur=sys.argv[1],float(sys.argv[2])
raw=subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-i",f,"-t",str(dur),"-vf","fps=4,scale=160:90,format=gray","-f","rawvideo","-"],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,90,160).astype(float)
df=np.abs(np.diff(a,axis=0)).mean((1,2))
n=len(df)//4; s=np.array([df[i*4:i*4+4].mean() for i in range(n)])
act=s>5
runs=[];r=0
for v in act:
    if not v: r+=1
    else:
        if r: runs.append(r)
        r=0
if r: runs.append(r)
print(f.split('/')[-1],'secs',n,'| active secs %',round(100*act.mean()),'| calm runs (>=3s):',[x for x in runs if x>=3],'| longest calm',max(runs) if runs else 0,'| mean activity',round(s.mean(),1))
