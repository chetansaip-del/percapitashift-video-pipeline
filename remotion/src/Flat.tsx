import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, interpolateColors, spring, staticFile, useCurrentFrame} from 'remotion';
import tl from '../public/timeline.json';
import ser from '../public/series.json';

const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
export const HEAD = "'Montserrat', 'Inter', sans-serif";
export const BODY = "'Inter', sans-serif";
export const C = {bg:'#0A1230', ink:'#F4F1EA', amber:'#FFA23A', blue:'#3EA8FF', yellow:'#FFD93B'};
const S: Record<string, any> = Object.fromEntries((tl.shots as any[]).map(s => [s.id, s]));
export const SKIN = ['#F2C9A5','#D9A07A','#A8714E','#7A4B33'];

export const Tag: React.FC<{text:string; color?:string; bottom?:boolean}> = ({text, color=C.ink, bottom}) => (
  <div style={{position:'absolute', left:60, ...(bottom?{bottom:40}:{top:50}), fontFamily:BODY, fontWeight:700, fontSize:30, letterSpacing:4, textTransform:'uppercase',
    color, background:'rgba(8,14,40,0.62)', padding:'10px 22px', borderRadius:10}}>{text}</div>);

export const Fade: React.FC<{dur:number; children:React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame(); const n = dur*30;
  return <AbsoluteFill style={{opacity: interpolate(f,[0,4,n-4,n],[0,1,1,0],clamp)}}>{children}</AbsoluteFill>; };

const pal = (mix:number) => ({
  wallTop: interpolateColors(mix,[0,1],['#070E30','#5C3A4C']), wallBot: interpolateColors(mix,[0,1],['#1B2F78','#E39A5E']),
  floorTop: interpolateColors(mix,[0,1],['#122056','#8A5648']), floorBot: interpolateColors(mix,[0,1],['#050A22','#2E1A20']),
  tub: interpolateColors(mix,[0,1],['#D3EBFF','#FFF4E2']), tubStroke: interpolateColors(mix,[0,1],['#6FB6F0','#E9A768']),
  mattress: interpolateColors(mix,[0,1],['#5F86C8','#E9B07A']), metal: interpolateColors(mix,[0,1],['#7B93D0','#C98558']),
  swaddle: interpolateColors(mix,[0,1],['#EEF5FF','#FFF8EC']), swShade: interpolateColors(mix,[0,1],['#AFC3E6','#E8CBA6']),
  sky: interpolateColors(mix,[0,1],['#070C2B','#FFE2AE']), cap: interpolateColors(mix,[0,1],['#8FB8F0','#F2A99B']),
  skin: '#F2C9A5'});

const Bassinet: React.FC<{x:number;y:number;s:number;baby:number;p:any;bob?:number}> = ({x,y,s,baby,p,bob=0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={85} cy={138} rx={92} ry={12} fill="#000" opacity={0.42}/>
    <ellipse cx={85} cy={134} rx={70} ry={6} fill={p.tubStroke} opacity={0.18}/>
    {/* frame legs + cross brace + wheels */}
    <path d="M34 66 L26 126 M136 66 L144 126" stroke="url(#metalG)" strokeWidth={8} strokeLinecap="round"/>
    <path d="M18 120 H152" stroke="url(#metalG)" strokeWidth={7} strokeLinecap="round"/>
    <path d="M30 100 H140" stroke="url(#metalG)" strokeWidth={4} strokeLinecap="round" opacity={0.7}/>
    {[24,146].map(cx=><g key={cx}><circle cx={cx} cy={132} r={10} fill="#1A2036"/><circle cx={cx} cy={132} r={5} fill="#5D6A96"/><circle cx={cx-3} cy={128} r={3} fill="#fff" opacity={0.4}/></g>)}
    {/* tub body */}
    <path d="M-2 18 Q-2 0 22 0 H148 Q172 0 172 18 L160 62 Q157 72 146 72 H24 Q13 72 10 62 Z" fill="url(#tubG)" stroke={p.tubStroke} strokeWidth={3.5}/>
    <path d="M10 22 Q85 34 160 22" stroke="#fff" strokeWidth={2} fill="none" opacity={0.35}/>
    <path d="M16 9 H154" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" opacity={0.7}/>
    <path d="M150 12 L160 58" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.18}/>
    {/* mattress + blanket */}
    <path d="M14 50 Q85 66 156 50 L158 62 Q156 72 146 72 H24 Q14 72 12 62 Z" fill="url(#mattG)"/>
    <g opacity={0.75}>{[40,70,100,130].map(x0=><path key={x0} d={`M${x0} 56 Q${x0+3} 64 ${x0-2} 70`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.28}/>)}</g>
    {/* name card */}
    <g transform="translate(70,22)"><rect width={32} height={22} rx={3} fill="#FFFFFF" opacity={0.85}/><path d="M5 8 H27 M5 14 H20" stroke="#8A96C0" strokeWidth={2} strokeLinecap="round"/></g>
    {baby>0.01 && <g opacity={baby} transform={`translate(0,${-bob*1.5}) translate(98,40) scale(${(0.72+0.28*baby)*(1+0.012*bob)}) translate(-98,-40)`}>
      <ellipse cx={106} cy={42} rx={56} ry={22} fill="url(#swG)"/>
      <path d="M66 32 Q104 50 144 30 M70 44 Q108 60 146 42" stroke={p.swShade} strokeWidth={2.4} fill="none" opacity={0.8} strokeLinecap="round"/>
      <path d="M92 24 Q104 38 90 56" stroke={p.swShade} strokeWidth={2} fill="none" opacity={0.6}/>
      <circle cx={46} cy={36} r={21} fill="url(#skinG)"/>
      <path d="M25 33 Q27 12 47 12 Q66 12 68 31 Q46 22 25 33 Z" fill={p.cap}/>
      <path d="M30 22 q16 -9 32 0" stroke="#fff" strokeWidth={2} fill="none" opacity={0.5}/>
      <path d="M36 38 q5 4 10 0 M49 38 q5 4 10 0" stroke="#5B3326" strokeWidth={2} fill="none" strokeLinecap="round"/>
      <path d="M36 37 l-2 -2 M59 37 l2 -2" stroke="#5B3326" strokeWidth={1.2}/>
      <circle cx={36} cy={46} r={4.5} fill="#F08A7C" opacity={0.5}/><circle cx={58} cy={46} r={4.5} fill="#F08A7C" opacity={0.5}/>
      <path d="M43 46 q4 4 8 0" stroke="#B5604F" strokeWidth={1.8} fill="none" strokeLinecap="round"/>
      <circle cx={68} cy={50} r={7} fill="url(#skinG)"/>
      <path d="M64 48 l3 4 M68 46 l2 5" stroke="#C48A66" strokeWidth={1}/>
    </g>}
  </g>);

