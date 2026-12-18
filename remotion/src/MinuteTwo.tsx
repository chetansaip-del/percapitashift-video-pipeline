import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, Easing, spring} from 'remotion';
import tl from '../public/timeline6.json';
import ser from '../public/series_m2.json';
import {Sfx, Caption, Halftone, INK, BANG, FRED, SK, clampX} from './Comic';

const SH: any = {}; (tl as any).shots.forEach((s: any) => SH[s.id] = s);
const T = (id: string, m: string) => SH[id].start + SH[id].marks[m];
const S: any = ser;
const YEARS: number[] = S.years;
const LANES = ['Nigeria', 'Brazil', 'South Korea', 'India', 'China', 'Canada', 'France', 'United Kingdom', 'Italy', 'Germany', 'Japan'];
const LABEL: any = {'United Kingdom': 'U.K.'};
const SHIRT = ['#E8603C', '#4B7BEC', '#2FA36B', '#F2A93B', '#C0504D', '#8E6BD6', '#2BA3B8', '#D6568F', '#5E8C31', '#3A6EA5', '#E0883A'];
const FIN = 1300, X0 = 300, SCALE = 1000 / 4.8;
const LY = (i: number) => 216 + i * 72;
const xOf = (v: number) => v >= 2.1 ? FIN - (v - 2.1) * SCALE : FIN + Math.min(1, (2.1 - v) / 1.2) * 200;
const valAt = (c: string, yr: number) => { const i = Math.min(YEARS.length - 2, Math.max(0, Math.floor(yr - 1960))); const a = S[c][i], b = S[c][i + 1]; return a + (b - a) * (yr - 1960 - i); };

const CROSS: [string, number, string, string][] = [['Germany', 1970, 'e', 'de'], ['Canada', 1972, 'e', 'ca'], ['United Kingdom', 1973, 'e', 'uk'], ['Japan', 1974, 'e', 'jp'], ['France', 1975, 'e', 'fr'], ['Italy', 1976, 'e', 'it']];
const yearAt = (t: number) => {
  const k: [number, number][] = [[T('d', 'go'), 1960], ...CROSS.map(c => [T(c[2], c[3]), c[1]] as [number, number]), [SH['f'].start + SH['f'].dur - 0.4, 1977]];
  if (t <= k[0][0]) return 1960; if (t >= k[k.length - 1][0]) return 1977;
  for (let i = 0; i < k.length - 1; i++) if (t <= k[i + 1][0]) { const p = (t - k[i][0]) / (k[i + 1][0] - k[i][0]); return k[i][1] + (k[i + 1][1] - k[i][1]) * p; }
  return 1977;
};

type Shot = {t0: number; z: number; cx: number; cy: number; push?: number};
const RIG: Shot[] = [
  {t0: 0, z: 1, cx: 960, cy: 540},
  {t0: SH['b'].start + 0.2, z: 1.55, cx: 700, cy: 400},
  {t0: SH['b'].start + 6.0, z: 1.55, cx: 560, cy: 470},
  {t0: SH['c'].start, z: 1.55, cx: 1000, cy: 800},
  {t0: SH['d'].start, z: 1, cx: 960, cy: 540},
  {t0: SH['e'].start, z: 1.6, cx: 1250, cy: 880},
  {t0: SH['e'].start + 3.2, z: 1.2, cx: 1100, cy: 800},
  {t0: SH['e'].start + 7.4, z: 1.45, cx: 1200, cy: 830},
  {t0: SH['f'].start, z: 1, cx: 960, cy: 540},
  {t0: SH['g'].start, z: 1.2, cx: 820, cy: 430, push: 0.12},
  {t0: SH['g'].start + 3.0, z: 1.12, cx: 1080, cy: 590, push: 0.1},
  {t0: SH['g'].start + 5.6, z: 1.0, cx: 960, cy: 540, push: 0.1},
  {t0: SH['h'].start, z: 1, cx: 960, cy: 540},
];
const Rig: React.FC<{t: number; children: React.ReactNode}> = ({t, children}) => {
  let i = 0; for (let k = 0; k < RIG.length; k++) if (t >= RIG[k].t0) i = k;
  const sh = RIG[i]; const end = i + 1 < RIG.length ? RIG[i + 1].t0 : sh.t0 + 4;
  const p = Math.max(0, Math.min(1, (t - sh.t0) / (end - sh.t0)));
  const sc = sh.z * (1 + (sh.push ?? 0.05) * p);
  const cx = Math.max(960 / sc, Math.min(1920 - 960 / sc, sh.cx)), cy = Math.max(540 / sc, Math.min(1080 - 540 / sc, sh.cy));
  return <AbsoluteFill><div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cx * sc}px, ${540 - cy * sc}px) scale(${sc})`}}>{children}</div></AbsoluteFill>;
};

const Runner: React.FC<{x: number; y: number; i: number; ph: number; run: boolean; s: number; o: number}> = ({x, y, i, ph, run, s, o}) => {
  const sw = run ? Math.sin(ph) * 24 : 0, bob = run ? Math.abs(Math.sin(ph)) * -5 : 0;
  const skin = SK[i % 5], sh = SHIRT[i];
  return (<g transform={`translate(${x},${y + bob}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={36} rx={26} ry={6} fill={INK} opacity={0.18}/>
    {[-1, 1].map(d => <line key={d} x1={d * 7} y1={12} x2={d * 7 + sw * d} y2={34} stroke={INK} strokeWidth={9} strokeLinecap="round"/>)}
    {[-1, 1].map(d => <line key={'a' + d} x1={d * 14} y1={-2} x2={d * 22 - sw * d * 0.9} y2={10} stroke={INK} strokeWidth={8} strokeLinecap="round"/>)}
    <rect x={-15} y={-8} width={30} height={26} rx={9} fill={sh} stroke={INK} strokeWidth={4.5}/>
    <circle cx={0} cy={-26} r={22} fill={skin} stroke={INK} strokeWidth={4.5}/>
    {[-8, 8].map(d => <circle key={d} cx={d + 3} cy={-28} r={3.2} fill={INK}/>)}
    <path d="M-5 -17 Q3 -12 10 -17" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round"/>
    <path d={`M-22 -30 Q0 ${-52 - i % 3 * 3} 22 -30`} fill={['#1F1A24', '#5A3B2A', '#1F1A24', '#3B2A1E', '#1F1A24'][i % 5]} stroke={INK} strokeWidth={4}/>
  </g>);
};

