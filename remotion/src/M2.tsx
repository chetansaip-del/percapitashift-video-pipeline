import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame} from 'remotion';
import tl from '../public/timeline2.json';
import series from '../public/series.json';
import {Tag, Fade, Person, SKIN, C, HEAD, BODY} from './Flat';

const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const S: Record<string, any> = Object.fromEntries((tl.shots as any[]).map(s => [s.id, s]));
const COL: Record<string,string> = {India:'#FFA23A', Brazil:'#5BD68A', Nigeria:'#FF6FA5', 'South Korea':'#3EA8FF', China:'#FF5A5A', 'United States':'#E8ECF8', Japan:'#B58CFF', Germany:'#35E0D0'};
const X0=260, XW=1300, Y0=920, YS=93.75;
const xOf=(yr:number)=>X0+(yr-1960)/10*XW; const yOf=(v:number)=>Y0-v*YS;
const val = (name:string, yr:number) => { const a=(series as any)[name]; const i=Math.min(a.length-2,Math.max(0,Math.floor(yr-1960))); const fr=yr-1960-i; return a[i]+(a[i+1]-a[i])*Math.min(1,Math.max(0,fr)); };

export const Dinner: React.FC = () => { const s=S.s8; const f=useCurrentFrame(); const t=f/30;
  const z = 1+0.12*interpolate(t,[0,s.dur],[0,1],clamp);
  const fam = [{x:300,k:'p',sh:'#3EA8FF',sk:SKIN[1]},{x:470,k:'c',sh:'#FFD93B',sk:SKIN[1]},{x:620,k:'c',sh:'#7BD88F',sk:SKIN[0]},{x:770,k:'c',sh:'#B58CFF',sk:SKIN[1]},{x:920,k:'c',sh:'#FF9F6B',sk:SKIN[0]},{x:1070,k:'c',sh:'#5BD6D6',sk:SKIN[2]},{x:1220,k:'c',sh:'#FF8FB5',sk:SKIN[1]},{x:1400,k:'p',sh:'#FF6F61',sk:SKIN[0]}];
  return (<Fade dur={s.dur}>
    <AbsoluteFill style={{background:'linear-gradient(180deg,#5B3445 0%,#C77B4B 70%,#7A4636 100%)'}}/>
    <svg width={1920} height={1080} style={{position:'absolute'}}><g transform={`translate(960,640) scale(${z}) translate(-960,-640)`}>
      <defs><radialGradient id="cone"><stop offset="0" stopColor="#FFE6A8" stopOpacity={0.75}/><stop offset="1" stopColor="#FFE6A8" stopOpacity={0}/></radialGradient></defs>
      <rect x={1380} y={110} width={380} height={300} rx={14} fill="#1A2350"/><path d="M1570 110 V410 M1380 260 H1760" stroke="#D9955E" strokeWidth={10}/><rect x={1380} y={110} width={380} height={300} rx={14} fill="none" stroke="#D9955E" strokeWidth={12}/>
      <line x1={960} y1={0} x2={960} y2={150} stroke="#3A2230" strokeWidth={6}/><path d="M860 220 Q960 100 1060 220 Z" fill="#E9A768"/>
      <ellipse cx={960} cy={560} rx={760} ry={420} fill="url(#cone)"/>
      {fam.map((p,i)=>{ const bob=Math.sin(t*3.2+i*1.3)*7; return <Person key={i} x={p.x} y={(p.k==='p'?850:880)+bob} s={p.k==='p'?2.1:1.7} shirt={p.sh} skin={p.sk}/>; })}
      <rect x={140} y={700} width={1640} height={380} rx={24} fill="#B5663A"/><rect x={140} y={690} width={1640} height={34} rx={17} fill="#E3A06A"/>
      {[330,600,870,1140,1410].map((x,i)=><g key={i}><ellipse cx={x} cy={760} rx={90} ry={22} fill="#FFF1DC"/><ellipse cx={x} cy={756} rx={56} ry={13} fill="#E8B27C"/></g>)}
      <ellipse cx={960} cy={745} rx={130} ry={28} fill="#FFF1DC"/><path d="M880 740 Q960 650 1040 740 Z" fill="#E9A768"/>
    </g></svg>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)'}}/>
    <Tag text="1960" color={C.amber}/><Tag text="" />
    <div style={{position:'absolute',left:0,right:0,top:70,textAlign:'center',fontFamily:HEAD,fontWeight:800,fontSize:120,color:C.ink,textShadow:'0 6px 30px rgba(0,0,0,0.6)',opacity:interpolate(t,[0.3,0.8],[0,1],clamp)}}>8 countries</div>
    <div style={{position:'absolute',left:60,top:100,fontFamily:BODY,fontSize:24,color:'#fff'}}></div>
  </Fade>); };

