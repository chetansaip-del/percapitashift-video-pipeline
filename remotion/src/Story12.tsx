import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing, spring} from 'remotion';
import tl3 from '../public/timeline5.json';
import ser from '../public/series.json';
import {Bust, Table, Bowl, Sfx, Bubble, Burst, Caption, Fade, Halftone, INK, BANG, FRED, SK, clampX} from './Comic';

const SH: any = {}; (tl3 as any).shots.forEach((s: any) => SH[s.id] = s);
const ease = Easing.inOut(Easing.sin);

type Shot = {t0: number; z: number; cx: number; cy: number};
const Rig: React.FC<{t: number; shots?: Shot[]; children: React.ReactNode}> = ({t, shots, children}) => {
  if (!shots) return <AbsoluteFill>{children}</AbsoluteFill>;
  let i = 0; for (let k = 0; k < shots.length; k++) if (t >= shots[k].t0) i = k;
  const sh = shots[i]; const end = i + 1 < shots.length ? shots[i + 1].t0 : sh.t0 + 3;
  const p = Math.max(0, Math.min(1, (t - sh.t0) / (end - sh.t0)));
  const sc = sh.z * (1 + 0.06 * p);
  const maxX = 1920 - 960 / sc, minX = 960 / sc, maxY = 1080 - 540 / sc, minY = 540 / sc;
  const cx = Math.max(minX, Math.min(maxX, sh.cx)), cy = Math.max(minY, Math.min(maxY, sh.cy));
  return <AbsoluteFill><div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cx * sc}px, ${540 - cy * sc}px) scale(${sc})`}}>{children}</div></AbsoluteFill>;
};
const RIG_1960: Shot[] = [{t0: 0, z: 1, cx: 960, cy: 540}, {t0: 2.6, z: 1.55, cx: 960, cy: 600}, {t0: 4.5, z: 1, cx: 960, cy: 540}];
const RIG_NG: Shot[] = [{t0: 0, z: 1, cx: 960, cy: 540}, {t0: 2.4, z: 1.5, cx: 960, cy: 620}, {t0: 4.3, z: 1, cx: 960, cy: 540}];
const RIG_1983: Shot[] = [{t0: 0, z: 1, cx: 960, cy: 540}, {t0: 2.2, z: 1.5, cx: 1050, cy: 640}];
const RIG_2024: Shot[] = [{t0: 0, z: 1, cx: 960, cy: 540}, {t0: 2.6, z: 1.7, cx: 960, cy: 650}, {t0: 4.1, z: 1, cx: 960, cy: 540}, {t0: 5.6, z: 1.4, cx: 700, cy: 650}];

const Tile: React.FC<{x: number; y: number; t: number; t0: number; rot: number; bg: string; label: string; children: React.ReactNode}> = ({x, y, t, t0, rot, bg, label, children}) => {
  const p = spring({frame: (t - t0) * 30, fps: 30, config: {damping: 10, mass: 0.7}});
  const bob = Math.sin((t - t0) * 2 + x) * 5 * Math.min(1, Math.max(0, t - t0));
  return (<div style={{position: 'absolute', left: x - 215, top: y - 215 + bob, width: 430, transform: `rotate(${rot * p}deg) scale(${p})`, opacity: Math.min(1, p * 1.6)}}>
    <svg width={430} height={430} viewBox="0 0 430 430" style={{position: 'absolute', left: 0, top: 0}}>
      <defs><clipPath id={'cp' + label.replace(/ /g, '')}><rect x={8} y={8} width={414} height={414} rx={44}/></clipPath></defs>
      <rect x={20} y={24} width={410} height={410} rx={44} fill={INK}/>
      <rect x={8} y={8} width={414} height={414} rx={44} fill={bg}/>
      <g clipPath={`url(#cp${label.replace(/ /g, '')})`}>{children}</g>
      <rect x={8} y={8} width={414} height={414} rx={44} fill="none" stroke={INK} strokeWidth={9}/>
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center'}}><span style={{display: 'inline-block', background: '#FFD93B', border: `6px solid ${INK}`, padding: '4px 20px', fontFamily: BANG, fontSize: 44, color: INK, letterSpacing: 2, boxShadow: `5px 5px 0 ${INK}`, transform: 'rotate(-1.5deg)'}}>{label}</span></div>
  </div>);
};
const Crib: React.FC<{t: number}> = ({t}) => (<g>
  <line x1={215} y1={0} x2={215} y2={92} stroke={INK} strokeWidth={5}/>
  {[[-80, 130, '#FFD93B'], [0, 160, '#7FD0F5'], [80, 124, '#F08A6B']].map(([dx, ln, c], i) => <g key={i} transform={`rotate(${Math.sin(t * 1.6 + i) * 6},215,92)`}><line x1={215} y1={92} x2={215 + (dx as number)} y2={ln as number} stroke={INK} strokeWidth={4}/><circle cx={215 + (dx as number)} cy={(ln as number) + 18} r={20} fill={c as string} stroke={INK} strokeWidth={5}/></g>)}
  <rect x={70} y={250} width={290} height={34} rx={8} fill="#F9F2E3" stroke={INK} strokeWidth={6}/>
  <rect x={78} y={238} width={274} height={16} rx={7} fill="#CFE9F0" stroke={INK} strokeWidth={5}/>
  {Array.from({length: 9}, (_, i) => <line key={i} x1={84 + i * 33} y1={160} x2={84 + i * 33} y2={296} stroke={INK} strokeWidth={8} strokeLinecap="round"/>)}
  <rect x={64} y={156} width={302} height={14} rx={7} fill="#B9814A" stroke={INK} strokeWidth={6}/>
  <path d="M84 300 L84 356 M346 300 L346 356" stroke={INK} strokeWidth={12} strokeLinecap="round"/>
  <g transform="translate(300,208) rotate(-8)"><rect x={-62} y={-24} width={124} height={50} rx={8} fill="#E4674F" stroke={INK} strokeWidth={5}/><text x={0} y={13} textAnchor="middle" fontFamily="Bangers" fontSize={34} fill="#fff" stroke={INK} strokeWidth={1.5}>FOR SALE</text></g>
</g>);
const ShopCard: React.FC<{t: number}> = ({t}) => (<g>
  <rect x={50} y={110} width={330} height={260} fill="#F4E9CF" stroke={INK} strokeWidth={7}/>
  <path d="M40 110 L390 110 L372 190 L58 190 Z" fill="#E4674F" stroke={INK} strokeWidth={7} strokeLinejoin="round"/>
  {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${58 + i * 62.8} 110 L${58 + i * 62.8 + 31.4} 110 L${58 + i * 62.8 + 27} 190 L${58 + i * 62.8 - 4} 190 Z`} fill="#fff" opacity={0.9}/>)}
  <rect x={150} y={210} width={130} height={160} fill="#8FB8C9" stroke={INK} strokeWidth={7}/>
  {Array.from({length: 7}, (_, i) => <line key={i} x1={150} y1={236 + i * 22} x2={280} y2={236 + i * 22} stroke={INK} strokeWidth={5}/>)}
  <path d="M170 60 q45 -30 90 0 L260 100 L170 100 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round"/>
  <path d="M184 76 q31 20 62 0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round"/>
  <g transform={`translate(215,228) rotate(${Math.sin(t * 2.2) * 7})`}><line x1={0} y1={-18} x2={0} y2={0} stroke={INK} strokeWidth={5}/><rect x={-66} y={0} width={132} height={52} rx={9} fill="#FFD93B" stroke={INK} strokeWidth={6}/><text x={0} y={38} textAnchor="middle" fontFamily="Bangers" fontSize={40} fill={INK}>CLOSED</text></g>
  <rect x={0} y={370} width={430} height={60} fill="#7A7488"/>
</g>);
const ClassCard: React.FC<{t: number}> = ({t}) => (<g>
  <rect x={50} y={50} width={330} height={150} rx={10} fill="#2E6E55" stroke={INK} strokeWidth={8}/>
  <rect x={50} y={190} width={330} height={14} fill="#B9814A" stroke={INK} strokeWidth={6}/>
  <text x={215} y={140} textAnchor="middle" fontFamily="Patrick Hand, Fredoka" fontWeight={700} fontSize={64} fill="#F4F1EA" opacity={0.92}>1 2 3</text>
  <rect x={0} y={300} width={430} height={130} fill="#C98F54"/>
  {[95, 215, 335].map((x, i) => <g key={i}><rect x={x - 60} y={250} width={120} height={22} rx={6} fill="#E8B27A" stroke={INK} strokeWidth={6}/><path d={`M${x - 46} 272 L${x - 52} 340 M${x + 46} 272 L${x + 52} 340`} stroke={INK} strokeWidth={8} strokeLinecap="round"/><rect x={x - 34} y={288} width={68} height={12} rx={5} fill="#D9A15F" stroke={INK} strokeWidth={5}/></g>)}
  {[0, 1, 2].map(i => <circle key={i} cx={90 + ((t * 18 + i * 120) % 260)} cy={230 + Math.sin(t + i * 2) * 26 + i * 20} r={4} fill="#fff" opacity={0.7}/>)}
</g>);
const Night: React.FC<{t: number}> = ({t}) => (<AbsoluteFill>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><linearGradient id="nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141C48"/><stop offset="1" stopColor="#5B4F9E"/></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#nk)"/>
    <circle cx={1580} cy={190} r={90} fill="#FFF1B8" stroke={INK} strokeWidth={8}/>
    {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 211) % 1900 + 20} cy={(i * 97) % 420 + 30} r={3 + (i % 3)} fill="#fff" opacity={0.5 + 0.4 * Math.sin(t * 1.5 + i)}/>)}
    {Array.from({length: 17}, (_, i) => { const h = 260 + ((i * 53) % 220); const rise = Math.min(1, Math.max(0, (t - 0.05 * i) / 0.6)); const x = i * 118 - 20, y = 1080 - h * (1 - (1 - rise) ** 3);
      return <g key={i}><rect x={x} y={y} width={106} height={h} fill={i % 2 ? '#1B2455' : '#232C66'} stroke={INK} strokeWidth={6}/>
        {Array.from({length: Math.floor(h / 46)}, (_, k) => <rect key={k} x={x + 14 + (k % 2) * 46} y={y + 16 + k * 44} width={24} height={18} fill={((i * 5 + k * 3) % 7) < 3 ? '#FFE27A' : '#2F3A78'}/>)}</g>; })}
  </svg>
  <Halftone id="hk" color="#8EA2FF" op={0.1}/>
</AbsoluteFill>);
const Consequences: React.FC<{t: number; dur: number; m: any}> = ({t, dur, m}) => (
  <AbsoluteFill>
    <Night t={t}/>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.05 * (t / dur)})`, transformOrigin: '960px 560px'}}>
      <Tile x={330} y={470} t={t} t0={m.crib - 0.05} rot={-3} bg="#FFD9E2" label="EMPTY CRIBS"><Crib t={t}/></Tile>
      <Tile x={960} y={450} t={t} t0={m.shop - 0.05} rot={2} bg="#FFE9A8" label="CLOSED SHOPS"><ShopCard t={t}/></Tile>
      <Tile x={1590} y={470} t={t} t0={m.class - 0.05} rot={-2} bg="#CFE8FF" label="QUIET CLASSROOMS"><ClassCard t={t}/></Tile>
    </div>
    <Caption text="SEOUL, TODAY"/>
    <div style={{position: 'absolute', right: 40, bottom: 18, fontFamily: FRED, fontWeight: 600, fontSize: 28, color: '#fff', opacity: 0.85}}>Illustrations</div>
  </AbsoluteFill>);

