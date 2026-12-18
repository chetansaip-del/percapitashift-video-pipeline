import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import tl from '../public/timeline.json';
import {FlatShot1, FlatWard, FlatKorea, FlatNigeria, FlatShot7, FlatLine, Open, KoreaFall} from './Flat';
import mapData from '../public/map.json';
import tfr from '../public/tfr.json';

const C = {bg:'#0A1230', ink:'#F4F1EA', amber:'#FFA23A', blue:'#3EA8FF', yellow:'#FFD93B', grey:'#1E2A4F', dim:'#2A3763'};
const HEAD = "'Montserrat', 'Inter', sans-serif";
const BODY = "'Inter', sans-serif";
const S: Record<string, any> = Object.fromEntries((tl.shots as any[]).map(s => [s.id, s]));
const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;

const Tag: React.FC<{text:string; x?:number; y?:number; color?:string}> = ({text, x=60, y=50, color=C.ink}) => (
  <div style={{position:'absolute', left:x, top:y, fontFamily:BODY, fontWeight:700, fontSize:30, letterSpacing:4, textTransform:'uppercase',
    color, background:'rgba(8,14,40,0.62)', padding:'10px 22px', borderRadius:10}}>{text}</div>
);
const Placeholder: React.FC<{text:string; show:boolean}> = ({text, show}) => show ? (
  <div style={{position:'absolute', right:40, bottom:34, fontFamily:BODY, fontSize:22, color:'#FFD93B', background:'rgba(0,0,0,0.55)', padding:'6px 14px', borderRadius:8, border:'1px dashed #FFD93B'}}>
    STAND-IN · {text}</div>) : null;

