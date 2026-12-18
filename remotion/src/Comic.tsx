import React from 'react';
import {AbsoluteFill, interpolate, spring, Easing} from 'remotion';
import '@fontsource/bangers/400.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
export const INK = '#1E1433';
export const BANG = "'Bangers', 'Comic Relief', sans-serif";
export const FRED = "'Fredoka', 'Inter', sans-serif";
export const clampX = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const SK = ['#F6D3B3', '#EDBE96', '#C98E65', '#8F5B3C', '#6B3F29'];

export const Fade: React.FC<{dur: number; f: number; children: React.ReactNode}> = ({dur, f, children}) =>
  <AbsoluteFill style={{opacity: interpolate(f, [0, 5, dur * 30 - 5, dur * 30], [0, 1, 1, 0], clampX)}}>{children}</AbsoluteFill>;

export const Halftone: React.FC<{id: string; color?: string; op?: number; size?: number}> = ({id, color = INK, op = 0.1, size = 16}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <defs><pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={size / 2} cy={size / 2} r={size * 0.22} fill={color}/></pattern></defs>
    <rect width={1920} height={1080} fill={`url(#${id})`} opacity={op}/>
  </svg>);

export type BP = {x: number; y: number; s?: number; skin?: string; hair?: string; style?: string; shirt?: string; kid?: boolean; glasses?: boolean;
  mood?: string; t: number; ph?: number; eat?: number; look?: number; phone?: boolean; apron?: string; stache?: boolean; tie?: string; blinkOff?: boolean; th?: number};