const Nurse: React.FC<{x:number;y:number;s:number;holding?:boolean;sway?:number;eyes?:number;stride?:number}> = ({x,y,s,holding=false,sway=0,eyes=1,stride=0}) => {
  const arm = (side:number) => { const a = holding ? 0 : stride*0.6*(side); return a; };
  return (
  <g transform={`translate(${x},${y}) scale(${s*0.74}) rotate(${sway} 0 0)`}>
    <ellipse cx={0} cy={6} rx={118} ry={16} fill="#000" opacity={0.45}/>
    {/* legs */}
    {[-1,1].map(sd=>(<g key={sd} transform={`rotate(${stride*sd*0.5} ${sd*24} -262)`}>
      <path d={`M${sd*24-22} -262 L${sd*24+22} -262 L${sd*24+16} -22 L${sd*24-16} -22 Z`} fill="url(#navyG)"/>
      <path d={`M${sd*24+8} -262 L${sd*24+22} -262 L${sd*24+16} -22 L${sd*24+4} -22 Z`} fill="#1B2350" opacity={0.45}/>
      <path d={`M${sd*24-16} -22 H${sd*24+16} L${sd*24+30} -2 Q${sd*24+34} 8 ${sd*24+20} 8 H${sd*24-22} Q${sd*24-30} 8 ${sd*24-24} -4 Z`} fill="#F2EEE8"/>
      <path d={`M${sd*24-26} 6 H${sd*24+28}`} stroke="#B9B1A6" strokeWidth={4} strokeLinecap="round"/>
    </g>))}
    {/* torso */}
    <path d="M-62 -432 C-66 -396 -50 -362 -43 -324 C-41 -296 -57 -278 -58 -246 L58 -246 C57 -278 41 -296 43 -324 C50 -362 66 -396 62 -432 C40 -450 -40 -450 -62 -432 Z" fill="url(#coralG)"/>
    <path d="M30 -440 C60 -404 44 -362 40 -324 C38 -296 54 -278 56 -246 L58 -246 C57 -278 41 -296 43 -324 C50 -362 66 -396 62 -432 Z" fill="#B53C32" opacity={0.5}/>
    <path d="M-56 -300 Q-30 -292 0 -296 Q30 -292 56 -300" stroke="#A8362D" strokeWidth={2.4} fill="none" opacity={0.45}/>
    <path d="M-34 -400 Q-26 -350 -36 -300 M18 -392 Q24 -350 16 -300" stroke="#C7463A" strokeWidth={3} fill="none" opacity={0.35}/>
    <path d="M-58 -246 H58" stroke="#FFB0A2" strokeWidth={3} opacity={0.5}/>
    {/* v-neck + collar */}
    <path d="M-24 -446 L0 -398 L24 -446 Z" fill="#F4ECE3"/><path d="M-24 -446 L0 -398 L24 -446" stroke="#D5C6B6" strokeWidth={2} fill="none"/>
    <path d="M-30 -448 L-4 -404 L-12 -450 Z M30 -448 L4 -404 L12 -450 Z" fill="#E86858" stroke="#B8443A" strokeWidth={1.5}/>
    {/* lanyard + badge + pocket */}
    <path d="M-16 -446 L-6 -352 M16 -446 L6 -352" stroke="#3B6FCC" strokeWidth={3}/><rect x={-18} y={-352} width={24} height={32} rx={4} fill="#FFFFFF" stroke="#C9D4EA" strokeWidth={1.5}/><rect x={-14} y={-346} width={16} height={9} rx={2} fill="#9DB6E8"/><path d="M-14 -330 H2 M-14 -325 H-4" stroke="#8A96C0" strokeWidth={1.8}/>
    <path d="M22 -350 H52 V-312 Q37 -306 22 -312 Z" fill="#E4594B" stroke="#B8443A" strokeWidth={1.6}/><rect x={32} y={-346} width={4} height={20} rx={2} fill="#3B6FCC"/>
    {/* neck */}
    <path d="M-12 -466 L-12 -446 Q0 -434 12 -446 L12 -466 Z" fill="url(#skinG)"/><path d="M-12 -462 Q0 -450 12 -462 L12 -466 L-12 -466 Z" fill="#9B6044" opacity={0.45}/>
    {/* back hair + bun */}
    <path d="M-38 -508 Q-48 -470 -30 -450 L-20 -470 Z" fill="url(#hairG)"/>
    <circle cx={-34} cy={-556} r={26} fill="url(#hairG)"/><path d="M-50 -566 Q-34 -580 -18 -566 M-52 -552 Q-34 -566 -16 -552" stroke="#8E6A66" strokeWidth={2.4} fill="none" opacity={0.6} strokeLinecap="round"/>
    {/* ears + head */}
    <ellipse cx={-33} cy={-503} rx={6} ry={10} fill="#D9A07A"/><ellipse cx={33} cy={-503} rx={6} ry={10} fill="#C98F6B"/>
    <path d="M-33 -506 C-33 -540 33 -540 33 -506 C33 -478 18 -460 0 -458 C-18 -460 -33 -478 -33 -506 Z" fill="url(#skinG)"/>
    <path d="M10 -540 C34 -530 36 -496 28 -476 C22 -466 14 -462 6 -460 C24 -480 28 -510 10 -540 Z" fill="#B3714F" opacity={0.28}/>
    <ellipse cx={0} cy={-470} rx={17} ry={5} fill="#B3714F" opacity={0.18}/>
    {/* front hair with strands */}
    <path d="M-37 -503 C-42 -556 -10 -568 14 -561 C40 -554 41 -524 34 -498 C31 -522 20 -535 2 -537 C-16 -537 -30 -522 -37 -503 Z" fill="url(#hairG)"/>
    <path d="M-30 -520 Q-12 -552 12 -548 M-22 -514 Q-4 -540 20 -534" stroke="#9A7A74" strokeWidth={2.2} fill="none" opacity={0.55} strokeLinecap="round"/>
    <path d="M-10 -537 Q-18 -520 -33 -504" stroke="#120A0A" strokeWidth={2.4} fill="none" opacity={0.7}/>
    {/* brows */}
    <path d="M-23 -523 Q-13 -529 -4 -524 M5 -524 Q14 -529 23 -522" stroke="#2A1B1B" strokeWidth={3} fill="none" strokeLinecap="round"/>
    {/* eyes */}
    {[-13,13].map((ex,i)=>(<g key={ex}>
      <path d={`M${ex-7.5} -504 Q${ex} ${-504-8*eyes} ${ex+7.5} -504 Q${ex} ${-504+5.5*eyes} ${ex-7.5} -504 Z`} fill="#FFFFFF"/>
      <ellipse cx={ex+0.8} cy={-503.5} rx={4.6} ry={4.8*eyes} fill="url(#irisG)"/><circle cx={ex+0.8} cy={-503.5} r={2*eyes} fill="#1B0E0A"/><circle cx={ex+2.6} cy={-505.8} r={1.5*eyes} fill="#fff"/>
      <path d={`M${ex-8} -504 Q${ex} ${-504-9*eyes} ${ex+8} -504`} stroke="#1E1212" strokeWidth={2.2} fill="none" strokeLinecap="round"/>
      </g>))}
    {/* nose + cheeks + mouth */}
    <path d="M2 -498 Q-2 -486 -4 -484 Q2 -480 8 -484" stroke="#A8714E" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.75}/>
    <circle cx={-21} cy={-486} r={7} fill="#F08A7C" opacity={0.3}/><circle cx={21} cy={-486} r={7} fill="#F08A7C" opacity={0.3}/>
    <path d="M-11 -472 Q0 -466 11 -472 Q0 -474 -11 -472 Z" fill="#B8483C"/><path d="M-10 -472 Q0 -463 10 -472 Q0 -460 -10 -472 Z" fill="#D5685A"/>
    <path d="M-11 -472 Q0 -467 11 -472" stroke="#7E2E26" strokeWidth={1.4} fill="none"/><path d="M-12 -472 q-2 -3 -4 -5 M12 -472 q2 -3 4 -5" stroke="#A8714E" strokeWidth={1.5} fill="none" opacity={0.5}/>
    {/* arms */}
    {!holding && [-1,1].map(sd=>(<g key={sd} transform={`rotate(${arm(sd)*-sd} ${sd*62} -430)`}>
      <path d={`M${sd*62} -432 Q${sd*80} -400 ${sd*78} -372`} stroke="url(#coralG)" strokeWidth={34} fill="none" strokeLinecap="round"/>
      <path d={`M${sd*78} -378 Q${sd*80} -320 ${sd*70} -266`} stroke="url(#skinG)" strokeWidth={22} fill="none" strokeLinecap="round"/>
      <ellipse cx={sd*70} cy={-254} rx={12} ry={15} fill="url(#skinG)"/><path d={`M${sd*64} -246 l1 8 M${sd*70} -244 l1 9 M${sd*76} -246 l1 8`} stroke="#B3714F" strokeWidth={1.4}/></g>))}
    {holding && <g>
      {/* upper arms behind the bundle */}
      {[-1,1].map(sd=>(<g key={sd}><path d={`M${sd*62} -432 Q${sd*78} -402 ${sd*74} -346`} stroke="url(#coralG)" strokeWidth={26} fill="none" strokeLinecap="round"/><circle cx={sd*74} cy={-346} r={13.5} fill="url(#coralG)"/></g>))}
      {/* swaddled baby bundle, resting across the forearms */}
      <g transform="rotate(-7 0 -376)">
        <ellipse cx={4} cy={-374} rx={90} ry={38} fill="url(#swG2)"/>
        <path d="M-34 -398 Q10 -376 80 -394 M-38 -362 Q8 -342 78 -358" stroke="#C9B69C" strokeWidth={3} fill="none" opacity={0.85} strokeLinecap="round"/>
        <path d="M30 -404 Q20 -376 32 -344" stroke="#C9B69C" strokeWidth={2.5} fill="none" opacity={0.7}/>
        <circle cx={-62} cy={-392} r={31} fill="url(#skinG)"/>
        <path d="M-92 -398 Q-90 -428 -62 -428 Q-34 -428 -32 -400 Q-62 -412 -92 -398 Z" fill="#F2A99B"/>
        <path d="M-82 -412 q18 -10 36 0" stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.45}/>
        <path d="M-76 -390 q7 5 14 0 M-60 -390 q7 5 14 0" stroke="#5B3326" strokeWidth={2.6} fill="none" strokeLinecap="round"/>
        <circle cx={-82} cy={-378} r={6.5} fill="#F08A7C" opacity={0.5}/><circle cx={-44} cy={-378} r={6.5} fill="#F08A7C" opacity={0.5}/>
        <path d="M-68 -374 q6 5 12 0" stroke="#B5604F" strokeWidth={2.4} fill="none" strokeLinecap="round"/>
      </g>
      {/* forearms and hands supporting from below */}
      <path d="M-74 -346 Q-56 -318 -22 -326" stroke="url(#skinG)" strokeWidth={19} fill="none" strokeLinecap="round"/>
      <path d="M74 -346 Q56 -316 24 -324" stroke="url(#skinG)" strokeWidth={19} fill="none" strokeLinecap="round"/>
      <ellipse cx={-22} cy={-328} rx={14} ry={11} fill="url(#skinG)"/><ellipse cx={24} cy={-326} rx={14} ry={11} fill="url(#skinG)"/>
      <path d="M-28 -334 l4 -4 M-21 -336 l3 -5 M22 -331 l-4 -4 M29 -331 l-3 -5" stroke="#B3714F" strokeWidth={1.4} strokeLinecap="round"/>
    </g>}
  </g>); };

const ROWS = [ {y:470,s:0.55,n:12,x0:90,dx:160}, {y:600,s:0.8,n:10,x0:110,dx:185}, {y:760,s:1.05,n:8,x0:110,dx:246} ];
const CRIBS = ROWS.flatMap((r,ri)=>Array.from({length:r.n},(_,i)=>({x:r.x0+i*r.dx, y:r.y, s:r.s, row:ri})));
const TOTAL = CRIBS.length;           // 30
const KEEP = Math.round(TOTAL*2.19/4.7);  // 14
const order = Array.from({length:TOTAL},(_,i)=>i).map(i=>({i,k:-(CRIBS[i].x+((i*37)%11)*40)})).sort((a,b)=>a.k-b.k).map(o=>o.i);
const rankOf: number[] = []; order.forEach((idx,r)=>rankOf[idx]=r);

