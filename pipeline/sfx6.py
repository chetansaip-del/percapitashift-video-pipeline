import json, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
tl=json.load(open('timeline5.json')); sr=24000; T=tl['total']; N=int((T+1)*sr)
S={s['id']:s for s in tl['shots']}
def t_(x): return np.arange(int(x*sr))/sr
def place(buf,sig,at):
    i=int(at*sr)
    if i<0 or i>=len(buf): return
    j=min(len(buf),i+len(sig)); buf[i:j]+=sig[:j-i]
def lp(x,fc):
    b,a=butter(2,fc/(sr/2)); return lfilter(b,a,x)
def pluck(f,d=1.6,amp=1.0):
    t=t_(d); e=np.exp(-t*3.2)*(1-np.exp(-t*200))
    return amp*e*(np.sin(2*np.pi*f*t)+0.25*np.sin(2*np.pi*2*f*t)*np.exp(-t*5))
def pad(f,d,amp=1.0):
    t=t_(d); e=np.minimum(1,t/1.0)*np.minimum(1,(d-t)/1.2)
    return amp*e*(np.sin(2*np.pi*f*t)+0.2*np.sin(2*np.pi*f*t*1.003))
def bell(f,d=1.6,amp=1.0):
    t=t_(d); return amp*np.exp(-t*3.0)*(np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*2))
def blip(f,d=0.09,amp=1.0):
    t=t_(d); return amp*np.sin(2*np.pi*f*t)*np.exp(-t*45)
def swell(f0,f1,d,amp=1.0):
    t=t_(d); f=f0+(f1-f0)*(t/d)**1.5; ph=2*np.pi*np.cumsum(f)/sr
    e=np.sin(np.pi*t/d)**2; return amp*e*(np.sin(ph)+0.3*np.sin(2*ph))
def thud(amp=1.0):
    t=t_(0.8); f=75*np.exp(-t*5)+40; return amp*np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*5)
mus=np.zeros(N); sfx=np.zeros(N)
# music: A minor, slow arpeggio at 66 bpm, chord per section
beat=60/66
prog=[(0,[110, 164.8, 220, 261.6, 329.6]),(S['c1']['start'],[110, 164.8, 220, 277.2, 329.6]),(S['c2']['start'],[98, 146.8, 196, 246.9, 293.7]),(S['c3']['start'],[87.3, 130.8, 174.6, 220, 261.6]),(S['c4']['start'],[110, 164.8, 220, 277.2, 329.6]),(S['c5']['start'],[110, 164.8, 220, 261.6, 329.6]),(S['c6']['start'],[87.3, 130.8, 174.6, 220, 261.6])]
for i,(st,ch) in enumerate(prog):
    en=prog[i+1][0] if i+1<len(prog) else T
    place(mus,pad(ch[0]/2,en-st+1.0,0.10),st)
    k=0; t=st
    while t<en:
        place(mus,pluck(ch[(k*2)%5 if k%4 else 4-(k%5)] if False else ch[[0,2,1,3,2,4,3,1][k%8]]*1.0, 1.8, 0.07),t); k+=1; t+=beat/2
mus=lp(mus,2600)
fi=np.minimum(1,np.arange(N)/(sr*1.0)); mus*=fi
end=int(T*sr); mus[end:]=0; mus[end-int(1.5*sr):end]*=np.linspace(1,0,int(1.5*sr))
o,c1,c2,c3,c4,c5,c6=[S[k] for k in ('o','c1','c2','c3','c4','c5','c6')]
k0=S['k']
import subprocess
B='/home/claude/repos/motion-graphics/skills/sound-effects/sfx/'
def smp(rel,amp):
    raw=subprocess.run(['ffmpeg','-v','error','-i',B+rel,'-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,dtype=np.float32).astype(np.float64)*amp
for kk in ('crib','shop','class'):
    at=k0['start']+k0['marks'][kk]-0.05
    place(sfx,smp('kit/pop.ogg',0.55),at)
    place(sfx,bell({'crib':523,'shop':659,'class':784}[kk],1.2,0.12),at)
place(sfx,smp('kit/impact.ogg',0.45),k0['start']+k0['marks']['class']-0.05)
place(sfx,smp('kit/whoosh.ogg',0.35),k0['start']+0.12)
at=lambda sh,k,off=0: sh['start']+sh['marks'][k]+off
place(sfx,bell(1175,1.4,0.35),at(o,'yrs',0.05)); place(sfx,swell(200,600,0.9,0.2),at(o,'q',-0.4))
place(sfx,blip(660,0.12,0.25),c1['start']+0.7); place(sfx,blip(520,0.12,0.25),c1['start']+1.6)
place(sfx,bell(988,1.2,0.35),at(c1,'w_six',-0.05)); place(sfx,blip(740,0.1,0.25),c1['start']+2.4); place(sfx,blip(620,0.1,0.25),c1['start']+3.3)
place(sfx,blip(660,0.12,0.22),c2['start']+0.8); place(sfx,bell(880,1.2,0.35),at(c2,'w_two',-0.05)); place(sfx,blip(700,0.1,0.2),at(c2,'cozy',0.2))
for k,tt in enumerate((1.0,2.3)): place(sfx,blip(330-30*k,0.14,0.3),c3['start']+tt)
place(sfx,bell(740,1.4,0.35),at(c3,'w_one',-0.05)); place(sfx,thud(0.5),at(c3,'w_eight',-0.05))
m4=c4['marks']; rs=m4['w_six']-0.15; re_=m4['w_one']+0.4
place(sfx,swell(180,700,re_-rs,0.25),c4['start']+rs)
place(sfx,bell(1318,1.6,0.4),c4['start']+m4['w_two']+0.3)
place(sfx,bell(1175,1.4,0.35),c4['start']+m4['w_sixty']-0.05)
place(sfx,blip(660,0.12,0.22),c5['start']+1.2); place(sfx,bell(988,1.2,0.35),at(c5,'w_four',-0.05))
n0=c6['start']+c6['marks']['m0']+0.3; D=c6['marks']['w_one81']-c6['marks']['m0']-0.3
for k in range(1,28): place(sfx,blip(500+12*k,0.04,0.14),n0+(D*(1-(1-k/27)**(1/2))))
place(sfx,thud(0.5),at(c6,'q',0.0)); place(sfx,swell(200,500,0.8,0.2),at(c6,'q',-0.3))
v,vsr=sf.read('voice5.wav'); vox=np.zeros(N); vox[:len(v)]=v
sf.write('vox6.wav',vox[:end].astype(np.float32),sr)
sf.write('bed6.wav',(mus*1.0+sfx*0.8)[:end].astype(np.float32),sr)
print('ok',T)