const Ward: React.FC<{dur:number; z0:number; z1:number; filter:string; px?:number; py?:number}> = ({dur, z0, z1, filter, px=0, py=0}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur*30], [0,1], {...clamp, easing:Easing.inOut(Easing.sin)});
  const z = z0 + (z1-z0)*t;
  return (<AbsoluteFill style={{background:'#000', overflow:'hidden'}}>
    <Img src={staticFile('ward.png')} style={{width:'100%', height:'100%', objectFit:'cover', transformOrigin:'30% 30%', transform:`scale(${z}) translate(${px*t}px, ${py*t}px)`, filter}} />
    <AbsoluteFill style={{background:'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
  </AbsoluteFill>);
};

const Fade: React.FC<{dur:number; children:React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame(); const n = dur*30;
  const o = interpolate(f, [0,8,n-8,n], [0,1,1,0], clamp);
  return <AbsoluteFill style={{opacity:o}}>{children}</AbsoluteFill>;
};

const Shot1: React.FC<{ph:boolean}> = ({ph}) => { const d=S.s1.dur; return (<Fade dur={d}>
  <Ward dur={d} z0={1.0} z1={1.14} filter="saturate(0.8) brightness(0.9) hue-rotate(-6deg)"/>
  <Tag text="Illustration"/><Placeholder show={ph} text="AI clip S01: quiet ward push-in"/></Fade>);};

const Shot2: React.FC<{ph:boolean}> = ({ph}) => { const d=S.s2.dur; const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const pop = spring({frame: f-S.s2.marks.num*30, fps, config:{damping:9, mass:0.7}});
  return (<Fade dur={d}>
  <Ward dur={d} z0={1.12} z1={1.02} px={-40} filter="sepia(0.55) saturate(1.5) brightness(1.1) hue-rotate(-12deg)"/>
  <Tag text="1960" color={C.amber}/>
  <div style={{position:'absolute', right:110, top:120, textAlign:'right', transform:`scale(${pop})`, transformOrigin:'right top', opacity:pop}}>
    <div style={{fontFamily:HEAD, fontWeight:800, fontSize:300, lineHeight:1, color:C.amber, textShadow:'0 8px 40px rgba(0,0,0,0.7)'}}>4.7</div>
    <div style={{fontFamily:BODY, fontWeight:600, fontSize:40, color:C.ink, textShadow:'0 2px 20px #000'}}>children per woman</div>
  </div>
  <Placeholder show={ph} text="AI clip S02: full 1960 ward, warm light"/></Fade>);};

const Shot3: React.FC<{ph:boolean}> = ({ph}) => { const d=S.s3.dur; const f=useCurrentFrame();
  const t0 = 0.5*30, t1 = 2.6*30; const p = interpolate(f,[t0,t1],[0,1],{...clamp, easing:Easing.out(Easing.cubic)});
  const steps = 25; const k = Math.floor(p*steps); // 4.7 down to 2.2 in 0.1 steps
  const val = p>=1 ? '2.19' : (4.7 - 0.1*k).toFixed(1);
  const col = p>=1 ? C.blue : C.ink;
  return (<Fade dur={d}>
  <Ward dur={d} z0={1.05} z1={1.0} filter="saturate(0.75) brightness(0.85) hue-rotate(-8deg)"/>
  <Tag text="2024" color={C.blue}/>
  <div style={{position:'absolute', right:110, top:120, textAlign:'right'}}>
    <div style={{fontFamily:HEAD, fontWeight:800, fontSize:300, lineHeight:1, color:col, textShadow:'0 8px 40px rgba(0,0,0,0.7)'}}>{val}</div>
    <div style={{fontFamily:BODY, fontWeight:600, fontSize:40, color:C.ink, textShadow:'0 2px 20px #000'}}>children per woman</div>
  </div>
  <Placeholder show={ph} text="AI clip S03: nurse looks up"/></Fade>);};


const COLS=10, ROWS=5, TOTAL=COLS*ROWS, KEEP=Math.round(TOTAL*2.19/4.7);
const order = Array.from({length:TOTAL},(_,i)=>i).map(i=>({i, k:(i*37+11)%TOTAL})).sort((a,b)=>a.k-b.k).map(o=>o.i); // fixed pseudo-random
const Crib: React.FC<{x:number;y:number;w:number;baby:number;bob:number;warm:boolean}> = ({x,y,w,baby,bob,warm}) => {
  const h=w*0.7; const c = warm? '#FFB866':'#7FB9E8';
  return (<g transform={`translate(${x},${y})`}>
    <rect x={0} y={h*0.25} width={w} height={h*0.6} rx={8} fill="none" stroke={c} strokeWidth={4} opacity={0.9}/>
    {[0.2,0.4,0.6,0.8].map(q=><line key={q} x1={w*q} y1={h*0.25} x2={w*q} y2={h*0.85} stroke={c} strokeWidth={2} opacity={0.5}/>)}
    <g opacity={baby} transform={`translate(0,${-bob*3}) scale(${0.75+0.25*baby})`} style={{transformOrigin:`${w/2}px ${h*0.6}px`}}>
      <ellipse cx={w*0.60} cy={h*0.60} rx={w*0.27} ry={h*0.15} fill="#F5E9DA"/>
      <circle cx={w*0.27} cy={h*0.57} r={h*0.13} fill="#F2C9A5"/>
      <path d={`M${w*0.22} ${h*0.57} q${w*0.03} ${h*0.03} ${w*0.06} 0`} stroke="#8A5A44" strokeWidth={2} fill="none"/>
    </g></g>);
};
const CribScene: React.FC = () => { const f=useCurrentFrame(); const t=f/30;
  const s2=S.s2, s3=S.s3; const off = s3.start - s2.start; // seconds into scene when 2024 part starts
  const cw=150, gx=(1920-COLS*cw)/(COLS+1), top=330, gy=118;
  const fillT0=0.4, fillT1=3.0;   // fill during "rooms like this were full"
  const emptyT0=off+0.5, emptyT1=off+2.6;   // empty during the count-down
  const warmMix = interpolate(t,[off,off+2.6],[1,0],clamp);
  const bg = `rgb(${Math.round(10+warmMix*40)},${Math.round(18+warmMix*14)},${Math.round(48+warmMix*(-4))})`;
  const rank: number[] = []; order.forEach((idx,r)=>rank[idx]=r);
  const pop = spring({frame: f-s2.marks.num*30, fps:30, config:{damping:9, mass:0.7}});
  const in2024 = t>=off;
  // counter for 2024 part
  const p = interpolate(t,[emptyT0,emptyT1],[0,1],{...clamp, easing:Easing.out(Easing.cubic)});
  const kk = Math.floor(p*25); const val = p>=1 ? '2.19' : (4.7-0.1*kk).toFixed(1);
  const alive = TOTAL - Math.min(TOTAL-KEEP, Math.floor(p*(TOTAL-KEEP+1.2)));
  return (<AbsoluteFill style={{background:bg}}>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 40%, rgba(255,170,80,${0.28*warmMix}) 0%, rgba(0,0,0,0) 65%)`}}/>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      {Array.from({length:TOTAL},(_,i)=>{ const r=Math.floor(i/COLS), c=i%COLS;
        const fillRank = (i*53+7)%TOTAL; const appear = interpolate(t,[fillT0+fillRank/TOTAL*(fillT1-fillT0), fillT0+fillRank/TOTAL*(fillT1-fillT0)+0.35],[0,1],clamp);
        const gone = Math.max(0,Math.min(1,(p*(TOTAL-KEEP+1.2) - rank[i])/1.2));
        const keep = rank[i] >= (TOTAL-KEEP) ? 0 : 1; // first TOTAL-KEEP in order leave
        const baby = appear*(1-keep*gone);
        const cribAppear = interpolate(t,[0.0,0.6],[0,1],clamp);
        return <g key={i} opacity={cribAppear}><Crib x={gx+c*(cw+gx)} y={top+r*gy} w={cw} baby={baby} bob={Math.sin(t*2+i)*0.5+0.5} warm={warmMix>0.5}/></g>; })}
    </svg>
    <Tag text={in2024 ? '2024' : '1960'} color={in2024? C.blue: C.amber}/>
    <div style={{position:'absolute', left:60, right:60, top:60, textAlign:'center', fontFamily:BODY, fontWeight:600, fontSize:34, color:'#D6DCF2', letterSpacing:2}}>
      Each baby stands for the same share of births, scaled to the world average</div>
    {!in2024 && <div style={{position:'absolute', left:0, right:0, top:110, textAlign:'center', transform:`scale(${pop})`, opacity:pop}}>
      <span style={{fontFamily:HEAD, fontWeight:800, fontSize:170, color:C.amber, textShadow:'0 6px 30px rgba(0,0,0,0.6)'}}>4.7</span>
      <span style={{fontFamily:BODY, fontWeight:600, fontSize:40, color:C.ink}}> children per woman</span></div>}
    {in2024 && <div style={{position:'absolute', left:0, right:0, top:110, textAlign:'center'}}>
      <span style={{fontFamily:HEAD, fontWeight:800, fontSize:170, color: p>=1? C.blue: C.ink, textShadow:'0 6px 30px rgba(0,0,0,0.6)'}}>{val}</span>
      <span style={{fontFamily:BODY, fontWeight:600, fontSize:40, color:C.ink}}> children per woman</span></div>}
    <div style={{position:'absolute', left:0, right:0, bottom:50, textAlign:'center', fontFamily:BODY, fontSize:30, color:'#9FB0DD'}}>
      Illustration: {in2024? `${alive} of ${TOTAL} cribs still occupied (2.19 ÷ 4.7 ≈ ${(2.19/4.7*100).toFixed(0)}%)` : `${TOTAL} cribs, all occupied`}</div>
  </AbsoluteFill>); };

const Stars = React.memo(() => { const pts = Array.from({length:90},(_,i)=>({x:(i*937)%1920, y:(i*541)%1080, r:1+(i%3)*0.7, o:0.25+((i*13)%10)/20}));
  return <svg width={1920} height={1080} style={{position:'absolute'}}>{pts.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#fff" opacity={p.o}/>)}</svg>; });

const Shot4: React.FC = () => { const d=S.s4.dur; const f=useCurrentFrame();
  const draw = interpolate(f,[0.6*30, 3.2*30],[0,1],{...clamp, easing:Easing.inOut(Easing.cubic)});
  const lab = interpolate(f,[3.0*30,3.6*30],[0,1],clamp);
  const sub = interpolate(f,[S.s4.marks.sub*30,(S.s4.marks.sub+0.6)*30],[0,1],clamp);
  const glow = 0.75 + 0.25*Math.sin(f/9);
  return (<Fade dur={d}>
  <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 60%, #14245A 0%, ${C.bg} 70%)`}}/>
  <Stars/>
  <svg width={1920} height={1080} style={{position:'absolute'}}>
    <defs><filter id="g"><feGaussianBlur stdDeviation="9"/></filter><clipPath id="c"><rect x={0} y={0} width={1920*draw} height={1080}/></clipPath></defs>
    <g clipPath="url(#c)">
      <line x1={0} y1={600} x2={1920} y2={600} stroke={C.yellow} strokeWidth={14} strokeDasharray="38 26" filter="url(#g)" opacity={0.7*glow}/>
      <line x1={0} y1={600} x2={1920} y2={600} stroke={C.yellow} strokeWidth={7} strokeDasharray="38 26"/>
    </g>
  </svg>
  <div style={{position:'absolute', left:0, right:0, top:250, textAlign:'center', opacity:lab, transform:`translateY(${(1-lab)*20}px)`}}>
    <div style={{fontFamily:HEAD, fontWeight:800, fontSize:300, lineHeight:1, color:C.yellow, textShadow:'0 0 60px rgba(255,217,59,0.55)'}}>2.1</div>
  </div>
  <div style={{position:'absolute', left:0, right:0, top:650, textAlign:'center', opacity:sub}}>
    <div style={{fontFamily:BODY, fontWeight:600, fontSize:46, color:C.ink}}>replacement level</div>
    <div style={{fontFamily:BODY, fontWeight:400, fontSize:34, color:'#B9C2E0', marginTop:10}}>children per woman that keep a population steady</div>
  </div></Fade>);};