const Steam: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g opacity={0.8}>{[-1, 0, 1].map(i => <path key={i} d={`M${x + i * 26} ${y} q ${10 + Math.sin(t * 2 + i) * 8} -26 0 -52 q -10 -26 0 -52`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7}/>)}</g>);

const Pot: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g>
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-70 -50 L70 -50 Q76 20 40 36 L-40 36 Q-76 20 -70 -50 Z" fill="#8E8AA6" stroke={INK} strokeWidth={6} strokeLinejoin="round"/>
      <ellipse cx={0} cy={-50} rx={70} ry={14} fill="#D9A15F" stroke={INK} strokeWidth={6}/>
      <path d="M-70 -40 L-92 -34 M70 -40 L92 -34" stroke={INK} strokeWidth={9} strokeLinecap="round"/>
    </g>
    <Steam x={x} y={y - 60 * s} t={t}/>
  </g>);

type P = Partial<React.ComponentProps<typeof Bust>> & {x: number; row: number};
const crowd = (list: P[], t: number, loud: number) => (
  <g>
    {[0, 1].map(row => <g key={row}>{list.filter(p => p.row === row).map((p, i) => {
      const ph = (p.x * 0.013) % 6; const e = Math.max(0, Math.min(1, (Math.sin(t * 2.6 + ph * 2) - 0.25) * 1.8));
      const open = Math.sin(t * 3.1 + ph) > 1 - loud * 0.9;
      return <Bust key={i} {...(p as any)} y={row ? 640 : 710} s={row ? 0.85 : 1.05} t={t} ph={ph} eat={p.kid ? e : 0} mood={open ? 'open' : (p.kid ? 'chew' : 'smile')}/>;
    })}</g>)}
  </g>);

