const Dust = React.memo(({t, tint}:{t:number; tint:string}) => (
  <g>{Array.from({length:70},(_,i)=>{ const x=(i*379)%1920 + Math.sin(t*0.4+i)*34, y=((i*211)%900) + ((t*10*(1+i%3))%140);
    return <circle key={i} cx={x} cy={y%1000} r={1.2+(i%4)*0.9} fill={tint} opacity={0.14+0.14*Math.sin(t*1.3+i)}/>; })}</g>));

const Room: React.FC<{mix:number; t:number; babies:(i:number)=>number; nurses?:React.ReactNode; front?:React.ReactNode; cam:{z:number;cx:number;cy:number}}> = ({mix,t,babies,nurses,front,cam}) => {
  const p = pal(mix); const lightA = 0.16+0.26*mix; const beamC = mix>0.5 ? '#FFD9A0' : '#9CC6FF';
  const sway = Math.sin(t*0.7)*0.02;
  return (<svg width={1920} height={1080} style={{position:'absolute'}}>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.wallTop}/><stop offset="1" stopColor={p.wallBot}/></linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.floorTop}/><stop offset="1" stopColor={p.floorBot}/></linearGradient>
      <radialGradient id="lamp"><stop offset="0" stopColor="#FFE3B0" stopOpacity={0.6*mix+0.2}/><stop offset="1" stopColor="#FFE3B0" stopOpacity={0}/></radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={beamC} stopOpacity={lightA}/><stop offset="1" stopColor={beamC} stopOpacity={0}/></linearGradient>
      <linearGradient id="metalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={p.metal}/><stop offset="0.5" stopColor="#fff" stopOpacity={0.8}/><stop offset="1" stopColor={p.metal}/></linearGradient>
      <linearGradient id="tubG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.85}/><stop offset="0.4" stopColor={p.tub} stopOpacity={0.7}/><stop offset="1" stopColor={p.tubStroke} stopOpacity={0.55}/></linearGradient>
      <linearGradient id="mattG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.mattress}/><stop offset="1" stopColor={p.metal}/></linearGradient>
      <radialGradient id="swG" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor={p.swaddle}/></radialGradient>
      <radialGradient id="swG2" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor="#E7DCCB"/></radialGradient>
      <radialGradient id="skinG" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#FBDDBF"/><stop offset="1" stopColor="#D9A07A"/></radialGradient>
      <linearGradient id="coralG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FF8A78"/><stop offset="1" stopColor="#E9594B"/></linearGradient>
      <linearGradient id="navyG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4A5CA8"/><stop offset="1" stopColor="#2A376F"/></linearGradient>
      <linearGradient id="hairG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4A3532"/><stop offset="1" stopColor="#1E1414"/></linearGradient>
      <filter id="blur2"><feGaussianBlur stdDeviation="2.2"/></filter>
      <filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <g transform={`translate(960,540) scale(${cam.z}) translate(${-cam.cx},${-cam.cy})`}>
      <rect x={-300} y={-200} width={2520} height={760} fill="url(#wall)"/>
      <rect x={-300} y={330} width={2520} height={212} fill="#000" opacity={0.10}/>
      <path d="M-300 330 H2220" stroke="#fff" strokeWidth={5} opacity={0.18}/>
      {Array.from({length:14},(_,i)=><path key={i} d={`M${-200+i*190} 336 V540`} stroke="#000" strokeWidth={2} opacity={0.12}/>)}
      <rect x={-300} y={540} width={2520} height={900} fill="url(#floor)"/>
      {Array.from({length:22},(_,i)=><path key={i} d={`M960 540 L${-1500+i*190} 1500`} stroke="#fff" strokeWidth={1.5} opacity={0.05}/>)}
      {[560,590,630,690,780,920,1120].map(y=><path key={y} d={`M-300 ${y} H2220`} stroke="#fff" strokeWidth={1.5} opacity={0.06}/>)}
      {/* windows */}
      {[[1300,470],[290,330]].map(([wx,ww],k)=>(<g key={k} opacity={k?0.85:1}>
        <rect x={wx} y={80} width={ww} height={330} rx={14} fill={p.sky}/>
        {mix<0.5 && <g opacity={1-mix*2}>{k===0 && <circle cx={wx+ww-90} cy={150} r={34} fill="#F6F1D5"/>}{Array.from({length:12},(_,i)=><circle key={i} cx={wx+30+(i*83)%(ww-60)} cy={110+(i*47)%250} r={2} fill="#fff" opacity={0.7}/>)}</g>}
        <path d={`M${wx+ww/2} 80 V410 M${wx} 245 H${wx+ww}`} stroke={p.tubStroke} strokeWidth={9} opacity={0.9}/>
        <rect x={wx} y={80} width={ww} height={330} rx={14} fill="none" stroke={p.tubStroke} strokeWidth={13}/>
        <rect x={wx-26} y={60} width={32} height={380} fill="#fff" opacity={0.10}/><rect x={wx+ww-6} y={60} width={32} height={380} fill="#fff" opacity={0.10}/>
      </g>))}
      {/* beams */}
      <g style={{mixBlendMode:'screen'}}>
        <polygon points="1330,100 1500,100 760,880 480,880" fill="url(#beam)" transform={`rotate(${sway*30} 1400 100)`}/>
        <polygon points="1560,100 1740,100 1330,860 1010,860" fill="url(#beam)" opacity={0.8}/>
        <polygon points="320,100 440,100 120,820 -120,820" fill="url(#beam)" opacity={0.55}/>
        <polygon points="1300,560 1760,560 1560,1080 760,1080" fill={beamC} opacity={0.07+0.10*mix}/>
      </g>
      {[300,960,1620].map(x=><g key={x}><rect x={x-130} y={22} width={260} height={14} rx={7} fill="#F7F3EE" opacity={0.85}/><ellipse cx={x} cy={30} rx={310} ry={270} fill="url(#lamp)"/></g>)}
      <g transform="translate(110,150)"><rect width={170} height={120} rx={8} fill="#000" opacity={0.25}/><rect x={8} y={8} width={154} height={104} rx={4} fill={p.tubStroke} opacity={0.35}/><circle cx={55} cy={60} r={22} fill="#fff" opacity={0.35}/><path d="M80 90 q30 -50 70 -10" stroke="#fff" strokeWidth={6} fill="none" opacity={0.35}/></g>
      <g filter="url(#blur2)">{CRIBS.map((c,i)=> c.row===0 && <Bassinet key={i} x={c.x} y={c.y} s={c.s} baby={babies(i)} p={p} bob={Math.sin(t*2+i)*0.5+0.5}/>)}</g>
      <rect x={-300} y={420} width={2520} height={150} fill={p.wallBot} opacity={0.18}/>
      {CRIBS.map((c,i)=> c.row===1 && <Bassinet key={i} x={c.x} y={c.y} s={c.s} baby={babies(i)} p={p} bob={Math.sin(t*2+i)*0.5+0.5}/>)}
      {nurses}
      {CRIBS.map((c,i)=> c.row===2 && <Bassinet key={i} x={c.x} y={c.y} s={c.s} baby={babies(i)} p={p} bob={Math.sin(t*2+i)*0.5+0.5}/>)}
      {front}
      <Dust t={t} tint={mix>0.5?'#FFE3B0':'#BFE3FF'}/>
    </g>
  </svg>); };