const Dust = React.memo(({t, tint}:{t:number; tint:string}) => (
  <g>{Array.from({length:110},(_,i)=>{ const x=((i*379)%2000)-40 + Math.sin(t*0.4+i)*40, y=((i*211)%1000) - ((t*(6+(i%5)*3))%160);
    const r=0.9+(i%5)*0.9; return <circle key={i} cx={x} cy={(y+1000)%1000} r={r} fill={tint} opacity={(0.10+0.16*Math.abs(Math.sin(t*1.1+i)))*(r>3?0.6:1)} filter={r>3?'url(#blur2)':undefined}/>; })}</g>));

const Room: React.FC<{mix:number; t:number; babies:(i:number)=>number; nurses?:React.ReactNode; front?:React.ReactNode; cam:{z:number;cx:number;cy:number}}> = ({mix,t,babies,nurses,front,cam}) => {
  const p = pal(mix); const lightA = 0.20+0.32*mix; const beamC = mix>0.5 ? '#FFD39A' : '#9CC6FF';
  const sway = Math.sin(t*0.7)*0.02; const flick = 0.92+0.08*Math.sin(t*7.3)*Math.sin(t*2.1);
  const px = (k:number)=> (cam.cx-960)*k;   // parallax shift
  return (<svg width={1920} height={1080} style={{position:'absolute'}}>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.wallTop}/><stop offset="0.7" stopColor={p.wallBot}/><stop offset="1" stopColor={p.wallBot}/></linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.floorTop}/><stop offset="1" stopColor={p.floorBot}/></linearGradient>
      <radialGradient id="lamp"><stop offset="0" stopColor="#FFE3B0" stopOpacity={(0.6*mix+0.25)*flick}/><stop offset="1" stopColor="#FFE3B0" stopOpacity={0}/></radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={beamC} stopOpacity={lightA}/><stop offset="1" stopColor={beamC} stopOpacity={0}/></linearGradient>
      <linearGradient id="metalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={p.metal}/><stop offset="0.5" stopColor="#fff" stopOpacity={0.8}/><stop offset="1" stopColor={p.metal}/></linearGradient>
      <linearGradient id="tubG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.9}/><stop offset="0.4" stopColor={p.tub} stopOpacity={0.72}/><stop offset="1" stopColor={p.tubStroke} stopOpacity={0.6}/></linearGradient>
      <linearGradient id="mattG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.mattress}/><stop offset="1" stopColor={p.metal}/></linearGradient>
      <radialGradient id="swG" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor={p.swaddle}/></radialGradient>
      <radialGradient id="swG2" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor="#E3D6C2"/></radialGradient>
      <radialGradient id="skinG" cx="0.4" cy="0.32" r="0.8"><stop offset="0" stopColor="#FFE3C8"/><stop offset="0.6" stopColor="#E9B48D"/><stop offset="1" stopColor="#C98F6B"/></radialGradient>
      <radialGradient id="irisG" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#8A5A3C"/><stop offset="1" stopColor="#3A2016"/></radialGradient>
      <linearGradient id="coralG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FF9684"/><stop offset="0.6" stopColor="#EE6656"/><stop offset="1" stopColor="#D24A3E"/></linearGradient>
      <linearGradient id="navyG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#52639F"/><stop offset="1" stopColor="#2A376F"/></linearGradient>
      <linearGradient id="hairG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4D3733"/><stop offset="1" stopColor="#1A1111"/></linearGradient>
      <linearGradient id="curtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={p.tubStroke} stopOpacity={0.55}/><stop offset="0.5" stopColor="#fff" stopOpacity={0.18}/><stop offset="1" stopColor={p.tubStroke} stopOpacity={0.5}/></linearGradient>
      <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.wallBot} stopOpacity={0}/><stop offset="1" stopColor={p.wallBot} stopOpacity={0.45}/></linearGradient>
      <filter id="blur2"><feGaussianBlur stdDeviation="2.2"/></filter>
      <filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="blur14"><feGaussianBlur stdDeviation="14"/></filter>
      <filter id="blur30"><feGaussianBlur stdDeviation="30"/></filter>
    </defs>
    <g transform={`translate(960,540) scale(${cam.z}) translate(${-cam.cx},${-cam.cy})`}>
      {/* back wall + wallpaper stripes + panelling */}
      <rect x={-300} y={-200} width={2520} height={760} fill="url(#wall)"/>
      {Array.from({length:36},(_,i)=><rect key={i} x={-300+i*72} y={-200} width={26} height={530} fill="#fff" opacity={0.035}/>)}
      <rect x={-300} y={-20} width={2520} height={26} fill="#fff" opacity={0.10}/><rect x={-300} y={6} width={2520} height={10} fill="#000" opacity={0.18}/>
      <rect x={-300} y={330} width={2520} height={212} fill="#000" opacity={0.14}/>
      <path d="M-300 330 H2220" stroke="#fff" strokeWidth={6} opacity={0.22}/><path d="M-300 336 H2220" stroke="#000" strokeWidth={4} opacity={0.2}/>
      {Array.from({length:14},(_,i)=><g key={i}><rect x={-190+i*190} y={352} width={150} height={170} rx={6} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.10}/><rect x={-186+i*190} y={356} width={142} height={162} rx={4} fill="#000" opacity={0.06}/></g>)}
      <rect x={-300} y={520} width={2520} height={24} fill="#fff" opacity={0.12}/>
      {/* floor with perspective tiles + gloss */}
      <rect x={-300} y={540} width={2520} height={900} fill="url(#floor)"/>
      {Array.from({length:26},(_,i)=><path key={i} d={`M960 540 L${-1700+i*170} 1500`} stroke="#fff" strokeWidth={2} opacity={0.035}/>)}
      {[552,570,596,634,690,772,890,1060,1300].map(y=><path key={y} d={`M-300 ${y} H2220`} stroke="#fff" strokeWidth={2} opacity={0.08}/>)}
      <rect x={-300} y={540} width={2520} height={60} fill="url(#haze)" opacity={0.6}/>
      {[300,960,1620].map(x=><ellipse key={x} cx={x} cy={780} rx={160} ry={620} fill="url(#lamp)" opacity={0.5}/>)}
      {/* arched windows + curtains */}
      {[[1280,500],[250,360]].map(([wx,ww],k)=>(<g key={k} transform={`translate(${px(0.04)},0)`} opacity={k?0.9:1}>
        <path d={`M${wx} 410 V170 Q${wx} 70 ${wx+ww/2} 70 Q${wx+ww} 70 ${wx+ww} 170 V410 Z`} fill={p.sky}/>
        {mix<0.5 && <g opacity={1-mix*2}>{k===0 && <><circle cx={wx+ww-110} cy={170} r={90} fill="url(#lamp)" opacity={0.5}/><circle cx={wx+ww-110} cy={170} r={34} fill="#F6F1D5"/><circle cx={wx+ww-122} cy={162} r={32} fill={p.sky} opacity={0.35}/></>}
          {Array.from({length:20},(_,i)=><circle key={i} cx={wx+24+(i*83)%(ww-48)} cy={100+(i*47)%230} r={1.6+(i%3)*0.5} fill="#fff" opacity={0.5+0.4*Math.sin(t*2+i)}/>)}
          <g fill="#0A1230" opacity={0.7}>{[0,1,2,3,4,5,6].map(i=><rect key={i} x={wx+10+i*(ww-20)/7} y={340-(i*37%60)} width={(ww-20)/7-4} height={80+(i*37%60)}/>)}</g>
          <g fill="#FFD36B">{Array.from({length:26},(_,i)=><rect key={i} x={wx+16+(i*29)%(ww-34)} y={352+(i*17)%52} width={4} height={5} opacity={0.5+0.4*Math.sin(t*1.5+i)}/>)}</g></g>}
        {mix>=0.5 && <g opacity={(mix-0.5)*2}><circle cx={wx+ww/2} cy={280} r={240} fill="url(#lamp)" opacity={0.9}/>
          <ellipse cx={wx+ww*0.3} cy={170} rx={90} ry={22} fill="#fff" opacity={0.5}/><ellipse cx={wx+ww*0.7} cy={230} rx={110} ry={26} fill="#fff" opacity={0.4}/></g>}
        <path d={`M${wx+ww/2} 70 V410 M${wx} 250 H${wx+ww}`} stroke={p.tubStroke} strokeWidth={9} opacity={0.9}/>
        <path d={`M${wx} 410 V170 Q${wx} 70 ${wx+ww/2} 70 Q${wx+ww} 70 ${wx+ww} 170 V410 Z`} fill="none" stroke={p.tubStroke} strokeWidth={14}/>
        <rect x={wx-20} y={406} width={ww+40} height={20} rx={6} fill="#fff" opacity={0.25}/>
        <path d={`M${wx-34} 40 Q${wx+6} 240 ${wx-16} 430 H${wx+64} Q${wx+44} 240 ${wx+70} 40 Z`} fill="url(#curtain)"/>
        <path d={`M${wx+ww+34} 40 Q${wx+ww-6} 240 ${wx+ww+16} 430 H${wx+ww-64} Q${wx+ww-44} 240 ${wx+ww-70} 40 Z`} fill="url(#curtain)"/>
      </g>))}
      {/* beams (blurred volumetric) */}
      <g>
        <polygon points="1350,100 1580,100 800,900 440,900" fill="url(#beam)" transform={`rotate(${sway*30} 1400 100)`}/>
        <polygon points="1620,100 1800,100 1340,880 960,880" fill="url(#beam)" opacity={0.8}/>
        <polygon points="320,100 440,100 120,820 -120,820" fill="url(#beam)" opacity={0.55}/>
      </g>
      <polygon points="1300,560 1760,560 1560,1080 760,1080" fill={beamC} opacity={0.06+0.10*mix}/>
      {/* pendant lamps */}
      {[300,960,1620].map(x=><g key={x}>
        <path d={`M${x} -200 V10`} stroke="#E9E2D6" strokeWidth={4} opacity={0.7}/>
        <path d={`M${x-70} 70 Q${x-60} 14 ${x} 12 Q${x+60} 14 ${x+70} 70 Z`} fill="#F4EEE4" opacity={0.95}/><path d={`M${x-70} 70 H${x+70}`} stroke={p.tubStroke} strokeWidth={5}/>
        <ellipse cx={x} cy={72} rx={52} ry={9} fill="#FFE7B8" opacity={(0.55+0.4*mix)*flick}/>
        <ellipse cx={x} cy={60} rx={360} ry={300} fill="url(#lamp)"/></g>)}
      {/* wall decor */}
      <g transform={`translate(900,150)`}><circle r={46} fill="#F7F3EE" opacity={0.95}/><circle r={46} fill="none" stroke={p.tubStroke} strokeWidth={6}/><path d="M0 0 V-28 M0 0 L20 10" stroke="#2A3763" strokeWidth={4} strokeLinecap="round"/><circle r={3} fill="#2A3763"/></g>
      <g transform="translate(740,180)"><rect width={116} height={92} rx={5} fill="#000" opacity={0.28}/><rect x={5} y={5} width={106} height={82} rx={3} fill="#fff" opacity={0.22}/><circle cx={40} cy={46} r={14} fill={p.tubStroke} opacity={0.5}/><circle cx={74} cy={34} r={9} fill="#FFD36B" opacity={0.55}/><path d="M22 74 H96" stroke="#fff" strokeWidth={3} opacity={0.4}/></g>
      <g transform="translate(110,120)"><rect width={190} height={140} rx={8} fill="#000" opacity={0.3}/><rect x={8} y={8} width={174} height={124} rx={4} fill={p.tubStroke} opacity={0.38}/><path d="M24 104 Q50 40 82 70 Q112 96 140 38 Q160 70 168 104 Z" fill="#fff" opacity={0.28}/><circle cx={142} cy={42} r={14} fill="#FFD36B" opacity={0.6}/></g>
      <g transform="translate(1700,240)"><rect width={110} height={22} rx={5} fill="#E8DAC6" opacity={0.7}/><rect x={14} y={-44} width={30} height={44} rx={5} fill="#7BA88A" opacity={0.8}/><circle cx={74} cy={-20} r={20} fill="#C98558" opacity={0.85}/><circle cx={66} cy={-34} r={9} fill="#C98558" opacity={0.85}/><circle cx={84} cy={-34} r={9} fill="#C98558" opacity={0.85}/></g>
      {/* cribs: far row (atmospheric haze + soft focus) */}
      <g opacity={0.9}>{CRIBS.map((c,i)=> c.row===0 && <Bassinet key={i} x={c.x} y={c.y} s={c.s} baby={babies(i)} p={p} bob={Math.sin(t*2+i)*0.5+0.5}/>)}</g>
      <rect x={-300} y={420} width={2520} height={150} fill={p.wallBot} opacity={0.2}/>
      {CRIBS.map((c,i)=> c.row===1 && <Bassinet key={i} x={c.x} y={c.y} s={c.s} baby={babies(i)} p={p} bob={Math.sin(t*2+i)*0.5+0.5}/>)}
      {nurses}
      {CRIBS.map((c,i)=> c.row===2 && <Bassinet key={i} x={c.x} y={c.y} s={c.s} baby={babies(i)} p={p} bob={Math.sin(t*2+i)*0.5+0.5}/>)}
      {front}
      <Dust t={t} tint={mix>0.5?'#FFE3B0':'#BFE3FF'}/>
      {/* foreground silhouettes, out of focus */}
      <g opacity={0.7}>
        <path d={`M${-120+px(0.25)} 1180 V840 Q${-90+px(0.25)} 760 -20 740 L-20 1180 Z`} fill="#05081C"/>
        <path d={`M${2040+px(0.25)} 1180 V800 Q${2010+px(0.25)} 720 1940 700 L1940 1180 Z`} fill="#05081C"/>
      </g>
    </g>
  </svg>); };