const Shot5: React.FC = () => { const d=S.s5.dur; const f=useCurrentFrame();
  const names = Object.keys(tfr as any);
  const lonOrder = (mapData as any[]).map((m,i)=>i);
  // reveal order: by x centroid proxy (parse first coordinate of path)
  const cx = (dstr:string) => { const m = dstr.match(/M(-?[\d.]+)/); return m? parseFloat(m[1]) : 0; };
  const rows = (mapData as any[]).map(m => ({name:m.name, d:m.d, v:(tfr as any)[m.name], x:cx(m.d)}));
  const inList = rows.filter(r=>r.v!==undefined).sort((a,b)=>a.x-b.x);
  const start = 0.4*30, span = (S.s5.marks.num+0.2-0.4)*30;
  const rank: Record<string, number> = {}; inList.forEach((r,i)=>rank[r.name]=i);
  const n = inList.length;
  const shown = Math.max(0, Math.min(n, Math.floor((f-start)/span*n)));
  let below = 0; inList.forEach((r,i)=>{ if(i<shown && r.v<2.1) below++; });
  const hdr = interpolate(f,[0,15],[0,1],clamp);
  return (<Fade dur={d}>
  <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 55%, #10205A 0%, ${C.bg} 75%)`}}/>
  <svg width={1920} height={1080} style={{position:'absolute'}}>
    {rows.map(r => { const lit = r.v!==undefined && rank[r.name] < shown; const fl = lit && shown<n && (shown-1-rank[r.name])<5; const c = fl ? '#FFFFFF' : lit ? (r.v<2.1 ? C.blue : C.amber) : (r.v!==undefined ? C.dim : '#18224A');
      return <path key={r.name} d={r.d} fill={c} stroke={C.bg} strokeWidth={0.8} />; })}
  </svg>
  <div style={{position:'absolute', left:70, bottom:60, opacity:hdr}}>
    <div style={{fontFamily:HEAD, fontWeight:800, fontSize:150, lineHeight:1, color:C.blue, textShadow:'0 4px 30px rgba(0,0,0,0.8)'}}>{below}<span style={{fontSize:70, color:C.ink}}> of 160</span></div>
    <div style={{fontFamily:BODY, fontWeight:600, fontSize:36, color:C.ink, textShadow:'0 2px 14px #000'}}>countries below 2.1 children per woman</div>
  </div>
  <div style={{position:'absolute', right:60, bottom:60, fontFamily:BODY, fontSize:36, color:C.ink, textShadow:'0 2px 10px #000'}}>
    <span style={{color:C.blue}}>■</span> below 2.1 &nbsp; <span style={{color:C.amber}}>■</span> 2.1 or above</div>
  </Fade>);};