const Cam: React.FC<{t: number; dur: number; children: React.ReactNode; z?: number; ox?: number; oy?: number}> = ({t, dur, children, z = 0.06, ox = 960, oy = 560}) => (
  <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + z * (t / dur)})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</div>);

const Badge: React.FC<{t: number; t0: number; big: string; small: string; x?: number; y?: number; size?: number}> = ({t, t0, big, small, x = 1640, y = 190, size = 150}) => (
  <Burst x={x} y={y} r={170} t={t} t0={t0}>
    <div style={{fontFamily: BANG, fontSize: size, lineHeight: 0.95, color: INK}}>{big}</div>
    <div style={{fontFamily: FRED, fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.05, width: 190}}>{small}</div></Burst>);

const kidsA = (): P[] => [
  {x: 380, row: 0, style: 'short', shirt: '#6D8FD6', glasses: true, hair: '#1F1A24', skin: SK[0]},
  {x: 700, row: 0, kid: true, style: 'pig', shirt: '#F08A6B', skin: SK[1]},
  {x: 1220, row: 0, kid: true, style: 'short', shirt: '#7CBF7A', skin: SK[0]},
  {x: 1540, row: 0, style: 'bun', shirt: '#B85C7A', apron: '#F4E9CF', skin: SK[1]},
  {x: 560, row: 1, kid: true, style: 'short', shirt: '#E9B949', skin: SK[1]},
  {x: 860, row: 1, kid: true, style: 'bob', shirt: '#8A78D6', skin: SK[0]},
  {x: 1080, row: 1, kid: true, style: 'short', shirt: '#E4674F', skin: SK[0]},
  {x: 1380, row: 1, kid: true, style: 'long', shirt: '#4FB3B8', skin: SK[1]},
];
const kidsNG = (): P[] => [
  {x: 380, row: 0, style: 'short', shirt: '#2E9E6B', skin: SK[3], hair: '#14101A'},
  {x: 700, row: 0, kid: true, style: 'pig', shirt: '#F2B134', skin: SK[4], hair: '#14101A'},
  {x: 1220, row: 0, kid: true, style: 'short', shirt: '#E4674F', skin: SK[3], hair: '#14101A'},
  {x: 1540, row: 0, style: 'bun', shirt: '#D9467A', apron: '#F6D56A', skin: SK[4], hair: '#14101A'},
  {x: 560, row: 1, kid: true, style: 'bob', shirt: '#3E8DE0', skin: SK[3], hair: '#14101A'},
  {x: 860, row: 1, kid: true, style: 'short', shirt: '#F08A6B', skin: SK[4], hair: '#14101A'},
  {x: 1080, row: 1, kid: true, style: 'pig', shirt: '#7CBF7A', skin: SK[3], hair: '#14101A'},
  {x: 1380, row: 1, kid: true, style: 'short', shirt: '#9A6AD6', skin: SK[4], hair: '#14101A'},
];