const Vign: React.FC = () => (<AbsoluteFill style={{background:'radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(0,0,0,0.58) 100%)'}}/>);
const vign = <Vign/>;

export const FlatShot1: React.FC = () => { const d=S.s1.dur; const f=useCurrentFrame(); const t=f/30; const m=S.s1.marks;
  const walkEnd = m.m1+0.1;
  const nx = interpolate(t,[0.1,walkEnd],[300,930],{...clamp,easing:Easing.inOut(Easing.sin)});
  const walking = t>0.1 && t<walkEnd;
  const stride = walking ? Math.sin(t*9)*22 : 0; const bobY = walking ? Math.abs(Math.sin(t*9))*-8 : 0;
  const placed = interpolate(t,[walkEnd+0.1,walkEnd+0.6],[0,1],clamp);
  const holding = t < walkEnd+0.3;
  const k = interpolate(t,[0,d],[0,1],{...clamp,easing:Easing.inOut(Easing.sin)});
  const blink = (t%3.6)>3.45 ? 0.15 : 1;
  return (<Fade dur={d}><Room mix={0} t={t} babies={(i)=> i===26 ? placed : 0}
    cam={{z:1.0+0.22*k, cx:interpolate(t,[0,walkEnd,d],[700,900,1010],clamp), cy:interpolate(k,[0,1],[560,640])}}
    front={<Nurse x={nx} y={1100+bobY} s={1.7} holding={holding} stride={stride} sway={walking?0:Math.sin(t*1.2)*0.6} eyes={blink}/>}/>
    {vign}<Tag text="Illustration"/>
    {(()=>{ const pp = spring({frame:f-m.num*30, fps:30, config:{damping:9,mass:0.7}}); return (<div style={{position:'absolute',right:90,top:110,textAlign:'right',transform:`scale(${pp})`,transformOrigin:'right top',opacity:pp}}>
      <div style={{fontFamily:HEAD,fontWeight:800,fontSize:230,lineHeight:1,color:C.blue,textShadow:'0 6px 30px rgba(0,0,0,0.6)'}}>2.19</div>
      <div style={{fontFamily:BODY,fontWeight:600,fontSize:42,color:C.ink,textShadow:'0 2px 16px #000'}}>children per woman, 2024</div></div>); })()}</Fade>); };

export const FlatWard: React.FC = () => { const f=useCurrentFrame(); const t=f/30;
  const s2=S.s2, s3=S.s3; const off=s3.start-s2.start; const total=s2.dur+s3.dur;
  const fill0=s2.marks.m0+0.1, fill1=s2.marks.m1; const e0=off+s3.marks.m0, e1=off+s3.marks.m1+s3.marks.d1-0.1; const off2=e0;
  const mix = t<off2 ? interpolate(t,[0,0.7],[0,1],clamp) : interpolate(t,[off2,e1],[1,0.0],clamp);
  const p = interpolate(t,[e0,e1],[0,1],{...clamp,easing:Easing.out(Easing.cubic)});
  const gone = (i:number) => Math.max(0,Math.min(1,(p*(TOTAL-KEEP+1.2)-rankOf[i])/1.2));
  const appear = (i:number) => { const a=fill0+((CRIBS[i].x/1920)*0.8 + CRIBS[i].row*0.06)*(fill1-fill0-0.4); return interpolate(t,[a,a+0.35],[0,1],clamp); };
  const babies = (i:number) => appear(i)*(rankOf[i] < TOTAL-KEEP ? 1-gone(i) : 1);
  const alive = TOTAL - Math.min(TOTAL-KEEP, Math.floor(p*(TOTAL-KEEP+1.2)));
  const camx = interpolate(t,[0,total],[760,1160],clamp); const camz = interpolate(t,[0,off,total],[1.08,1.16,1.34],clamp);
  const nurseVis = (k:number) => k===0 ? 1 : 1-interpolate(p,[0.1*k,0.1*k+0.25],[0,1],clamp);
  const nurses = [300,900,1500].map((x,k)=>(<g key={k} opacity={k===0?1:nurseVis(k)}>
     <Nurse x={x+Math.sin(t*0.9+k)*170 + (k>0&&t>=off? (t-off)*60:0)} y={780} s={0.62} stride={Math.sin(t*8+k)*20} sway={Math.sin(t*1.5+k)*1.2}/></g>));
  const pop = spring({frame:f-s2.marks.num*30, fps:30, config:{damping:9,mass:0.7}});
  const in2024 = t>=off2-0.1; const kk=Math.floor(p*25); const val = p>=1?'2.19':(4.7-0.1*kk).toFixed(1);
  return (<AbsoluteFill>
    <Room mix={mix} t={t} babies={babies} nurses={nurses} cam={{z:camz, cx:camx, cy:interpolate(t,[off,total],[560,620],clamp)}}/>
    <AbsoluteFill style={{background:'linear-gradient(180deg, rgba(8,14,40,0.55) 0%, rgba(8,14,40,0) 38%)'}}/>
    {vign}
    <Tag text={in2024?'2024':'1960'} color={in2024?C.blue:C.amber}/>

    {!in2024 && <div style={{position:'absolute',left:0,right:0,top:80,textAlign:'center',transform:`scale(${pop})`,opacity:pop}}><span style={{display:'inline-block',background:'rgba(8,14,40,0.78)',padding:'6px 40px 14px',borderRadius:28,}}>
      <span style={{fontFamily:HEAD,fontWeight:800,fontSize:200,color:C.amber,textShadow:'0 6px 30px rgba(0,0,0,0.6)'}}>4.7</span>
      <span style={{fontFamily:BODY,fontWeight:600,fontSize:44,color:C.ink}}> children per woman</span></span></div>}
    {in2024 && <div style={{position:'absolute',left:0,right:0,top:80,textAlign:'center'}}><span style={{display:'inline-block',background:'rgba(8,14,40,0.78)',padding:'6px 40px 14px',borderRadius:28,}}>
      <span style={{fontFamily:HEAD,fontWeight:800,fontSize:200,color:p>=1?C.blue:C.ink,textShadow:'0 6px 30px rgba(0,0,0,0.6)'}}>{val}</span>
      <span style={{fontFamily:BODY,fontWeight:600,fontSize:44,color:C.ink}}> children per woman</span></span></div>}
    <div style={{position:'absolute',left:0,right:0,bottom:34,textAlign:'center',fontFamily:BODY,fontSize:28,color:'#E3E8FA',textShadow:'0 2px 10px #000'}}>
      Illustration: {in2024?`about half the cribs still occupied (2.19 ÷ 4.7 ≈ ${(2.19/4.7*100).toFixed(0)}%)`:`every crib occupied`}</div>
  </AbsoluteFill>); };