const Pictogram: React.FC<{value:number; color:string; reveal:number}> = ({value, color, reveal}) => {
  const n = Math.ceil(value); const items = [] as React.ReactNode[];
  for (let i=0;i<n;i++){ const frac = Math.min(1, value - i); const op = interpolate(reveal,[i*0.12,i*0.12+0.2],[0,1],clamp);
    items.push(<div key={i} style={{width:150, height:150, margin:"0 12px", position:'relative', opacity:op, transform:`scale(${0.6+0.4*op})`}}>
      <svg width={150} height={150} viewBox="0 0 120 120"><circle cx={60} cy={34} r={22} fill="#35406B"/><path d="M20 112 Q20 62 60 62 Q100 62 100 112 Z" fill="#35406B"/>
      <defs><clipPath id={`c${i}${color}`}><rect x={0} y={0} width={120*frac} height={120}/></clipPath></defs>
      <g clipPath={`url(#c${i}${color})`}><circle cx={60} cy={34} r={22} fill={color}/><path d="M20 112 Q20 62 60 62 Q100 62 100 112 Z" fill={color}/></g></svg></div>); }
  return <div style={{display:'flex', justifyContent:'center'}}>{items}</div>;
};
const Shot6: React.FC<{id:'s6a'|'s6b'; ph:boolean}> = ({id, ph}) => { const s=S[id]; const f=useCurrentFrame();
  const a = id==='s6a';
  const num = a ? '0.75' : '4.4'; const col = a ? C.blue : C.amber; const country = a ? 'South Korea' : 'Nigeria';
  const bg = a ? 'linear-gradient(180deg,#2B2760 0%,#121A44 55%,#0A1230 100%)' : 'linear-gradient(180deg,#F2A04B 0%,#B35A2A 55%,#3A1E22 100%)';
  const rv = interpolate(f,[0.5*30, 2.2*30],[0,10],clamp);
  const pop = interpolate(f,[0.7*30,1.1*30],[0,1],clamp);
  return (<Fade dur={s.dur}>
  <AbsoluteFill style={{background:bg}}/>
  <div style={{position:'absolute', left:0, right:0, top:150, textAlign:'center', fontFamily:BODY, fontWeight:700, fontSize:58, color:C.ink, letterSpacing:6, textTransform:'uppercase'}}>{country}</div>
  <div style={{position:'absolute', left:0, right:0, top:240, textAlign:'center', opacity:pop, transform:`scale(${0.85+0.15*pop})`}}>
    <span style={{fontFamily:HEAD, fontWeight:800, fontSize:300, lineHeight:1, color:col, textShadow:'0 8px 50px rgba(0,0,0,0.5)'}}>{num}</span></div>
  <div style={{position:'absolute', left:0, right:0, top:620}}><Pictogram value={parseFloat(num)} color={col} reveal={rv/10}/></div>
  <div style={{position:'absolute', left:0, right:0, top:790, textAlign:'center', fontFamily:BODY, fontWeight:600, fontSize:40, color:C.ink}}>children per woman, 2024</div>
  <Tag text="Illustration"/>
  <Placeholder show={ph} text={a?'AI clip S06a: lone child on swing at dusk':'AI clip S06b: busy school courtyard'}/></Fade>);};

