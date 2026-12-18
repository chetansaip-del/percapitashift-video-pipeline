import json, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
tl=json.load(open('timeline6.json')); sr=24000; T=tl['total']; N=int((T+1)*sr)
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
A=[110, 164.8, 220, 261.6, 329.6]; F=[87.3, 130.8, 174.6, 220, 261.6]; C=[130.8, 196, 261.6, 329.6, 392]; G=[98, 146.8, 196, 246.9, 293.7]
prog=[(S['a']['start'],A),(S['b']['start'],A),(S['c']['start'],F),(S['d']['start'],A),(S['e']['start'],C),(S['f']['start'],G),(S['g']['start'],F),(S['h']['start'],A)]
for i,(st,ch) in enumerate(prog):
    en=prog[i+1][0] if i+1<len(prog) else T
    place(mus,pad(ch[0]/2,en-st+1.0,0.10),st)
    k=0; t=st
    while t<en:
        place(mus,pluck(ch[(k*2)%5 if k%4 else 4-(k%5)] if False else ch[[0,2,1,3,2,4,3,1][k%8]]*1.0, 1.8, 0.07),t); k+=1; t+=beat/2
mus=lp(mus,2600)
fi=np.minimum(1,np.arange(N)/(sr*1.0)); mus*=fi
end=int(T*sr); mus[end:]=0; mus[end-int(1.5*sr):end]*=np.linspace(1,0,int(1.5*sr))
import subprocess
B='/home/claude/repos/motion-graphics/skills/sound-effects/sfx/'
def smp(rel,amp):
    raw=subprocess.run(['ffmpeg','-v','error','-i',B+rel,'-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,dtype=np.float32).astype(np.float64)*amp
def M(i,m): return S[i]['start']+S[i]['marks'][m]
for n,(i,m) in enumerate([('a','m0')]): place(sfx,smp('kit/whoosh.ogg',0.25),M('a','m0')+0.1)
for ii in range(11): place(sfx,smp('kit/pop.ogg',0.30),0.3+ii*0.12)
for m in ('ng','kr','in'): place(sfx,smp('kit/pop.ogg',0.5),M('b',m)); place(sfx,bell(392,1.0,0.10),M('b',m))
place(sfx,smp('kit/pop.ogg',0.5),M('c','six0'))
place(sfx,swell(180,420,S['d']['marks']['go']-0.0,0.18),S['d']['start'])
place(sfx,smp('kit/whoosh.ogg',0.45),M('d','go')); place(sfx,smp('kit/impact.ogg',0.4),M('d','go'))
scale=[523,587,659,784,880,1047]
for n,(i,m) in enumerate([('e','de'),('e','ca'),('e','uk'),('e','jp'),('e','fr'),('e','it')]):
    place(sfx,smp('kit/pop.ogg',0.55),M(i,m)); place(sfx,bell(scale[n],1.4,0.22),M(i,m))
place(sfx,swell(200,300,2.5,0.12),S['f']['start'])
place(sfx,smp('kit/impact.ogg',0.5),M('g','above')); place(sfx,smp('kit/pop.ogg',0.4),M('h','q'))
v,vsr=sf.read('voice6.wav'); vox=np.zeros(N); vox[:len(v)]=v
sf.write('vox_m2.wav',vox[:end].astype(np.float32),sr)
sf.write('bed_m2.wav',(mus*1.0+sfx*0.8)[:end].astype(np.float32),sr)
print('ok',T)