const Figure: React.FC<{x:number;y:number;s:number;shirt:string;skin:string;hair?:string;pants?:string;arm?:number;hop?:number;girl?:boolean;sit?:boolean;look?:number}> = ({x,y,s,shirt,skin,hair='#2A1B1B',pants='#2E3A74',arm=0,hop=0,girl=false,sit=false,look=0}) => (
  <g transform={`translate(${x},${y-hop}) scale(${s})`}>
    <ellipse cx={0} cy={3} rx={46} ry={8} fill="#000" opacity={0.3}/>
    {sit ? <g><rect x={-14} y={-72} width={64} height={22} rx={11} fill={pants}/><rect x={34} y={-72} width={20} height={72} rx={10} fill={pants}/><ellipse cx={46} cy={2} rx={18} ry={8} fill="#1A1A2A"/></g>
    : <g><rect x={-18} y={-64} width={15} height={62} rx={7} fill={pants}/><rect x={3} y={-64} width={15} height={62} rx={7} fill={pants}/>
      <path d="M-5 -62 v58 M5 -62 v58" stroke="#000" strokeWidth={2} opacity={0.18}/>
      <ellipse cx={-12} cy={0} rx={15} ry={7} fill="#1A1A2A"/><ellipse cx={14} cy={0} rx={15} ry={7} fill="#1A1A2A"/></g>}
    <path d="M-30 -146 Q-30 -164 -12 -164 H12 Q30 -164 30 -146 L27 -58 Q0 -48 -27 -58 Z" fill={shirt}/>
    <path d="M10 -162 Q30 -160 30 -146 L27 -58 Q16 -54 8 -53 Z" fill="#000" opacity={0.16}/>
    <path d="M-12 -164 Q0 -150 12 -164" stroke="#fff" strokeWidth={3} fill="none" opacity={0.45}/>
    <g stroke={shirt} strokeWidth={15} strokeLinecap="round" fill="none">
      <path d={`M-28 -148 Q-44 -118 ${-44-arm*0.4} ${-96-arm}`}/><path d={`M28 -148 Q44 -118 ${44+arm*0.4} ${-96+arm}`}/></g>
    <circle cx={-44-arm*0.4} cy={-92-arm} r={9} fill={skin}/><circle cx={44+arm*0.4} cy={-92+arm} r={9} fill={skin}/>
    <rect x={-8} y={-176} width={16} height={18} rx={6} fill={skin}/><rect x={-8} y={-172} width={16} height={8} rx={4} fill="#000" opacity={0.15}/>
    <ellipse cx={-27} cy={-190} rx={5} ry={7} fill={skin}/><ellipse cx={27} cy={-190} rx={5} ry={7} fill={skin}/>
    <circle cx={0} cy={-190} r={29} fill={skin}/>
    <path d="M6 -216 A29 29 0 0 1 6 -162 Q22 -190 6 -216 Z" fill="#000" opacity={0.12}/>
    <path d="M-31 -192 Q-32 -222 0 -222 Q32 -222 31 -192 Q18 -208 -2 -206 Q-18 -204 -31 -192 Z" fill={hair}/>
    <path d="M-16 -214 Q0 -222 16 -214" stroke="#fff" strokeWidth={3} fill="none" opacity={0.28} strokeLinecap="round"/>
    {girl && <g><circle cx={-32} cy={-186} r={11} fill={hair}/><circle cx={32} cy={-186} r={11} fill={hair}/></g>}
    {[-10,10].map(ex=><g key={ex}><ellipse cx={ex+look} cy={-190} rx={5.2} ry={5.8} fill="#fff"/><circle cx={ex+look*1.5} cy={-189} r={3.2} fill="#2A1B1B"/><circle cx={ex+look*1.5+1} cy={-190.5} r={1.1} fill="#fff"/></g>)}
    <path d="M-16 -200 q6 -4 11 -1 M5 -201 q6 -3 11 1" stroke={hair} strokeWidth={2.4} fill="none" strokeLinecap="round"/>
    <circle cx={-17} cy={-180} r={5} fill="#F08A7C" opacity={0.3}/><circle cx={17} cy={-180} r={5} fill="#F08A7C" opacity={0.3}/>
    <path d="M-8 -176 q8 7 16 0" stroke="#7A3B2E" strokeWidth={2.6} fill="none" strokeLinecap="round"/>
  </g>);
const Kid: React.FC<{x:number;y:number;s:number;shirt:string;skin:string;t:number;i:number}> = ({x,y,s,shirt,skin,t,i}) => {
  const hop = Math.abs(Math.sin(t*3+i*1.7))*26; const arm = Math.sin(t*5+i)*20; const leg = Math.sin(t*6+i)*14;
  const hairC = ['#1C1210','#2A1A14','#120C0B'][i%3]; const style = i%4; const blink = ((t*1.3+i*0.7)%3.4)>3.25 ? 0.2 : 1;
  const pants = ['#2E3A74','#6B3A5A','#3A5A4A','#5A4632'][i%4];
  return (<g transform={`translate(${x},${y-hop}) scale(${s})`}>
    {[-1,1].map(sd=><g key={sd} transform={`rotate(${leg*sd} ${sd*12} -66)`}><path d={`M${sd*12-9} -70 H${sd*12+9} L${sd*12+7} -8 H${sd*12-7} Z`} fill={pants}/><path d={`M${sd*12-9} -8 H${sd*12+10} q8 0 9 7 H${sd*12-10} Z`} fill="#F1ECE4"/></g>)}
    <path d="M-27 -152 Q-30 -116 -24 -66 H24 Q30 -116 27 -152 Q0 -164 -27 -152 Z" fill={shirt}/>
    <path d="M10 -152 Q28 -116 24 -66 H26 Q31 -116 27 -152 Z" fill="#000" opacity={0.18}/>
    <path d="M-26 -108 Q0 -100 26 -108" stroke="#000" strokeWidth={2} opacity={0.15} fill="none"/>
    <rect x={-8} y={-168} width={16} height={18} rx={6} fill={skin}/>
    {[-1,1].map(sd=><g key={sd} transform={`rotate(${arm*sd*-1} ${sd*26} -146)`}><path d={`M${sd*26} -146 Q${sd*44} -120 ${sd*40} -96`} stroke={skin} strokeWidth={11} fill="none" strokeLinecap="round"/><path d={`M${sd*26} -146 Q${sd*36} -134 ${sd*35} -124`} stroke={shirt} strokeWidth={15} fill="none" strokeLinecap="round"/><circle cx={sd*40} cy={-92} r={7} fill={skin}/></g>)}
    {style===3 && <circle cx={-18} cy={-224} r={17} fill={hairC}/>}
    {style===2 && <circle cx={0} cy={-210} r={36} fill={hairC}/>}
    <ellipse cx={0} cy={-190} rx={27} ry={30} fill={skin}/>
    <path d="M10 -216 Q30 -204 24 -176 Q18 -164 10 -162 Q22 -184 10 -216 Z" fill="#000" opacity={0.12}/>
    <path d={style===1 ? "M-29 -188 Q-32 -228 0 -226 Q32 -228 29 -188 Q22 -208 0 -210 Q-22 -208 -29 -188 Z" : "M-28 -190 Q-30 -224 0 -222 Q30 -224 28 -190 Q20 -206 0 -207 Q-20 -206 -28 -190 Z"} fill={hairC}/>
    <ellipse cx={-10} cy={-190} rx={4.2} ry={4.6*blink} fill="#FFFFFF"/><ellipse cx={10} cy={-190} rx={4.2} ry={4.6*blink} fill="#FFFFFF"/>
    <circle cx={-9.5} cy={-190} r={2.8*blink} fill="#22120C"/><circle cx={10.5} cy={-190} r={2.8*blink} fill="#22120C"/><circle cx={-8.6} cy={-191.4} r={1} fill="#fff"/><circle cx={11.4} cy={-191.4} r={1} fill="#fff"/>
    <path d="M-15 -197 q5 -3 10 0 M5 -197 q5 -3 10 0" stroke="#1C1210" strokeWidth={2} fill="none" strokeLinecap="round"/>
    <circle cx={-17} cy={-180} r={5} fill="#F08A7C" opacity={0.35}/><circle cx={17} cy={-180} r={5} fill="#F08A7C" opacity={0.35}/>
    <path d="M-7 -176 q7 7 14 0" stroke="#7A3B2E" strokeWidth={2.4} fill="none" strokeLinecap="round"/>
  </g>); };