const Shot7: React.FC<{ph:boolean}> = ({ph}) => { const d=S.s7.dur; const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const tp = spring({frame:f-0.6*30, fps, config:{damping:12}});
  const sub = interpolate(f,[2.6*30,3.2*30],[0,1],clamp);
  return (<Fade dur={d}>
  <Ward dur={d} z0={1.3} z1={1.0} filter="saturate(0.8) brightness(0.8) hue-rotate(-8deg)"/>
  <AbsoluteFill style={{background:'linear-gradient(180deg, rgba(8,14,40,0.88) 0%, rgba(8,14,40,0.4) 35%, rgba(0,0,0,0) 55%)'}}/>
  <div style={{position:'absolute', left:0, right:0, top:90, textAlign:'center', transform:`scale(${0.9+0.1*tp})`, opacity:tp}}>
    <div style={{fontFamily:HEAD, fontWeight:800, fontSize:150, letterSpacing:6, color:C.ink, textShadow:'0 6px 40px rgba(0,0,0,0.8)'}}>THE BABY <span style={{color:C.yellow}}>BUST</span></div></div>
  <div style={{position:'absolute', left:0, right:0, top:290, textAlign:'center', opacity:sub, fontFamily:BODY, fontWeight:500, fontSize:44, color:'#D6DCF2'}}>Births per woman, 1960 to today</div>
  <Tag text="Illustration"/><Placeholder show={ph} text="AI clip S07: pull-back to wide ward"/></Fade>);};

export const Video: React.FC<{placeholders:boolean}> = ({placeholders}) => {
  const seq = (id:string, node:React.ReactNode, extra=0) => <Sequence key={id} from={Math.round(S[id].start*30)} durationInFrames={Math.round((S[id].dur+extra)*30)}>{node}</Sequence>;
  return (<AbsoluteFill style={{background:'#000'}}>
    {seq('open', <Open/>)}
    {seq('s2', <FlatWard/>, S.s3.dur)}
    {seq('s4', <FlatLine/>)}
    {seq('s5', <Shot5/>)}
    {seq('kf', <KoreaFall/>)}
    {seq('s7', <FlatShot7/>)}
  </AbsoluteFill>);
};