const Wall1960: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#E8C487"/>
    <rect y={560} width={1920} height={520} fill="#B9814A"/><rect y={556} width={1920} height={10} fill={INK}/>
    <rect x={150} y={120} width={380} height={330} fill="#2A3768" stroke={INK} strokeWidth={9}/>
    <circle cx={420} cy={220} r={36} fill="#FFF1B8" stroke={INK} strokeWidth={5}/>
    {[0, 1, 2].map(i => <line key={'v' + i} x1={150 + (i + 1) * 95} y1={120} x2={150 + (i + 1) * 95} y2={450} stroke={INK} strokeWidth={8}/>)}
    {[1, 2].map(i => <line key={'h' + i} x1={150} y1={120 + i * 110} x2={530} y2={120 + i * 110} stroke={INK} strokeWidth={8}/>)}
    <rect x={1330} y={130} width={330} height={170} fill="#F6E7C3" stroke={INK} strokeWidth={8}/>
    <path d="M1360 170 q60 -40 120 0 t120 0 M1360 230 q60 -40 120 0 t120 0" fill="none" stroke="#B44" strokeWidth={8} strokeLinecap="round"/>
    <line x1={960} y1={0} x2={960} y2={110} stroke={INK} strokeWidth={6}/>
    <circle cx={960} cy={140} r={230} fill="#FFE9A0" opacity={0.28}/><circle cx={960} cy={140} r={120} fill="#FFE9A0" opacity={0.35}/>
    <path d="M930 118 Q960 80 990 118 Q1000 160 960 168 Q920 160 930 118 Z" fill="#FFE27A" stroke={INK} strokeWidth={6}/>
  </g>);

const Home1960: React.FC<{t: number; dur: number; m: any; bare?: boolean; ng?: boolean}> = ({t, dur, m, bare, ng}) => {
  const list = ng ? kidsNG() : kidsA();
  const loud = bare ? 0.7 : (ng ? 0.75 : interpolate(t, [0, 3.5], [0.25, 0.9], clampX));
  const bg = ng ? (
    <g><rect width={1920} height={1080} fill="#FFC857"/><rect y={560} width={1920} height={520} fill="#3C9E6A"/><rect y={556} width={1920} height={10} fill={INK}/>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => <path key={i} d={`M${i * 200 + 40} 30 l60 60 l-60 60 l-60 -60 Z`} fill="#F28A3C" stroke={INK} strokeWidth={5} opacity={0.5}/>)}
      <circle cx={380} cy={250} r={120} fill="#FFF0A0" stroke={INK} strokeWidth={8}/>
      <rect x={1330} y={130} width={330} height={200} fill="#7FD0F0" stroke={INK} strokeWidth={8}/><path d="M1330 330 L1500 200 L1660 330 Z" fill="#4FA860" stroke={INK} strokeWidth={8}/></g>) : <Wall1960/>;
  return (<AbsoluteFill>
    <Rig t={t} shots={bare ? undefined : (ng ? RIG_NG : RIG_1960)}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>{bg}</svg>
    <Halftone id={ng ? 'hn' : 'h60'} op={0.1}/>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {crowd(list, t, loud)}
        <Table cx={960} top={768} w={1660} topC={ng ? '#E58A3C' : '#C98F54'} frontC={ng ? '#B85F2A' : '#9C6A3A'}/>
        {list.map((p, i) => <Bowl key={i} x={p.x} y={p.row ? 784 : 802} s={p.row ? 0.66 : 0.92} c={ng ? '#3E8DE0' : '#E8603C'}/>)}
        <Pot x={960} y={806} t={t} s={1.0}/>
      </svg>
      {!bare && !ng && <>
        <Sfx text="CLINK!" x={420} y={380} t={t} t0={0.7} rot={-8} size={90}/>
        <Sfx text="SLURP!" x={1500} y={400} t={t} t0={1.6} rot={7} size={90} color="#7FE0C0"/>
        <Bubble text="MORE RICE!" x={1130} y={470} t={t} t0={2.4} dir={-1} w={330}/>
        <Bubble text="THAT'S MINE!" x={720} y={470} t={t} t0={3.3} dir={1} w={360}/>
        <Bubble text="Quiet, kids!" x={1540} y={480} t={t} t0={5} dir={-1} w={320} size={36}/>
        </>}
      {!bare && ng && <>
        <Bubble text="ME FIRST!" x={700} y={470} t={t} t0={1.2} w={320}/>
        <Bubble text="More, please!" x={1230} y={470} t={t} t0={2.4} dir={-1} w={340}/>
        </>}
    </Rig>
    {!bare && !ng && <><Badge t={t} t0={m.w_six - 0.05} big="6" small="children per woman" y={210}/><Caption text="SEOUL, 1960"/></>}
    {!bare && ng && <><Badge t={t} t0={m.w_four - 0.05} big="4+" small="children per woman" y={210}/><Caption text="NIGERIA, TODAY"/></>}
  </AbsoluteFill>);
};