const Tower: React.FC<{x:number;w:number;h:number;base:number;lit:number;seed:number;far?:boolean}> = ({x,w,h,base,lit,seed,far=false}) => { const cols=Math.floor(w/40), rows=Math.floor(h/46);
  return (<g opacity={far?0.55:1}>
  <rect x={x} y={base-h} width={w} height={h} fill={far?'#2B3470':'url(#towerG)'}/>
  <rect x={x+w-10} y={base-h} width={10} height={h} fill="#000" opacity={0.22}/><rect x={x} y={base-h} width={w} height={6} fill="#8FA0E0" opacity={0.35}/>
  <rect x={x+w/2-2} y={base-h-34} width={4} height={34} fill="#6F82D8"/><circle cx={x+w/2} cy={base-h-38} r={4} fill="#FF5A5A" opacity={0.6+0.4*Math.sin(seed)}/>
  {!far && Array.from({length:cols*rows},(_,i)=>{ const cx=x+14+(i%cols)*40, cy=base-h+16+Math.floor(i/cols)*46;
    const on = ((i*7+seed)%10) < lit*10; return <g key={i}><rect x={cx} y={cy} width={18} height={24} rx={3} fill={on?'#FFD36B':'#1D2760'} opacity={on?0.95:1}/>{on && <rect x={cx-5} y={cy-5} width={28} height={34} rx={6} fill="#FFD36B" opacity={0.12}/>}</g>; })}</g>); };

export const FlatKorea: React.FC<{sid?:string;mk?:string}> = ({sid='s6a',mk='num'}) => { const s=S[sid]; const f=useCurrentFrame(); const t=f/30;
  const ang = 0.30*Math.sin(2*Math.PI*t/2.8);
  const pop = interpolate(f,[s.marks[mk]*30,s.marks[mk]*30+10],[0,1],clamp);
  const k = t/s.dur; const camz = 1.02+0.07*k; const drift = -30*k;
  const far = [[20,220,700],[280,180,820],[520,240,640],[820,200,760],[1080,230,680],[1380,190,800],[1620,240,720]];
  const mid = [[60,180,520],[260,150,640],[450,210,460],[700,160,600],[880,230,420],[1130,170,560],[1330,200,500],[1560,170,620],[1740,190,540]];
  return (<Fade dur={s.dur}><AbsoluteFill style={{background:'linear-gradient(180deg,#1B1A52 0%,#3B3278 38%,#B8648A 74%,#F0A58A 92%)'}}/>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      <defs><linearGradient id="towerG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1A2358"/><stop offset="1" stopColor="#101846"/></linearGradient>
        <radialGradient id="moonG"><stop offset="0" stopColor="#FFF1CF"/><stop offset="0.35" stopColor="#FFE6B8" stopOpacity={0.5}/><stop offset="1" stopColor="#FFE6B8" stopOpacity={0}/></radialGradient>
        <linearGradient id="fogG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0A58A" stopOpacity={0}/><stop offset="1" stopColor="#F0A58A" stopOpacity={0.45}/></linearGradient>
        <radialGradient id="lampG"><stop offset="0" stopColor="#FFE3A8" stopOpacity={0.6}/><stop offset="1" stopColor="#FFE3A8" stopOpacity={0}/></radialGradient>
        <linearGradient id="groundG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2A6A"/><stop offset="1" stopColor="#0E1138"/></linearGradient>
        <radialGradient id="bokG"><stop offset="0" stopColor="#FFD9A0" stopOpacity={0.18}/><stop offset="1" stopColor="#FFD9A0" stopOpacity={0}/></radialGradient></defs>
      <g transform={`translate(960,540) scale(${camz}) translate(-960,-540) translate(${drift*0.4},0)`}>
        {Array.from({length:60},(_,i)=><circle key={i} cx={(i*937)%1920} cy={(i*541)%420} r={1+(i%3)*0.6} fill="#fff" opacity={0.2+((i*13)%10)/25}/>)}
        <circle cx={1500} cy={430} r={190} fill="url(#moonG)"/><circle cx={1500} cy={430} r={62} fill="#FFF1CF"/>
        <g transform={`translate(${drift*0.3},0)`}>{far.map((a,i)=><Tower key={i} x={a[0]} w={a[1]} h={a[2]} base={880} lit={0} seed={i} far/>)}</g>
        <rect x={0} y={640} width={1920} height={240} fill="url(#fogG)"/>
        <g transform={`translate(${drift*0.7},0)`}>{mid.map((a,i)=><Tower key={i} x={a[0]} w={a[1]} h={a[2]} base={870} lit={0.4} seed={i*3}/>)}</g>
        <rect x={0} y={860} width={1920} height={260} fill="url(#groundG)"/>
        <ellipse cx={1010} cy={900} rx={560} ry={44} fill="url(#lampG)"/>
        <ellipse cx={1010} cy={930} rx={420} ry={18} fill="#FFE3A8" opacity={0.12}/>
        <g transform={`translate(${drift},0)`}>
          <path d="M560 892 L700 480 L722 480 L582 892 Z M1360 892 L1220 480 L1198 480 L1338 892 Z" fill="#7A8CE0"/>
          <path d="M700 480 L722 480 L582 892 L570 892 Z" fill="#fff" opacity={0.2}/>
          <rect x={690} y={472} width={540} height={18} rx={9} fill="#8FA0E8"/>
          <g transform={`translate(0,150) rotate(${ang*57.3} 960 340)`}>
            <line x1={900} y1={340} x2={900} y2={650} stroke="#A9B8F0" strokeWidth={5}/><line x1={1020} y1={340} x2={1020} y2={650} stroke="#A9B8F0" strokeWidth={5}/>
            <rect x={880} y={646} width={160} height={16} rx={8} fill="#E9A768"/>
            <Figure x={960} y={646} s={0.62} shirt="#3EA8FF" skin="#F2C9A5" hair="#1E1414" sit arm={0} look={2}/>
          </g>
          <line x1={1330} y1={890} x2={1330} y2={640} stroke="#4C5AAE" strokeWidth={9}/><path d="M1330 640 q0 -30 -40 -30" stroke="#4C5AAE" strokeWidth={9} fill="none"/>
          <circle cx={1290} cy={612} r={14} fill="#FFE3A8"/><circle cx={1290} cy={612} r={60} fill="url(#lampG)"/>
          <rect x={1440} y={810} width={150} height={14} rx={7} fill="#4C5AAE"/><rect x={1460} y={824} width={10} height={66} fill="#4C5AAE"/><rect x={1560} y={824} width={10} height={66} fill="#4C5AAE"/>
        </g>
        {Array.from({length:14},(_,i)=><circle key={i} cx={(i*271+t*8*(1+i%3))%2000-40} cy={200+(i*97)%500} r={10+(i%4)*8} fill="url(#bokG)" opacity={0.5+0.3*Math.sin(t+i)}/>)}
        <path d={`M-60 -20 Q120 60 90 200 Q200 90 340 120 Q220 20 300 -30 Z`} fill="#070A24" transform={`rotate(${Math.sin(t*0.6)*1.2} 0 0)`}/>
        <path d={`M1980 -20 Q1800 80 1840 230 Q1720 110 1590 150 Q1720 30 1640 -30 Z`} fill="#070A24" transform={`rotate(${-Math.sin(t*0.5)*1.2} 1920 0)`}/>
      </g>
    </svg>
    {vign}
    <div style={{position:'absolute',left:0,right:0,top:70,textAlign:'center',fontFamily:BODY,fontWeight:700,fontSize:58,color:C.ink,letterSpacing:6,textTransform:'uppercase',textShadow:'0 3px 18px #000'}}>South Korea</div>
    <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',opacity:pop,transform:`scale(${0.85+0.15*pop})`}}>
      <span style={{fontFamily:HEAD,fontWeight:800,fontSize:230,lineHeight:1,display:'inline-block',color:'#6CC4FF',background:'rgba(10,18,48,0.78)',padding:'14px 44px 10px',borderRadius:28,textShadow:'0 8px 40px rgba(0,0,0,0.55)'}}>0.75</span></div>
    <div style={{position:'absolute',left:0,right:0,top:418,textAlign:'center',opacity:pop}}><span style={{fontFamily:BODY,fontWeight:600,fontSize:40,color:C.ink,background:'rgba(10,18,48,0.7)',padding:'8px 26px',borderRadius:12}}>children per woman, 2024</span></div>
    <Tag text="Illustration"/></Fade>); };

