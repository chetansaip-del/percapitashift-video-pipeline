export const FlatKorea: React.FC = () => { const s=S.s6a; const f=useCurrentFrame(); const t=f/30;
  const ang = 0.30*Math.sin(2*Math.PI*t/2.8);
  const pop = interpolate(f,[S.s6a.marks.num*30,S.s6a.marks.num*30+10],[0,1],clamp);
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
        <filter id="bl8"><feGaussianBlur stdDeviation="8"/></filter></defs>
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
        {Array.from({length:14},(_,i)=><circle key={i} cx={(i*271+t*8*(1+i%3))%2000-40} cy={200+(i*97)%500} r={10+(i%4)*8} fill="#FFD9A0" opacity={0.07+0.04*Math.sin(t+i)} filter="url(#bl8)"/>)}
        <path d={`M-60 -20 Q120 60 90 200 Q200 90 340 120 Q220 20 300 -30 Z`} fill="#070A24" transform={`rotate(${Math.sin(t*0.6)*1.2} 0 0)`}/>
        <path d={`M1980 -20 Q1800 80 1840 230 Q1720 110 1590 150 Q1720 30 1640 -30 Z`} fill="#070A24" transform={`rotate(${-Math.sin(t*0.5)*1.2} 1920 0)`}/>
      </g>
    </svg>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 52% 55%, rgba(0,0,0,0) 50%, rgba(3,4,20,0.6) 100%)'}}/>
    <div style={{position:'absolute',left:0,right:0,top:70,textAlign:'center',fontFamily:BODY,fontWeight:700,fontSize:58,color:C.ink,letterSpacing:6,textTransform:'uppercase',textShadow:'0 3px 18px #000'}}>South Korea</div>
    <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',opacity:pop,transform:`scale(${0.85+0.15*pop})`}}>
      <span style={{fontFamily:HEAD,fontWeight:800,fontSize:230,lineHeight:1,display:'inline-block',color:'#6CC4FF',background:'rgba(10,18,48,0.78)',padding:'14px 44px 10px',borderRadius:28,textShadow:'0 8px 40px rgba(0,0,0,0.55)'}}>0.75</span></div>
    <div style={{position:'absolute',left:0,right:0,top:418,textAlign:'center'}}><span style={{fontFamily:BODY,fontWeight:600,fontSize:40,color:C.ink,background:'rgba(10,18,48,0.7)',padding:'8px 26px',borderRadius:12}}>children per woman, 2024</span></div>
    <Tag text="Illustration"/></Fade>); };

export const FlatNigeria: React.FC = () => { const s=S.s6b; const f=useCurrentFrame(); const t=f/30;
  const pop = interpolate(f,[S.s6b.marks.num*30,S.s6b.marks.num*30+10],[0,1],clamp);
  const k=t/s.dur; const camz = 1.02+0.06*k; const drift=-26*k;
  const shirts=['#3EA8FF','#FFD93B','#FF6F61','#7BD88F','#B58CFF','#FFFFFF'];
  const kids = Array.from({length:18},(_,i)=>({x:100+(i*113)%1750 + Math.sin(t*0.9+i)*100, y:910+((i*53)%150), s:0.62+((i*17)%10)/30, shirt:shirts[i%6], skin:SKIN[(i*3)%4]})).sort((a,b)=>a.y-b.y);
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
        <g style={{mixBlendMode:'screen'}} filter="url(#blN)"><polygon points="330,120 520,40 1920,820 1500,1000" fill="url(#rayN)" opacity={0.5}/><polygon points="330,160 420,60 1700,980 1200,1060" fill="url(#rayN)" opacity={0.35}/></g>
        {kids.map((k,i)=><g key={i}><ellipse cx={k.x+70*k.s} cy={k.y+4} rx={64*k.s} ry={9*k.s} fill="#000" opacity={0.18}/><Kid x={k.x} y={k.y} s={k.s} shirt={k.shirt} skin={k.skin} t={t} i={i}/></g>)}
        {Array.from({length:60},(_,i)=><circle key={i} cx={(i*331+t*20*(1+i%3))%2000} cy={520+(i*127)%520} r={1.5+(i%3)} fill="#FFE9B5" opacity={0.25}/>)}
      </g>
    </svg>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 40% 50%, rgba(0,0,0,0) 55%, rgba(60,20,10,0.5) 100%)'}}/>
    <div style={{position:'absolute',left:0,right:0,top:70,textAlign:'center',fontFamily:BODY,fontWeight:700,fontSize:58,color:'#3A1E22',letterSpacing:6,textTransform:'uppercase'}}>Nigeria</div>
    <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',opacity:pop,transform:`scale(${0.85+0.15*pop})`}}>
      <span style={{fontFamily:HEAD,fontWeight:800,fontSize:230,lineHeight:1,display:'inline-block',color:'#FFE9B5',background:'rgba(58,30,34,0.72)',padding:'14px 44px 10px',borderRadius:28,textShadow:'0 8px 40px rgba(0,0,0,0.4)'}}>4.4</span></div>
    <div style={{position:'absolute',left:0,right:0,top:418,textAlign:'center'}}><span style={{fontFamily:BODY,fontWeight:600,fontSize:40,color:'#FFF3DC',background:'rgba(58,30,34,0.62)',padding:'8px 26px',borderRadius:12}}>children per woman, 2024</span></div>
    <Tag text="Illustration"/></Fade>); };