const Home1983: React.FC<{t: number; dur: number; m: any}> = ({t, dur, m}) => (
  <AbsoluteFill><Rig t={t} shots={RIG_1983}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <rect width={1920} height={1080} fill="#A8D5B8"/><rect y={600} width={1920} height={480} fill="#7BA38A"/><rect y={596} width={1920} height={10} fill={INK}/>
      <rect x={160} y={300} width={300} height={250} rx={18} fill="#8A6A48" stroke={INK} strokeWidth={8}/><rect x={186} y={324} width={210} height={190} rx={22} fill="#CFE9F0" stroke={INK} strokeWidth={7}/>
      <path d="M270 300 L230 220 M340 300 L380 220" stroke={INK} strokeWidth={7} strokeLinecap="round"/>
      <path d="M210 360 q40 -20 80 0 t80 0" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7}/>
      <rect x={1180} y={140} width={240} height={290} fill="#fff" stroke={INK} strokeWidth={8}/><rect x={1180} y={140} width={240} height={70} fill="#E4674F" stroke={INK} strokeWidth={8}/>
      <text x={1300} y={194} textAnchor="middle" fontFamily="Bangers" fontSize={58} fill="#fff" stroke={INK} strokeWidth={2}>1983</text>
      {Array.from({length: 12}, (_, i) => <rect key={i} x={1200 + (i % 4) * 54} y={235 + Math.floor(i / 4) * 62} width={44} height={50} fill="#EDEFF5" stroke={INK} strokeWidth={3}/>)}
      <line x1={960} y1={0} x2={960} y2={130} stroke={INK} strokeWidth={6}/><path d="M880 210 Q960 90 1040 210 Z" fill="#FFB347" stroke={INK} strokeWidth={7}/>
      <circle cx={960} cy={230} r={200} fill="#FFE9A0" opacity={0.22}/>
    </svg>
    <Halftone id="h83" op={0.09}/>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[{x: 640, kid: false, style: 'short', shirt: '#E9E3D0', tie: '#C0392B', glasses: true, skin: SK[0]}, {x: 880, kid: true, style: 'short', shirt: '#4B7BEC', skin: SK[1]},
          {x: 1120, kid: true, style: 'pig', shirt: '#F08A6B', skin: SK[0]}, {x: 1360, kid: false, style: 'bob', shirt: '#C98BD6', skin: SK[1]}].map((p, i) => {
          const ph = i * 1.7; const e = Math.max(0, Math.min(1, (Math.sin(t * 2.2 + ph * 2) - 0.2) * 1.8));
          return <Bust key={i} {...(p as any)} y={710} s={1.1} t={t} ph={ph} eat={p.kid ? e : 0} mood={p.kid ? 'chew' : 'smile'}/>;})}
        <Table cx={1000} top={768} w={1200} topC="#E8B27A" frontC="#B7834F"/>
        {[640, 880, 1120, 1360].map((x, i) => <Bowl key={i} x={x} y={802} s={0.92}/>)}
        <Pot x={1000} y={806} t={t} s={0.85}/>
      </svg>
      <Bubble text="Eat well, kids!" x={1360} y={500} t={t} t0={m.cozy + 0.2} dir={-1} w={380}/>
      <Sfx text="CLINK!" x={900} y={400} t={t} t0={0.8} rot={-6} size={80}/>
    </Rig>
      <Badge t={t} t0={m.w_two - 0.05} big="2" small="children per woman"/>
      <Caption text="SEOUL, 1983"/>
  </AbsoluteFill>);