export const FlatNigeria: React.FC<{sid?:string;mk?:string}> = ({sid='s6b',mk='num'}) => { const s=S[sid]; const f=useCurrentFrame(); const t=f/30;
  const pop = interpolate(f,[s.marks[mk]*30,s.marks[mk]*30+10],[0,1],clamp);
  const k=t/s.dur; const camz = 1.02+0.06*k; const drift=-26*k;
  const shirts=['#3EA8FF','#FFD93B','#FF6F61','#7BD88F','#B58CFF','#FFFFFF'];
  const kids = Array.from({length:18},(_,i)=>({x:100+(i*113)%1750 + Math.sin(t*0.9+i)*100, y:930+((i*53)%140), s:0.85+((i*17)%10)/22, shirt:shirts[i%6], skin:SKIN[(i*3)%4]})).sort((a,b)=>a.y-b.y);
  return (<Fade dur={s.dur}><AbsoluteFill style={{background:'linear-gradient(180deg,#FF9A4A 0%,#FFC27A 38%,#FFE2B0 62%,#C9803F 100%)'}}/>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      <defs><linearGradient id="wallN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FBEBCF"/><stop offset="1" stopColor="#E3C79B"/></linearGradient>
        <linearGradient id="roofN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9683A"/><stop offset="1" stopColor="#A34223"/></linearGradient>
        <radialGradient id="sunN"><stop offset="0" stopColor="#FFF6D6"/><stop offset="0.3" stopColor="#FFE2A0" stopOpacity={0.6}/><stop offset="1" stopColor="#FFC27A" stopOpacity={0}/></radialGradient>
        <linearGradient id="gndN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9904D"/><stop offset="1" stopColor="#8A4A26"/></linearGradient>
        <linearGradient id="rayN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFF0C0" stopOpacity={0.35}/><stop offset="1" stopColor="#FFF0C0" stopOpacity={0}/></linearGradient>
        <filter id="blN"><feGaussianBlur stdDeviation="9"/></filter></defs>
      <g transform={`translate(960,540) scale(${camz}) translate(-960,-540) translate(${drift*0.4},0)`}>
        <circle cx={330} cy={470} r={420} fill="url(#sunN)"/><circle cx={330} cy={470} r={84} fill="#FFF6D6"/>
        <g transform={`translate(${drift*0.3},0)`} fill="#C07A48" opacity={0.55}>{Array.from({length:12},(_,i)=><g key={i}><rect x={i*170+20} y={640-((i*37)%60)} width={10} height={90} fill="#8E5530"/><ellipse cx={i*170+25} cy={632-((i*37)%60)} rx={64} ry={36}/></g>)}</g>
        <g transform={`translate(${drift*0.8},0)`}>
          <rect x={560} y={560} width={1120} height={310} fill="url(#wallN)"/><rect x={1560} y={560} width={120} height={310} fill="#000" opacity={0.12}/>
          <path d="M520 566 L600 480 H1640 L1720 566 Z" fill="url(#roofN)"/><rect x={520} y={560} width={1200} height={14} fill="#7A311B" opacity={0.7}/>
          {Array.from({length:6},(_,i)=><g key={i}><rect x={610+i*170} y={622} width={96} height={116} rx={8} fill="#3E7FBF"/><rect x={610+i*170} y={622} width={96} height={116} rx={8} fill="none" stroke="#7A311B" strokeWidth={6}/><path d={`M${658+i*170} 622 V738 M610 680`} stroke="#7A311B" strokeWidth={4}/><rect x={600+i*170} y={618} width={14} height={124} fill="#2F8F5B"/><rect x={702+i*170} y={618} width={14} height={124} fill="#2F8F5B"/></g>)}
          <rect x={1056} y={716} width={104} height={154} rx={6} fill="#6A3B22"/><rect x={1112} y={790} width={8} height={14} rx={4} fill="#FFD36B"/>
          <rect x={540} y={866} width={1160} height={10} fill="#000" opacity={0.18}/>
        </g>
        <g transform={`translate(${drift*1.0},0)`}>
          <rect x={1760} y={500} width={34} height={380} rx={14} fill="#5A331B"/><path d="M1777 660 L1710 590 M1777 640 L1850 570" stroke="#5A331B" strokeWidth={16} strokeLinecap="round"/>
          {[[1640,470,150,70],[1790,430,190,80],[1930,480,140,64],[1730,520,150,60]].map((a,i)=><ellipse key={i} cx={a[0]} cy={a[1]} rx={a[2]} ry={a[3]} fill={i%2?'#2F7A3B':'#3E9148'}/>)}
          <ellipse cx={1770} cy={880} rx={260} ry={20} fill="#000" opacity={0.22}/>
        </g>
        <rect x={0} y={866} width={1920} height={260} fill="url(#gndN)"/>
        <g><polygon points="330,120 520,40 1920,820 1500,1000" fill="url(#rayN)" opacity={0.5}/><polygon points="330,160 420,60 1700,980 1200,1060" fill="url(#rayN)" opacity={0.35}/></g>
        {kids.map((k,i)=><g key={i}><ellipse cx={k.x+70*k.s} cy={k.y+4} rx={64*k.s} ry={9*k.s} fill="#000" opacity={0.18}/><Kid x={k.x} y={k.y} s={k.s} shirt={k.shirt} skin={k.skin} t={t} i={i}/></g>)}
        {Array.from({length:60},(_,i)=><circle key={i} cx={(i*331+t*20*(1+i%3))%2000} cy={520+(i*127)%520} r={1.5+(i%3)} fill="#FFE9B5" opacity={0.25}/>)}
      </g>
    </svg>
    {vign}
    <div style={{position:'absolute',left:0,right:0,top:70,textAlign:'center',fontFamily:BODY,fontWeight:700,fontSize:58,color:'#3A1E22',letterSpacing:6,textTransform:'uppercase'}}>Nigeria</div>
    <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',opacity:pop,transform:`scale(${0.85+0.15*pop})`}}>
      <span style={{fontFamily:HEAD,fontWeight:800,fontSize:230,lineHeight:1,display:'inline-block',color:'#FFE9B5',background:'rgba(58,30,34,0.72)',padding:'14px 44px 10px',borderRadius:28,textShadow:'0 8px 40px rgba(0,0,0,0.4)'}}>4.4</span></div>
    <div style={{position:'absolute',left:0,right:0,top:418,textAlign:'center',opacity:pop}}><span style={{fontFamily:BODY,fontWeight:600,fontSize:40,color:'#FFF3DC',background:'rgba(58,30,34,0.62)',padding:'8px 26px',borderRadius:12}}>children per woman, 2024</span></div>
    <Tag text="Illustration" bottom/></Fade>); };

export const FlatShot7: React.FC = () => { const d=S.s7.dur; const f=useCurrentFrame(); const t=f/30;
  const k = interpolate(t,[0,d],[0,1],{...clamp,easing:Easing.inOut(Easing.sin)});
  const tp = spring({frame:f-S.s7.marks.m0*30,fps:30,config:{damping:12}}); const sub=interpolate(f,[S.s7.marks.m1*30,S.s7.marks.m1*30+15],[0,1],clamp);
  return (<Fade dur={d}><Room mix={0} t={t+20} babies={()=>0} cam={{z:1.5-0.5*k, cx:760+200*k, cy:640-80*k}}
    front={<Nurse x={560} y={1230} s={1.7} holding sway={Math.sin(t*1.2)*0.6}/>}/>
    <AbsoluteFill style={{background:'linear-gradient(180deg, rgba(8,14,40,0.9) 0%, rgba(8,14,40,0.45) 35%, rgba(0,0,0,0) 58%)'}}/>
    {vign}
    <div style={{position:'absolute',left:0,right:0,top:80,textAlign:'center',transform:`scale(${0.9+0.1*tp})`,opacity:tp}}>
      <div style={{fontFamily:HEAD,fontWeight:800,fontSize:150,letterSpacing:6,color:C.ink,textShadow:'0 6px 40px rgba(0,0,0,0.8)'}}>THE BABY <span style={{color:C.yellow}}>BUST</span></div></div>
    <div style={{position:'absolute',left:0,right:0,top:280,textAlign:'center',opacity:sub,fontFamily:BODY,fontWeight:500,fontSize:44,color:'#D6DCF2'}}>Births per woman, 1960 to today</div>
    <Tag text="Illustration" bottom/></Fade>); };

export const Person: React.FC<{x:number;y:number;s:number;shirt:string;skin:string;hair?:string;clip?:number}> = ({x,y,s,shirt,skin,hair='#2A1B1B',clip=1}) => (
  <g>
    <defs><clipPath id={`cl${Math.round(x)}${Math.round(s*10)}`}><rect x={x-32*s} y={y-260*s} width={64*s*clip} height={300*s}/></clipPath></defs>
    {clip<1 && <g opacity={0.35}><rect x={x-30*s} y={y-164*s} width={60*s} height={110*s} rx={20*s} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="6 6"/><circle cx={x} cy={y-190*s} r={29*s} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="6 6"/></g>}
    <g clipPath={`url(#cl${Math.round(x)}${Math.round(s*10)})`}><Figure x={x} y={y} s={s} shirt={shirt} skin={skin} hair={hair}/></g>
  </g>);