export const Bust: React.FC<BP> = ({x, y, s = 1, skin = SK[0], hair = '#1F1A24', style = 'short', shirt = '#4B7BEC', kid = false, glasses = false,
  mood = 'smile', t, ph = 0, eat = 0, look = 0, phone = false, apron, stache = false, tie, blinkOff, th = 260}) => {
  const bob = Math.sin(t * 2.4 + ph) * 3.5; const tilt = Math.sin(t * 1.3 + ph * 1.7) * 2.2;
  const cy = kid ? -88 : -96; const kb = kid ? 0.96 : 1;
  const bl = !blinkOff && ((t * 0.9 + ph) % 3.2) > 3.05 ? 0.1 : 1;
  const sw = 6; const st = {stroke: INK, strokeWidth: sw, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const mouth: Record<string, React.ReactNode> = {
    smile: <path d={`M-20 ${cy + 30} Q0 ${cy + 52} 20 ${cy + 30}`} fill="none" {...st} strokeWidth={5}/>,
    grin: <g><path d={`M-26 ${cy + 28} Q0 ${cy + 66} 26 ${cy + 28} Z`} fill="#7A1E2B" {...st} strokeWidth={5}/><path d={`M-18 ${cy + 28} L18 ${cy + 28} L14 ${cy + 36} L-14 ${cy + 36} Z`} fill="#fff"/></g>,
    flat: <path d={`M-14 ${cy + 38} L14 ${cy + 38}`} fill="none" {...st} strokeWidth={5}/>,
    sad: <path d={`M-18 ${cy + 44} Q0 ${cy + 28} 18 ${cy + 44}`} fill="none" {...st} strokeWidth={5}/>,
    oh: <ellipse cx={0} cy={cy + 38} rx={10} ry={13} fill="#7A1E2B" {...st} strokeWidth={5}/>,
    open: <g><ellipse cx={0} cy={cy + 40} rx={22} ry={19 + Math.sin(t * 12 + ph) * 5} fill="#7A1E2B" {...st} strokeWidth={5}/><ellipse cx={0} cy={cy + 50} rx={11} ry={6} fill="#E8727F"/></g>,
    chew: <ellipse cx={0} cy={cy + 38} rx={13} ry={4 + Math.abs(Math.sin(t * 7 + ph)) * 7} fill="#7A1E2B" {...st} strokeWidth={5}/>,
  };
  const fringe = <path d={`M-66 ${cy - 8} C-74 ${cy - 76} 74 ${cy - 76} 66 ${cy - 8} C48 ${cy - 30} 24 ${cy - 44} -2 ${cy - 42} C-30 ${cy - 38} -52 ${cy - 26} -66 ${cy - 8} Z`} fill={hair} {...st}/>;
  const eyeX = [-23, 23];
  const handEat = eat > 0 ? {x: 70 - 30 * eat, y: 100 - (100 - (cy + 74)) * eat} : null;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s})`}>
      {style === 'long' && <path d={`M-70 ${cy - 14} C-92 0 -84 60 -64 110 L64 110 C84 60 92 0 70 ${cy - 14} Z`} fill={hair} {...st}/>}
      {style === 'bob' && <path d={`M-74 ${cy - 8} C-86 ${cy + 50} -66 ${cy + 68} -52 ${cy + 68} L52 ${cy + 68} C66 ${cy + 68} 86 ${cy + 50} 74 ${cy - 8} Z`} fill={hair} {...st}/>}
      {style === 'bun' && <circle cx={0} cy={cy - 74} r={27} fill={hair} {...st}/>}
      {style === 'pig' && [-1, 1].map(d => <circle key={d} cx={d * 80} cy={cy + 8} r={23} fill={hair} {...st}/>)}
      <g transform={`scale(${kb},1)`}>
        <path d={`M-80 ${th} L-80 34 Q-80 -4 -38 -10 L38 -10 Q80 -4 80 34 L80 ${th} Z`} fill={shirt} {...st}/>
        {apron && <path d={`M-46 ${th} L-46 20 Q0 40 46 20 L46 ${th} Z`} fill={apron} {...st} strokeWidth={5}/>}
        {tie && <path d="M0 -8 L-12 14 L0 60 L12 14 Z" fill={tie} {...st} strokeWidth={4}/>}
      </g>
      <rect x={-17} y={cy + 52} width={34} height={44} fill={skin} {...st} strokeWidth={5}/>
      <path d={`M-22 -10 Q0 18 22 -10`} fill={skin} {...st} strokeWidth={5}/>
      <g transform={`rotate(${tilt} 0 ${cy + 40})`}>
        {[-1, 1].map(d => <circle key={d} cx={d * 62} cy={cy + 6} r={13} fill={skin} {...st} strokeWidth={5}/>)}
        <circle cx={0} cy={cy} r={62} fill={skin} {...st}/>
        {style === 'bald' ? [-1, 1].map(d => <circle key={d} cx={d * 56} cy={cy - 14} r={13} fill={hair} {...st} strokeWidth={4}/>) : fringe}
        {eyeX.map((ex, i) => <g key={i}><ellipse cx={ex + look * 3} cy={cy + 6} rx={8.5} ry={11 * bl} fill={INK}/><circle cx={ex + look * 3 + 3} cy={cy + 2} r={3.2 * bl} fill="#fff"/></g>)}
        {[-1, 1].map(d => <path key={d} d={`M${d * 23 - 14} ${cy - 18 + (mood === 'sad' ? d * -3 : 0)} Q${d * 23} ${cy - 28} ${d * 23 + 14} ${cy - 18 + (mood === 'sad' ? d * 3 : 0)}`} fill="none" stroke={hair === '#E8E4EE' ? '#9a96a6' : hair} strokeWidth={5.5} strokeLinecap="round"/>)}
        {glasses && eyeX.map((ex, i) => <circle key={i} cx={ex} cy={cy + 6} r={21} fill="#fff" fillOpacity={0.28} {...st} strokeWidth={4}/>)}
        {glasses && <path d={`M-2 ${cy + 4} L2 ${cy + 4}`} {...st} strokeWidth={4}/>}
        {[-1, 1].map(d => <ellipse key={d} cx={d * 40} cy={cy + 24} rx={11} ry={7} fill="#F28B82" opacity={0.5}/>)}
        <path d={`M-3 ${cy + 16} Q0 ${cy + 24} 4 ${cy + 16}`} fill="none" {...st} strokeWidth={3.5}/>
        {stache && <path d={`M-26 ${cy + 28} Q-12 ${cy + 18} 0 ${cy + 26} Q12 ${cy + 18} 26 ${cy + 28} Q12 ${cy + 36} 0 ${cy + 30} Q-12 ${cy + 36} -26 ${cy + 28} Z`} fill={hair} {...st} strokeWidth={3}/>}
        {mouth[mood] || mouth.smile}
      </g>
      {handEat && <g>
        <path d={`M64 24 Q${100} 60 ${handEat.x} ${handEat.y}`} fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round"/>
        <path d={`M64 24 Q${100} 60 ${handEat.x} ${handEat.y}`} fill="none" stroke={shirt} strokeWidth={28} strokeLinecap="round"/>
        <line x1={handEat.x} y1={handEat.y} x2={handEat.x - 36} y2={handEat.y - 30} stroke={INK} strokeWidth={5} strokeLinecap="round"/>
        <circle cx={handEat.x} cy={handEat.y} r={16} fill={skin} {...st} strokeWidth={5}/></g>}
      {phone && <g>
        {[-1, 1].map(d => <g key={d}><path d={`M${d * 66} 24 Q${d * 84} 70 ${d * 38} 70`} fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round"/><path d={`M${d * 66} 24 Q${d * 84} 70 ${d * 38} 70`} fill="none" stroke={shirt} strokeWidth={28} strokeLinecap="round"/></g>)}
        <rect x={-34} y={cy + 56} width={68} height={104} rx={12} fill="#CFE9FF" {...st}/>
        {[-1, 1].map(d => <circle key={d} cx={d * 36} cy={cy + 130} r={15} fill={skin} {...st} strokeWidth={5}/>)}</g>}
    </g>);
};

export const Table: React.FC<{cx: number; top: number; w: number; topC?: string; frontC?: string; h?: number}> = ({cx, top, w, topC = '#C98F54', frontC = '#9C6A3A', h = 360}) => (
  <g>
    <path d={`M${cx - w / 2 + 40} ${top} L${cx + w / 2 - 40} ${top} L${cx + w / 2} ${top + 56} L${cx - w / 2} ${top + 56} Z`} fill={topC} stroke={INK} strokeWidth={7} strokeLinejoin="round"/>
    <rect x={cx - w / 2} y={top + 56} width={w} height={h} fill={frontC} stroke={INK} strokeWidth={7}/>
    <path d={`M${cx - w / 2 + 30} ${top + 18} L${cx + w / 2 - 30} ${top + 18}`} stroke="#fff" strokeOpacity={0.25} strokeWidth={5} strokeLinecap="round"/>
    {[0.3, 0.55, 0.8].map(k => <path key={k} d={`M${cx - w / 2 + 6} ${top + 56 + h * k * 0.6} L${cx + w / 2 - 6} ${top + 56 + h * k * 0.6}`} stroke={INK} strokeOpacity={0.22} strokeWidth={5}/>)}
  </g>);

export const Bowl: React.FC<{x: number; y: number; s?: number; full?: boolean; c?: string}> = ({x, y, s = 1, full = true, c = '#E8603C'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {full && <path d="M-26 -4 Q0 -34 26 -4 Z" fill="#FFF8E8" stroke={INK} strokeWidth={5} strokeLinejoin="round"/>}
    <path d="M-32 -4 L32 -4 Q30 26 0 30 Q-30 26 -32 -4 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round"/>
    <ellipse cx={0} cy={-4} rx={32} ry={7} fill={full ? '#FFF8E8' : '#4A3A5C'} stroke={INK} strokeWidth={5}/>
  </g>);

export const Sfx: React.FC<{text: string; x: number; y: number; t: number; t0: number; rot?: number; color?: string; size?: number; hold?: number}> = ({text, x, y, t, t0, rot = -6, color = '#FFD93B', size = 96, hold = 1.3}) => {
  const p = spring({frame: (t - t0) * 30, fps: 30, config: {damping: 8, mass: 0.6}});
  const o = interpolate(t, [t0, t0 + 0.05, t0 + hold, t0 + hold + 0.25], [0, 1, 1, 0], clampX);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${p})`, opacity: o, fontFamily: BANG, fontSize: size, color, letterSpacing: 3, whiteSpace: 'nowrap',
    WebkitTextStroke: `${size * 0.1}px ${INK}`, paintOrder: 'stroke fill', textShadow: `5px 6px 0 ${INK}`}}>{text}</div>;
};