const Home2024: React.FC<{t: number; dur: number; m: any; bare?: boolean}> = ({t, dur, m, bare}) => (
  <AbsoluteFill><Rig t={t} shots={bare ? undefined : RIG_2024}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs><linearGradient id="sk24" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2350"/><stop offset="1" stopColor="#6A5BA8"/></linearGradient></defs>
      <rect width={1920} height={1080} fill="#2D3768"/><rect y={620} width={1920} height={460} fill="#232B55"/><rect y={616} width={1920} height={10} fill={INK}/>
      <rect x={1120} y={90} width={640} height={420} fill="url(#sk24)" stroke={INK} strokeWidth={10}/>
      {[[1150, 300, 80, 210], [1250, 220, 100, 290], [1370, 330, 90, 180], [1480, 180, 110, 330], [1610, 280, 90, 230]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill="#171E45" stroke={INK} strokeWidth={5}/>
        {Array.from({length: Math.floor(h / 40)}, (_, k) => <rect key={k} x={x + 12 + (k % 2) * 38} y={y + 14 + k * 38} width={20} height={16} fill={((i * 7 + k * 3) % 5) < 2 ? '#FFE27A' : '#2F3A78'}/>)}</g>)}
      <line x1={1440} y1={90} x2={1440} y2={510} stroke={INK} strokeWidth={8}/>
      <circle cx={400} cy={220} r={86} fill="#F4F1EA" stroke={INK} strokeWidth={8}/><path d="M400 220 L400 160 M400 220 L444 240" stroke={INK} strokeWidth={8} strokeLinecap="round"/>
      {[0, 1, 2].map(i => <rect key={i} x={260 + i * 140} y={380} width={110} height={90} fill="#3C4885" stroke={INK} strokeWidth={6} strokeDasharray="14 10"/>)}
    </svg>
    <Halftone id="h24" color="#8EA2FF" op={0.12}/>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[520, 740, 1180, 1400].map((x, i) => <g key={i}><rect x={x - 80} y={500} width={160} height={290} rx={30} fill="#4A5799" stroke={INK} strokeWidth={7}/><rect x={x - 60} y={524} width={120} height={200} rx={22} fill="#6F7CC4" opacity={0.6}/></g>)}
        <g transform="translate(1180,520)"><ellipse cx={0} cy={0} rx={52} ry={30} fill="#E9A15B" stroke={INK} strokeWidth={6}/><circle cx={-36} cy={-18} r={24} fill="#E9A15B" stroke={INK} strokeWidth={6}/><path d="M-52 -34 L-48 -54 L-34 -40 M-24 -38 L-16 -54 L-10 -34" fill="#E9A15B" stroke={INK} strokeWidth={5} strokeLinejoin="round"/><path d="M-46 -16 q6 4 12 0" stroke={INK} strokeWidth={4} fill="none"/></g>
        <Bust x={960} y={700} s={1.3} t={t} skin={SK[1]} style="bun" shirt="#9AA6F0" mood={((t % 6) > 4.6) ? 'oh' : 'flat'} phone look={0} ph={1}/>
        <Table cx={960} top={790} w={1500} topC="#B4BEEA" frontC="#7F8AD0"/>
        <g transform="translate(1180,826)"><path d="M-30 -6 L30 -6 L22 30 L-22 30 Z" fill="#F4F1EA" stroke={INK} strokeWidth={5}/><rect x={-30} y={-16} width={60} height={12} fill="#E4674F" stroke={INK} strokeWidth={5}/></g>
        <Steam x={1180} y={806} t={t}/>
        <circle cx={960} cy={640} r={190} fill="#BFE4FF" opacity={0.12}/>
      </svg>
      {!bare && <>
        <Sfx text="tick..." x={470} y={330} t={t} t0={1.0} rot={-6} size={62} color="#BFD0FF" hold={0.9}/>
        <Sfx text="tock..." x={470} y={330} t={t} t0={2.3} rot={5} size={62} color="#BFD0FF" hold={0.9}/>
        <Sfx text="Zzz" x={1180} y={440} t={t} t0={3.2} rot={-6} size={70} color="#E9C8A5" hold={2.5}/>
      </>}
    </Rig>
    {!bare && <>
        <Badge t={t} t0={m.w_one - 0.05} big="0.75" small="children per woman" size={104}/>
        <Burst x={420} y={760} r={150} t={t} t0={m.w_eight - 0.05} color="#7FE0C0" rot={7}><div style={{fontFamily: BANG, fontSize: 92, color: INK, lineHeight: 0.9}}>8×</div><div style={{fontFamily: BANG, fontSize: 50, color: INK, lineHeight: 0.9}}>FEWER</div></Burst>
        <Caption text="SEOUL, TODAY"/></>}
  </AbsoluteFill>);

const Open: React.FC<{t: number; dur: number; m: any}> = ({t, dur, m}) => {
  const k = 0.7; const pw = 930, ph = 760;
  const panel = (left: number, rot: number, inner: React.ReactNode, cap: string) => (
    <div style={{position: 'absolute', left, top: 110, width: pw, height: ph, border: `10px solid ${INK}`, overflow: 'hidden', transform: `rotate(${rot}deg)`, background: '#000', boxShadow: `12px 14px 0 ${INK}`}}>
      <div style={{position: 'absolute', left: -(1920 * k - pw) / 2, top: 0, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: '0 0'}}>{inner}</div>
      <Caption text={cap} x={18} y={16}/></div>);
  const pop = (t0: number) => interpolate(t, [t0, t0 + 0.2], [0, 1], clampX);
  return (<AbsoluteFill style={{background: '#F6EBD3'}}>
    <Halftone id="ho" op={0.14} size={20}/>
    {panel(30, -1.2, <Home1960 t={t} dur={dur} m={m} bare/>, 'SEOUL, 1960')}
    {panel(960, 1.0, <Home2024 t={t} dur={dur} m={m} bare/>, 'SEOUL, TODAY')}
    <Burst x={960} y={500} r={150} t={t} t0={m.yrs} color="#FFD93B" rot={-6}><div style={{fontFamily: BANG, fontSize: 96, color: INK, lineHeight: 0.9}}>64</div><div style={{fontFamily: BANG, fontSize: 44, color: INK, lineHeight: 0.9}}>YEARS</div></Burst>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', opacity: pop(m.q), transform: `scale(${0.9 + 0.1 * pop(m.q)})`}}>
      <span style={{fontFamily: BANG, fontSize: 82, color: '#fff', WebkitTextStroke: `8px ${INK}`, paintOrder: 'stroke fill', textShadow: `6px 7px 0 ${INK}`, letterSpacing: 3}}>WHERE DID THE CHILDREN GO?</span></div>
  </AbsoluteFill>);
};