export const RaceChart: React.FC = () => { const f=useCurrentFrame(); const t=f/30; const T0=S.s9.start;
  const o10=S.s10.start-T0, o11=S.s11.start-T0, o12=S.s12.start-T0;
  const pops: Record<string,number> = {India:S.s9.marks.m1, Brazil:S.s9.marks.m2, Nigeria:S.s9.marks.m3, 'South Korea':S.s9.marks.m4, China:S.s9.marks.m5, 'United States':S.s9.marks.m6,
     Japan:o10+S.s10.marks.m1, Germany:o10+S.s10.marks.m2};
  const m11=S.s11.marks;
  const year = t<o11+0.25 ? 1960 :
    t<o11+m11.m1+0.6*m11.d1 ? interpolate(t,[o11+0.25,o11+m11.m1+0.6*m11.d1],[1960,1963],clamp) :
    t<o12 ? interpolate(t,[o11+m11.m1+0.6*m11.d1,o12-0.1],[1963,1969],clamp) :
    interpolate(t,[o12,o12+3.1],[1969,1969.5],{...clamp,easing:Easing.out(Easing.cubic)});
  const lineIn = interpolate(t,[0.2,0.9],[0,1],clamp);
  // camera: slow push on Germany/2.1 line in s12
  const cz = interpolate(t,[o12,o12+5.5],[1,1.5],{...clamp,easing:Easing.inOut(Easing.sin)});
  const gx = xOf(year), gy = yOf(val('Germany',year)); const fx = interpolate(cz,[1,1.5],[960,gx]), fy = interpolate(cz,[1,1.5],[540,gy]);
  const names = Object.keys(pops).filter(n=>t>=pops[n]);
  // labels with collision avoidance
  const lab = names.map(n=>({n, y:yOf(val(n,year)), v:val(n,year)})).sort((a,b)=>a.y-b.y);
  for (let i=1;i<lab.length;i++) if (lab[i].y-lab[i-1].y<36) lab[i].y=lab[i-1].y+36;
  const showFrom = (n:string)=> t>=pops[n];
  const path = (n:string) => { const a=(series as any)[n]; let d=`M${xOf(1960)},${yOf(a[0])}`; for(let yr=1961; yr<=Math.floor(year); yr++) d+=` L${xOf(yr)},${yOf(a[yr-1960])}`; d+=` L${xOf(year)},${yOf(val(n,year))}`; return d; };
  const breathe = interpolate(t,[o12+3.2,S.s12.start-T0+S.s12.dur],[0,0.55],clamp);
  return (<AbsoluteFill>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 50%, #12215C 0%, ${C.bg} 78%)`}}/>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      <defs><filter id="gl"><feGaussianBlur stdDeviation="8"/></filter></defs>
      <g transform={`translate(960,540) scale(${cz}) translate(${-fx},${-fy})`}>
        {[0,2,4,6,8].map(v=><g key={v}><line x1={X0} y1={yOf(v)} x2={X0+XW+120} y2={yOf(v)} stroke="#2A3868" strokeWidth={2}/><text x={X0-20} y={yOf(v)+10} textAnchor="end" fontFamily={BODY} fontSize={28} fill="#8EA0D8">{v}</text></g>)}
        {Array.from({length:11},(_,i)=><text key={i} x={xOf(1960+i)} y={960} textAnchor="middle" fontFamily={BODY} fontSize={26} fill="#8EA0D8">{1960+i}</text>)}
        <g opacity={lineIn}>
          <line x1={X0} y1={yOf(2.1)} x2={X0+(XW+120)*lineIn} y2={yOf(2.1)} stroke={C.yellow} strokeWidth={12} strokeDasharray="30 20" filter="url(#gl)" opacity={0.65}/>
          <line x1={X0} y1={yOf(2.1)} x2={X0+(XW+120)*lineIn} y2={yOf(2.1)} stroke={C.yellow} strokeWidth={6} strokeDasharray="30 20"/>
          <text x={X0+10} y={yOf(2.1)+52} fontFamily={BODY} fontWeight={700} fontSize={30} fill={C.yellow}>2.1 replacement level</text></g>
        {names.map(n=>{ const k=Math.min(1,(t-pops[n])/0.35); const hero=n==='Germany'; const x=xOf(year), y=yOf(val(n,year));
          return <g key={n}><path d={path(n)} stroke={COL[n]} strokeWidth={hero?9:6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k}/>
            <circle cx={x} cy={y} r={(hero?14:11)*(0.4+0.6*k) + 10*(1-k)} fill={COL[n]}/>
            {k<1 && <circle cx={x} cy={y} r={14+50*k} fill="none" stroke={COL[n]} strokeWidth={4} opacity={1-k}/>}</g>; })}
        {lab.map(l=><g key={l.n} opacity={Math.min(1,(t-pops[l.n])/0.3)}><text x={xOf(year)+28} y={l.y+10} fontFamily={BODY} fontWeight={700} fontSize={32} fill={COL[l.n]}>{l.n}  <tspan fill="#fff">{l.v.toFixed(1)}</tspan></text></g>)}
      </g>
    </svg>
    <div style={{position:'absolute',right:80,top:50,fontFamily:HEAD,fontWeight:800,fontSize:150,color:C.ink,opacity:0.92}}>{Math.floor(year)}</div>
    <div style={{position:'absolute',left:60,top:50,fontFamily:BODY,fontWeight:700,fontSize:40,color:C.ink}}>Births per woman</div>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at center, rgba(0,0,0,0) 40%, rgba(0,0,0,${breathe}) 100%)`}}/>
  </AbsoluteFill>); };

export const M2Video: React.FC = () => (<AbsoluteFill style={{background:'#000'}}>
  <div style={{position:'absolute',inset:0}}>
    <Seq from={0} dur={S.s8.dur}><Dinner/></Seq>
    <Seq from={S.s9.start} dur={S.s9.dur+S.s10.dur+S.s11.dur+S.s12.dur}><RaceChart/></Seq>
  </div></AbsoluteFill>);
import {Sequence} from 'remotion';
const Seq: React.FC<{from:number;dur:number;children:React.ReactNode}> = ({from,dur,children}) => <Sequence from={Math.round(from*30)} durationInFrames={Math.round(dur*30)}>{children}</Sequence>;