export const RaceVideo: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30; const total = (tl as any).total;
  const go = T('d', 'go'); const yr = yearAt(t); const running = t >= go && t < SH['g'].start;
  const dim = t >= SH['g'].start; const KEEP = ['Nigeria', 'India', 'Brazil', 'South Korea', 'China'];
  const pop = (t0: number) => spring({frame: (t - t0) * 30, fps: 30, config: {damping: 11, mass: 0.6}});
  const crossed = CROSS.filter(c => t >= T(c[2], c[3]));
  const spoken: any = {Nigeria: ['a', 'x'], 'South Korea': ['b', 'kr'], India: ['b', 'in']};
  const showVal = (c: string) => t >= go || (c === 'Nigeria' && t >= T('b', 'ng')) || (c === 'South Korea' && t >= T('b', 'kr')) || (c === 'India' && t >= T('b', 'in'));
  const HM: any = {Nigeria: 'ng2', India: 'in2', Brazil: 'br2', 'South Korea': 'kr2', China: 'cn2'};
  const hop = (c: string) => { if (!HM[c]) return 0; const d = t - T('g', HM[c]); return d >= 0 && d < 0.5 ? Math.abs(Math.sin(d / 0.5 * Math.PI)) * 30 : 0; };
  const lanesNow = LANES.map((c, i) => {
    const v = valAt(c, yr); const x = xOf(v);
    const entry = pop(0.3 + i * 0.12);
    const hot = crossed.some(cc => cc[0] === c);
    const o = dim && !KEEP.includes(c) ? 0.28 : 1;
    return {c, i, v, x, entry, hot, o};
  });
  return (<AbsoluteFill style={{background: '#CFEFFF'}}>
    <div style={{position: 'absolute', inset: 0, opacity: interpolate(t, [0, 0.25], [0, 1], clampX)}}>
    <Rig t={t}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <rect width={1920} height={1080} fill="#BFE8FF"/>
        <rect y={190} width={1920} height={LANES.length * 72 + 8} fill="#E9B26A" stroke={INK} strokeWidth={6}/>
        {LANES.map((c, i) => <g key={c}>
          <rect x={0} y={LY(i) - 36} width={1920} height={72} fill={i % 2 ? '#F0C27F' : '#E5A95F'}/>
          {lanesNow[i].hot && <rect x={0} y={LY(i) - 36} width={1920} height={72} fill="#FFD93B" opacity={0.35}/>}
          <line x1={0} y1={LY(i) + 36} x2={1920} y2={LY(i) + 36} stroke={INK} strokeWidth={3} opacity={0.5}/>
        </g>)}
        {Array.from({length: 22}, (_, k) => <rect key={k} x={FIN - 12 + (k % 2) * 12} y={190 + k * 38} width={12} height={38} fill={k % 4 < 2 ? INK : '#fff'}/>)}
        <rect x={FIN - 12} y={190} width={24} height={LANES.length * 72 + 8} fill="none" stroke={INK} strokeWidth={5}/>
      </svg>
      <Halftone id="hr" color="#fff" op={0.14} size={22}/>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {lanesNow.map(({c, i, v, x, entry, o}) => {
          const lab = (LABEL[c] || c);
          return <g key={c} opacity={Math.min(1, entry * 1.6)}>
            <Runner x={x} y={LY(i) - 4 - hop(c)} i={i} ph={t * 22 + i} run={running || (dim && KEEP.includes(c))} s={0.82 * Math.max(0.01, entry)} o={o}/>
            <text x={x - 34} y={LY(i) + 4} textAnchor="end" fontFamily="Fredoka" fontWeight={700} fontSize={30} fill={INK} stroke="#FFF3D6" strokeWidth={7} paintOrder="stroke" opacity={o}>{lab}</text>
            {showVal(c) && <g transform={`translate(${x + 40},${LY(i) - 4})`} opacity={o}>
              <rect x={0} y={-17} width={70} height={34} rx={10} fill="#fff" stroke={INK} strokeWidth={4}/>
              <text x={35} y={8} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={26} fill={INK}>{v.toFixed(1)}</text></g>}
          </g>; })}
        <text x={FIN} y={176} textAnchor="middle" fontFamily="Bangers" fontSize={54} fill="#FFD93B" stroke={INK} strokeWidth={9} paintOrder="stroke" letterSpacing={2}>FINISH: 2.1</text>
      </svg>
      {CROSS.map(c => { const tt = T(c[2], c[3]); const i = LANES.indexOf(c[0]); return <Sfx key={c[0]} text="SNAP!" x={FIN + 90} y={LY(i) - 26} t={t} t0={tt} rot={-8} size={58} color="#fff" hold={0.75}/>; })}
    </Rig>
    <div style={{position: 'absolute', left: 50, top: 26, fontFamily: BANG, fontSize: 150, lineHeight: 1, color: '#FFD93B', WebkitTextStroke: `10px ${INK}`, paintOrder: 'stroke fill', textShadow: `7px 8px 0 ${INK}`}}>{Math.round(yr)}</div>
    <Caption text="BIRTHS PER WOMAN" x={430} y={44}/>
    <div style={{position: 'absolute', left: 430, top: 112, fontFamily: FRED, fontWeight: 700, fontSize: 30, color: INK, background: 'rgba(255,255,255,0.8)', borderRadius: 14, padding: '2px 14px', opacity: interpolate(t, [0, 0.5, go - 0.4, go], [0, 1, 1, 0], clampX)}}>Runner position = births per woman. Finish line = 2.1.</div>
    {crossed.length > 0 && <div style={{position: 'absolute', ...(dim ? {left: 40, top: 690} : {right: 40, top: 200}), width: 330, background: '#fff', border: `6px solid ${INK}`, borderRadius: 22, padding: '12px 18px', boxShadow: `6px 7px 0 ${INK}`, opacity: pop(T(CROSS[0][2], CROSS[0][3]))}}>
      <div style={{fontFamily: BANG, fontSize: 36, color: INK, letterSpacing: 1.5}}>UNDER 2.1 FOR GOOD</div>
      {crossed.map(c => <div key={c[0]} style={{display: 'flex', justifyContent: 'space-between', fontFamily: FRED, fontWeight: 700, fontSize: 34, color: INK, transform: `scale(${0.7 + 0.3 * pop(T(c[2], c[3]))})`, transformOrigin: 'left center'}}><span>{LABEL[c[0]] || c[0]}</span><span>{c[1]}</span></div>)}
    </div>}
    <Sfx text="ON YOUR MARKS!" x={960} y={640} t={t} t0={0.45} rot={-3} size={92} color="#fff" hold={1.7}/>
    <Sfx text="GO!" x={1100} y={600} t={t} t0={go} rot={-6} size={170} color="#FFD93B" hold={0.9}/>
    <Sfx text="NOT YET!" x={1300} y={480} t={t} t0={T('g', 'above')} rot={-5} size={120} color="#FFD93B" hold={2.4}/>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', opacity: pop(T('h', 'q')), transform: `scale(${0.9 + 0.1 * pop(T('h', 'q'))})`}}>
      <span style={{fontFamily: BANG, fontSize: 88, color: '#fff', WebkitTextStroke: `9px ${INK}`, paintOrder: 'stroke fill', textShadow: `6px 7px 0 ${INK}`, letterSpacing: 3}}>WHO CROSSES NEXT?</span></div>
    <div style={{position: 'absolute', right: 40, bottom: 10, fontFamily: FRED, fontWeight: 600, fontSize: 26, color: INK, background: 'rgba(255,255,255,0.85)', borderRadius: 14, padding: '2px 14px', opacity: (t >= T('b','ng')-2.8 && t < SH['c'].start) || t >= T('h','q') ? 0 : 1}}>Data: World Bank. Runners are illustrations.</div>
    </div>
  </AbsoluteFill>);
};