const KS: number[] = (ser as any)['South Korea'];
const YX = (y: number) => 330 + (y - 1960) / 64 * 1260, VY = (v: number) => 840 - v / 6 * 560;
const pathD = (() => { let d = ''; for (let i = 0; i < KS.length; i++) d += (i ? ' L' : 'M') + YX(1960 + i).toFixed(1) + ' ' + VY(KS[i]).toFixed(1); return d; })();
const valAt = (yr: number) => { const i = Math.min(63, Math.max(0, Math.floor(yr - 1960))); return KS[i] + (KS[i + 1] - KS[i]) * (yr - 1960 - i); };
const Slide: React.FC<{t: number; dur: number; m: any}> = ({t, dur, m}) => {
  const t0 = m.w_six - 0.15, tmid = m.w_two + 0.35, t1 = m.w_one + 0.4;
  const yearAt = (tt: number) => tt <= t0 ? 1960 : tt <= tmid ? 1960 + 23 * Easing.in(Easing.quad)((tt - t0) / (tmid - t0)) : 1983 + 41 * Easing.out(Easing.quad)(Math.min(1, (tt - tmid) / (t1 - tmid)));
  const yr = yearAt(t); const v = valAt(yr);
  const tc = tmid;
  const kx = YX(yr), ky = VY(v); const ang = Math.atan2(VY(valAt(yr + 1)) - ky, YX(yr + 1) - kx) * 57.3;
  const legs = [1960, 1970, 1980, 1990, 2000, 2010, 2020].map(y => <line key={y} x1={YX(y)} y1={VY(valAt(y)) + 10} x2={YX(y)} y2={880} stroke={INK} strokeWidth={12} strokeLinecap="round"/>);
  return (<AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs><linearGradient id="skS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FD0F5"/><stop offset="1" stopColor="#E2F6FF"/></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#skS)"/>
      {[[300, 150], [900, 110], [1500, 170]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(t * 0.4 + i) * 18},${y})`}><ellipse cx={0} cy={0} rx={110} ry={36} fill="#fff" stroke={INK} strokeWidth={6}/><ellipse cx={-50} cy={-26} rx={52} ry={34} fill="#fff" stroke={INK} strokeWidth={6}/><ellipse cx={14} cy={-14} rx={70} ry={30} fill="#fff"/></g>)}
      <rect y={880} width={1920} height={200} fill="#7ED36F"/><rect y={876} width={1920} height={10} fill={INK}/>
      {legs}
      <path d={pathD} fill="none" stroke={INK} strokeWidth={52} strokeLinecap="round" strokeLinejoin="round"/>
      <path d={pathD} fill="none" stroke="#FF5A4F" strokeWidth={36} strokeLinecap="round" strokeLinejoin="round"/>
      <path d={pathD} fill="none" stroke="#fff" strokeWidth={6} strokeOpacity={0.55} strokeLinecap="round" transform="translate(0,-9)"/>
      <path d={`M${YX(1960) - 70} 880 L${YX(1960) - 40} ${VY(KS[0]) - 40} M${YX(1960) - 6} 880 L${YX(1960) + 4} ${VY(KS[0]) - 40}`} stroke={INK} strokeWidth={10} strokeLinecap="round"/>
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <line key={i} x1={YX(1960) - 62 + i * 7} y1={870 - i * ((870 - VY(KS[0]) + 30) / 8)} x2={YX(1960) - 10 + i * 1} y2={870 - i * ((870 - VY(KS[0]) + 30) / 8)} stroke={INK} strokeWidth={8}/>)}
      <line x1={250} y1={VY(2.1)} x2={1700} y2={VY(2.1)} stroke={INK} strokeWidth={16} strokeDasharray="44 24"/>
      <line x1={250} y1={VY(2.1)} x2={1700} y2={VY(2.1)} stroke="#FFD93B" strokeWidth={9} strokeDasharray="44 24"/>
      <g transform={`translate(${kx},${ky - 58}) rotate(${ang * 0.7})`}><Bust x={0} y={0} s={0.46} kid th={90} style="short" shirt="#4B7BEC" skin={SK[1]} t={t} mood="open" blinkOff/>
        <path d="M-34 18 L-60 -30 M34 18 L60 -30" stroke={INK} strokeWidth={14} strokeLinecap="round"/><path d="M-34 18 L-60 -30 M34 18 L60 -30" stroke="#4B7BEC" strokeWidth={8} strokeLinecap="round"/><circle cx={-60} cy={-32} r={9} fill={SK[1]} stroke={INK} strokeWidth={4}/><circle cx={60} cy={-32} r={9} fill={SK[1]} stroke={INK} strokeWidth={4}/></g>
      {[1960, 1980, 2000, 2020].map(y => <text key={y} x={YX(y)} y={968} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill={INK}>{y}</text>)}
      <text x={1700} y={VY(2.1) - 22} textAnchor="end" fontFamily="Fredoka" fontWeight={700} fontSize={44} fill={INK} stroke="#fff" strokeWidth={8} paintOrder="stroke">2.1 = steady population</text>
    </svg>
    <Halftone id="hs" color="#fff" op={0.2} size={22}/>
    <div style={{position: 'absolute', left: 60, top: 30, fontFamily: BANG, fontSize: 170, lineHeight: 1, color: '#FFD93B', WebkitTextStroke: `10px ${INK}`, paintOrder: 'stroke fill', textShadow: `7px 8px 0 ${INK}`}}>{Math.round(yr)}</div>
    <div style={{position: 'absolute', right: 70, top: 20, textAlign: 'right'}}><div style={{fontFamily: BANG, fontSize: 190, lineHeight: 1, color: '#fff', WebkitTextStroke: `10px ${INK}`, paintOrder: 'stroke fill', textShadow: `7px 8px 0 ${INK}`}}>{v < 1 ? v.toFixed(2) : v.toFixed(1)}</div>
      <div style={{fontFamily: FRED, fontWeight: 700, fontSize: 38, color: INK}}>children per woman</div></div>
    <Sfx text="WHEEE!" x={kx + 40} y={ky - 230} t={t} t0={t0 + 0.2} rot={-8} size={84} color="#fff" hold={1.2}/>
    <Burst x={960} y={330} r={150} t={t} t0={m.w_sixty - 0.05} color="#FFD93B" rot={-6}><div style={{fontFamily: BANG, fontSize: 96, color: INK, lineHeight: 0.9}}>64</div><div style={{fontFamily: BANG, fontSize: 44, color: INK, lineHeight: 0.9}}>YEARS</div></Burst>
    <Sfx text="CROSSED THE LINE!" x={1000} y={VY(2.1) - 130} t={t} t0={tc} rot={-5} size={80} color="#FFD93B" hold={1.4}/>
    <Caption text="SOUTH KOREA" y={40} x={760}/>
    <div style={{position: 'absolute', right: 60, bottom: 18, fontFamily: FRED, fontWeight: 600, fontSize: 28, color: INK}}>Data: World Bank</div>
  </AbsoluteFill>);
};

const Bowls: React.FC<{t: number; dur: number; m: any}> = ({t, dur, m}) => {
  const n = Math.round(interpolate(t, [m.m0 + 0.3, m.w_one81], [0, 81], {...clampX, easing: Easing.out(Easing.quad)}));
  return (<AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><rect width={1920} height={1080} fill="#FFE9B8"/></svg>
    <Halftone id="hb" op={0.12} size={22}/>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: 160}, (_, i) => { const c = i % 16, r = Math.floor(i / 16); const empty = i < n;
        const wob = empty ? Math.sin(t * 3 + i * 0.7) * 5 * interpolate(t, [m.w_one81, m.w_one81 + 0.6], [0, 1], clampX) : 0;
        return <Bowl key={i} x={200 + c * 100} y={310 + r * 74 + wob} s={0.95} full={!empty} c={empty ? '#3E8DE0' : '#E8603C'}/>; })}
    </svg>
    <div style={{position: 'absolute', left: 60, top: 40, fontFamily: BANG, fontSize: 130, lineHeight: 1, color: '#fff', WebkitTextStroke: `9px ${INK}`, paintOrder: 'stroke fill', textShadow: `6px 7px 0 ${INK}`}}>{n} <span style={{fontSize: 70}}>of 160 countries</span></div>
    <div style={{position: 'absolute', left: 66, top: 190, fontFamily: FRED, fontWeight: 700, fontSize: 40, color: INK}}>empty bowl = below the line (about 2.1 children per woman)</div>
    <Sfx text="WHO'S NEXT?" x={1480} y={110} t={t} t0={m.q} rot={-4} size={110} color="#FFD93B" hold={5}/>
  </AbsoluteFill>);
};

const Scene: React.FC<{id: string; children: (t: number, dur: number, m: any) => React.ReactNode}> = ({id, children}) => {
  const f = useCurrentFrame(); const s = SH[id]; const t = f / 30;
  return <Fade dur={s.dur} f={f}>{children(t, s.dur, s.marks)}</Fade>;
};
export const StoryVideo: React.FC = () => {
  const seq = (id: string, fn: (t: number, d: number, m: any) => React.ReactNode) => (
    <Sequence key={id} from={Math.round(SH[id].start * 30)} durationInFrames={Math.round(SH[id].dur * 30)}><Scene id={id}>{fn}</Scene></Sequence>);
  return (<AbsoluteFill style={{background: '#000'}}>
    {seq('k', (t, d, m) => <Consequences t={t} dur={d} m={m}/>)}
    {seq('o', (t, d, m) => <Open t={t} dur={d} m={m}/>)}
    {seq('c1', (t, d, m) => <Home1960 t={t} dur={d} m={m}/>)}
    {seq('c2', (t, d, m) => <Home1983 t={t} dur={d} m={m}/>)}
    {seq('c3', (t, d, m) => <Home2024 t={t} dur={d} m={m}/>)}
    {seq('c4', (t, d, m) => <Slide t={t} dur={d} m={m}/>)}
    {seq('c5', (t, d, m) => <Home1960 t={t} dur={d} m={m} ng/>)}
    {seq('c6', (t, d, m) => <Bowls t={t} dur={d} m={m}/>)}
  </AbsoluteFill>);
};