export const FlatLine: React.FC = () => { const s=S.s4; const m=s.marks; const f=useCurrentFrame(); const t=f/30;
  const draw = interpolate(t,[0.2,m.m1+0.05],[0,1],{...clamp,easing:Easing.inOut(Easing.cubic)});
  const lab = spring({frame:f-m.m1*30,fps:30,config:{damping:10,mass:0.7}});
  const glow = 0.75+0.25*Math.sin(f/9);
  const at = (k:number)=> spring({frame:f-(m.m2+k)*30,fps:30,config:{damping:9,mass:0.6}});
  const arrow = interpolate(t,[m.m2+0.8,m.m2+1.4],[0,1],clamp);
  const bob = (i:number)=> Math.sin(t*3+i)*5;
  return (<Fade dur={s.dur}>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 60%, #14245A 0%, #0A1230 70%)'}}/>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      {Array.from({length:70},(_,i)=><circle key={i} cx={(i*937)%1920} cy={(i*541)%500} r={1+(i%3)*0.7} fill="#fff" opacity={0.25+((i*13)%10)/20}/>)}
      <defs><filter id="g"><feGaussianBlur stdDeviation="9"/></filter><clipPath id="c"><rect x={0} y={0} width={1920*draw} height={1080}/></clipPath></defs>
      <g clipPath="url(#c)">
        <line x1={0} y1={520} x2={1920} y2={520} stroke={C.yellow} strokeWidth={14} strokeDasharray="38 26" filter="url(#g)" opacity={0.7*glow}/>
        <line x1={0} y1={520} x2={1920} y2={520} stroke={C.yellow} strokeWidth={7} strokeDasharray="38 26"/></g>
      <g opacity={at(0)}><Person x={470} y={1030+bob(0)} s={1.9} shirt="#3EA8FF" skin={SKIN[1]}/><Person x={680} y={1030+bob(1)} s={1.9} shirt="#FF6F61" skin={SKIN[0]} hair="#5A3A22"/></g>
      <g opacity={arrow}><path d="M820 830 L1010 830" stroke={C.yellow} strokeWidth={10} strokeLinecap="round"/><path d="M985 800 L1020 830 L985 860" stroke={C.yellow} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>
      <g opacity={at(1.0)}><Person x={1200} y={1030+bob(2)} s={1.4} shirt="#FFD93B" skin={SKIN[2]}/></g>
      <g opacity={at(1.5)}><Person x={1360} y={1030+bob(3)} s={1.4} shirt="#7BD88F" skin={SKIN[0]}/></g>
      <g opacity={at(2.0)}><Person x={1520} y={1030+bob(4)} s={1.4} shirt="#B58CFF" skin={SKIN[1]} clip={0.1}/></g>
    </svg>
    <div style={{position:'absolute',left:0,right:0,top:90,textAlign:'center',transform:`scale(${lab})`,opacity:lab}}>
      <div style={{fontFamily:HEAD,fontWeight:800,fontSize:300,lineHeight:1,color:C.yellow,textShadow:'0 0 60px rgba(255,217,59,0.55)'}}>2.1</div></div>
    <div style={{position:'absolute',left:0,right:0,top:440,textAlign:'center',opacity:lab,fontFamily:BODY,fontWeight:600,fontSize:42,color:C.ink}}>replacement level</div>
    <div style={{position:'absolute',left:380,width:400,textAlign:'center',top:535,opacity:at(0.2),fontFamily:BODY,fontWeight:700,fontSize:44,color:C.ink}}>2 parents</div>
    <div style={{position:'absolute',left:1010,width:700,textAlign:'center',top:590,opacity:at(1.2),fontFamily:BODY,fontWeight:700,fontSize:48,color:C.yellow}}>2.1 children = steady</div>
  </Fade>); };


export const Open: React.FC = () => { const s=S.open;
  const panel = (left:number, inner:React.ReactNode) => (<div style={{position:'absolute',left,top:0,width:958,height:1080,overflow:'hidden'}}><div style={{position:'absolute',left:-481,top:0,width:1920,height:1080}}>{inner}</div></div>);
  return (<AbsoluteFill style={{background:'#000'}}>
    {panel(0, <FlatKorea sid="open" mk="kn"/>)}
    {panel(962, <FlatNigeria sid="open" mk="nn"/>)}
    <div style={{position:'absolute',left:958,top:0,width:4,height:1080,background:'#F4F1EA',opacity:0.85}}/>
    {(()=>{ const f=useCurrentFrame(); const o=interpolate(f,[s.marks.q*30,s.marks.q*30+8],[0,1],clamp); return <div style={{position:'absolute',left:0,right:0,bottom:130,textAlign:'center',opacity:o,transform:`translateY(${(1-o)*20}px)`}}><span style={{fontFamily:HEAD,fontWeight:800,fontSize:78,color:'#fff',background:'rgba(8,14,40,0.82)',padding:'14px 44px',borderRadius:18}}>So what happened to <span style={{color:C.blue}}>Korea</span>?</span></div>; })()}
    <Tag text="Illustration" bottom/>
  </AbsoluteFill>); };

export const KoreaFall: React.FC = () => { const s=S.kf; const m=s.marks; const f=useCurrentFrame(); const t=f/30;
  const years:number[]=(ser as any).years; const v:number[]=(ser as any)['South Korea'];
  const a=m.a, b=m.b, e=m.cc+m.d2;
  const yr = t<a ? 1960 : t<b ? 1960+23*Easing.out(Easing.quad)(Math.min(1,(t-a)/(b-a))) : 1983+41*Easing.inOut(Easing.sin)(Math.min(1,(t-b)/(e-b)));
  const X0=240, X1=1780, Y0=880, YT=250, vmax=6.5;
  const px=(y:number)=>X0+(y-1960)/64*(X1-X0), py=(val:number)=>Y0-val/vmax*(Y0-YT);
  const val=(y:number)=>{ const i=Math.min(63,Math.max(0,Math.floor(y-1960))); const fr=y-1960-i; return v[i]+(v[i+1]-v[i])*fr; };
  const pts:string[]=[]; for(let y=1960; y<=yr; y+=0.5) pts.push(`${px(y).toFixed(1)},${py(val(y)).toFixed(1)}`); pts.push(`${px(yr).toFixed(1)},${py(val(yr)).toFixed(1)}`);
  const line='M'+pts.join(' L'); const area=line+` L${px(yr)},${Y0} L${X0},${Y0} Z`;
  const cur=val(yr); const crossed = yr>=1983; const pulse=spring({frame:f-(s.start*0+b)*30,fps:30,config:{damping:8,mass:0.7}});
  const label = cur<1 ? cur.toFixed(2) : cur.toFixed(1);
  return (<Fade dur={s.dur}>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 60%, #14245A 0%, #0A1230 72%)'}}/>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      <defs><linearGradient id="kfA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3EA8FF" stopOpacity={0.45}/><stop offset="1" stopColor="#3EA8FF" stopOpacity={0}/></linearGradient>
        <radialGradient id="kfG"><stop offset="0" stopColor="#9BD3FF" stopOpacity={0.9}/><stop offset="1" stopColor="#3EA8FF" stopOpacity={0}/></radialGradient></defs>
      {Array.from({length:60},(_,i)=><circle key={i} cx={(i*937)%1920} cy={(i*541)%420} r={1+(i%3)*0.6} fill="#fff" opacity={0.2+((i*13)%10)/25}/>)}
      {[0,2,4,6].map(g=><g key={g}><line x1={X0} y1={py(g)} x2={X1} y2={py(g)} stroke="#fff" strokeWidth={1.5} opacity={0.10}/><text x={X0-24} y={py(g)+9} textAnchor="end" fontFamily="Inter" fontSize={36} fill="#B8C6EE">{g}</text></g>)}
      {[1960,1980,2000,2020].map(y=><text key={y} x={px(y)} y={Y0+48} textAnchor="middle" fontFamily="Inter" fontSize={36} fill="#B8C6EE">{y}</text>)}
      <line x1={X0} y1={py(2.1)} x2={X1} y2={py(2.1)} stroke="#FFD93B" strokeWidth={6} strokeDasharray="30 20"/>
      <text x={X1} y={py(2.1)-16} textAnchor="end" fontFamily="Inter" fontWeight={700} fontSize={42} fill="#FFD93B">2.1 replacement level</text>
      <path d={area} fill="url(#kfA)"/><path d={line} stroke="#3EA8FF" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={px(yr)} cy={py(cur)} r={46} fill="url(#kfG)"/><circle cx={px(yr)} cy={py(cur)} r={13} fill="#fff"/>
      {crossed && <g opacity={Math.min(1,pulse)}><circle cx={px(1983)} cy={py(2.1)} r={22*pulse+6} fill="none" stroke="#FFD93B" strokeWidth={5}/><circle cx={px(1983)} cy={py(2.1)} r={10} fill="#FFD93B"/>
        <text x={px(1983)-34} y={py(2.1)+78} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={54} fill="#FFD93B">1983</text><text x={px(1983)-34} y={py(2.1)+118} textAnchor="end" fontFamily="Inter" fontWeight={600} fontSize={34} fill="#F4F1EA">crosses 2.1</text></g>}
    </svg>
    <div style={{position:'absolute',left:70,top:60,fontFamily:BODY,fontWeight:700,fontSize:44,letterSpacing:6,color:C.ink,textTransform:'uppercase'}}>South Korea</div>
    <div style={{position:'absolute',left:70,top:120,fontFamily:HEAD,fontWeight:800,fontSize:120,lineHeight:1,color:C.amber}}>{Math.round(yr)}</div>
    <div style={{position:'absolute',right:90,top:70,textAlign:'right'}}><span style={{fontFamily:HEAD,fontWeight:800,fontSize:210,lineHeight:1,color: cur<2.1? C.blue : C.ink,textShadow:'0 6px 30px rgba(0,0,0,0.6)'}}>{label}</span>
      <div style={{fontFamily:BODY,fontWeight:600,fontSize:36,color:C.ink}}>children per woman</div></div>
    {(()=>{ const o=interpolate(f,[m.m3*30,m.m3*30+10],[0,1],clamp); return <div style={{position:'absolute',left:1000,top:400,opacity:o,transform:`scale(${0.9+0.1*o})`,background:'rgba(8,14,40,0.85)',border:'4px solid #FFD93B',borderRadius:22,padding:'18px 40px',fontFamily:HEAD,fontWeight:800,fontSize:70,color:'#FFD93B'}}>8× fewer than in 1960</div>; })()}
    <Tag text="Data: World Bank" bottom/>
  </Fade>); };