export const Bubble: React.FC<{text: string; x: number; y: number; t: number; t0: number; dir?: number; size?: number; hold?: number; w?: number}> = ({text, x, y, t, t0, dir = 1, size = 40, hold = 1.8, w = 360}) => {
  const p = spring({frame: (t - t0) * 30, fps: 30, config: {damping: 11, mass: 0.6}});
  const o = interpolate(t, [t0, t0 + 0.05, t0 + hold, t0 + hold + 0.2], [0, 1, 1, 0], clampX);
  return <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translate(-50%,-100%) scale(${p})`, transformOrigin: `${50 - dir * 25}% 100%`, opacity: o}}>
    <div style={{background: '#fff', border: `6px solid ${INK}`, borderRadius: 34, padding: '14px 22px', fontFamily: FRED, fontWeight: 700, fontSize: size, color: INK, textAlign: 'center', lineHeight: 1.1, boxShadow: `6px 7px 0 ${INK}`}}>{text}</div>
    <svg width={60} height={50} style={{position: 'absolute', left: `calc(50% - ${dir * 40}px - 30px)`, bottom: -42}}><path d={`M10 0 L${30 + dir * 14} 44 L52 0 Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round"/><path d="M14 -3 L50 -3" stroke="#fff" strokeWidth={8}/></svg>
  </div>;
};

export const Burst: React.FC<{x: number; y: number; r?: number; t: number; t0: number; color?: string; children: React.ReactNode; rot?: number}> = ({x, y, r = 150, t, t0, color = '#FFD93B', children, rot = -8}) => {
  const p = spring({frame: (t - t0) * 30, fps: 30, config: {damping: 9, mass: 0.7}});
  const pts = Array.from({length: 28}, (_, i) => { const a = i / 28 * Math.PI * 2; const rr = i % 2 ? r * 0.78 : r; return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`; }).join(' ');
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, transform: `rotate(${rot}deg) scale(${p})`, opacity: Math.min(1, p * 1.5)}}>
    <svg width={r * 2} height={r * 2} viewBox={`${-r} ${-r} ${r * 2} ${r * 2}`} style={{position: 'absolute'}}><polygon points={pts} fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round"/></svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>{children}</div></div>;
};

export const Caption: React.FC<{text: string; x?: number; y?: number}> = ({text, x = 50, y = 46}) => (
  <div style={{position: 'absolute', left: x, top: y, background: '#FFD93B', border: `6px solid ${INK}`, padding: '8px 22px', fontFamily: BANG, fontSize: 46, color: INK, letterSpacing: 2, boxShadow: `6px 6px 0 ${INK}`, transform: 'rotate(-1.5deg)'}}>{text}</div>);
