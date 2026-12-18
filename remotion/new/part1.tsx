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
    <ellipse cx={85} cy={136} rx={84} ry={11} fill="#000" opacity={0.38}/>
    <path d="M30 62 L24 126 M140 62 L146 126" stroke="url(#metalG)" strokeWidth={7} strokeLinecap="round"/>
    <path d="M14 122 H156" stroke="url(#metalG)" strokeWidth={7} strokeLinecap="round"/>
    {[28,142].map(cx=><g key={cx}><circle cx={cx} cy={132} r={9} fill="#20283F"/><circle cx={cx-2} cy={129} r={3.2} fill="#fff" opacity={0.35}/></g>)}
    <path d="M0 16 Q0 0 22 0 H148 Q170 0 170 16 L158 62 Q156 70 146 70 H24 Q14 70 12 62 Z" fill="url(#tubG)" stroke={p.tubStroke} strokeWidth={4} opacity={0.96}/>
    <path d="M16 9 H154" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.55}/>
    <path d="M14 52 Q85 66 156 52 L158 62 Q156 70 146 70 H24 Q14 70 12 62 Z" fill="url(#mattG)"/>
    {baby>0.01 && <g opacity={baby} transform={`translate(0,${-bob*2.5}) translate(98,40) scale(${0.72+0.28*baby}) translate(-98,-40)`}>
      <ellipse cx={104} cy={40} rx={54} ry={21} fill="url(#swG)"/>
      <path d="M70 30 Q104 46 140 28 M72 42 Q106 56 142 40" stroke={p.swShade} strokeWidth={2.4} fill="none" opacity={0.8} strokeLinecap="round"/>
      <circle cx={46} cy={36} r={20} fill="url(#skinG)"/>
      <path d="M26 33 Q28 14 47 14 Q64 14 66 31 Q46 24 26 33 Z" fill={p.cap}/>
      <path d="M32 24 q14 -8 28 0" stroke="#fff" strokeWidth={2} fill="none" opacity={0.5}/>
      <path d="M38 38 q6 5 12 0" stroke="#6B3E2D" strokeWidth={2.2} fill="none" strokeLinecap="round"/>
      <path d="M37 37 l-3 2 M50 37 l3 2" stroke="#6B3E2D" strokeWidth={1.4}/>
      <circle cx={36} cy={44} r={4} fill="#F08A7C" opacity={0.45}/><circle cx={57} cy={44} r={4} fill="#F08A7C" opacity={0.45}/>
      <path d="M44 45 q3 3 6 0" stroke="#B5604F" strokeWidth={1.8} fill="none" strokeLinecap="round"/>
      <circle cx={66} cy={48} r={6} fill="url(#skinG)"/>
    </g>}
  </g>);

const Nurse: React.FC<{x:number;y:number;s:number;holding?:boolean;sway?:number;eyes?:number;stride?:number}> = ({x,y,s,holding=false,sway=0,eyes=1,stride=0}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${sway} 0 0)`}>
    <ellipse cx={0} cy={4} rx={105} ry={14} fill="#000" opacity={0.4}/>
    <g transform={`rotate(${stride} -25 -70)`}><rect x={-42} y={-74} width={34} height={72} rx={11} fill="url(#navyG)"/><path d="M-46 -4 q4 -14 20 -14 h22 q6 8 0 18 h-42 z" fill="#1A2144"/></g>
    <g transform={`rotate(${-stride} 25 -70)`}><rect x={8} y={-74} width={34} height={72} rx={11} fill="url(#navyG)"/><path d="M4 -4 q4 -14 20 -14 h22 q6 8 0 18 h-42 z" fill="#1A2144"/></g>
    <path d="M-76 -170 Q-76 -266 0 -266 Q76 -266 76 -170 L66 -62 L-66 -62 Z" fill="url(#coralG)"/>
    <path d="M40 -250 Q70 -170 62 -64 L66 -62 L76 -170 Q76 -240 40 -262 Z" fill="#C8473B" opacity={0.55}/>
    <path d="M-66 -64 Q0 -48 66 -64" stroke="#9C3A31" strokeWidth={3} fill="none" opacity={0.6}/>
    <path d="M-20 -266 L0 -222 L20 -266 Z" fill="#F7EDE2"/>
    <path d="M-20 -266 L0 -222 L20 -266" stroke="#D9C5B3" strokeWidth={2} fill="none"/>
    {[-196,-150,-104].map(yy=><circle key={yy} cx={0} cy={yy} r={4.5} fill="#F7EDE2" opacity={0.9}/>)}
    <rect x={-50} y={-210} width={34} height={18} rx={4} fill="#F7F3EE"/><rect x={-48} y={-206} width={22} height={3.5} fill="#3B6FCC"/>
    <path d="M-58 -150 q6 40 2 84 M58 -150 q-6 40 -2 84" stroke="#B83F34" strokeWidth={3} fill="none" opacity={0.5}/>
    <rect x={-17} y={-292} width={34} height={38} rx={12} fill="url(#skinG)"/>
    <path d="M-17 -270 Q0 -258 17 -270 L17 -282 L-17 -282 Z" fill="#A9714E" opacity={0.45}/>
    <path d="M-56 -330 Q-62 -392 0 -392 Q62 -392 56 -330 L48 -300 L-48 -300 Z" fill="url(#hairG)"/>
    <ellipse cx={-56} cy={-318} rx={8} ry={12} fill="#D9A07A"/><ellipse cx={56} cy={-318} rx={8} ry={12} fill="#D9A07A"/>
    <ellipse cx={0} cy={-320} rx={49} ry={55} fill="url(#skinG)"/>
    <path d="M-52 -326 Q-50 -388 4 -386 Q50 -384 52 -326 Q40 -352 8 -358 Q-26 -352 -52 -326 Z" fill="url(#hairG)"/>
    <path d="M-34 -368 Q-6 -380 22 -366" stroke="#8E6A66" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7}/>
    <circle cx={-34} cy={-388} r={26} fill="url(#hairG)"/><path d="M-46 -396 Q-34 -406 -22 -398" stroke="#8E6A66" strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.7}/>
    <path d="M-34 -338 q10 -8 22 -3 M12 -341 q12 -5 22 3" stroke="#2E2020" strokeWidth={4.5} fill="none" strokeLinecap="round"/>
    {[-19,19].map(ex=><g key={ex}>
      <ellipse cx={ex} cy={-320} rx={11} ry={8.5*eyes} fill="#FFFFFF"/>
      <ellipse cx={ex+1} cy={-320} rx={6} ry={7*eyes} fill="#4A2C20"/><circle cx={ex+3} cy={-323} r={2.2*eyes} fill="#fff"/>
      <path d={`M${ex-12} -323 Q${ex} ${-332-0*eyes} ${ex+12} -323`} stroke="#2A1B1B" strokeWidth={3} fill="none" strokeLinecap="round"/></g>)}
    <path d="M-2 -318 q-5 16 2 22 q6 1 8 -3" stroke="#B87A5A" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8}/>
    <circle cx={-32} cy={-300} r={9} fill="#F08A7C" opacity={0.35}/><circle cx={32} cy={-300} r={9} fill="#F08A7C" opacity={0.35}/>
    <path d="M-13 -288 q13 11 26 0 q-13 4 -26 0 Z" fill="#C25A4A"/><path d="M-13 -288 q13 5 26 0" stroke="#8E3A30" strokeWidth={2} fill="none"/>
    {!holding && <g>
      <rect x={-96} y={-252} width={28} height={118} rx={13} fill="url(#coralG)" transform={`rotate(${stride*0.5} -82 -252)`}/><circle cx={-88} cy={-134} r={13} fill="url(#skinG)"/>
      <rect x={68} y={-252} width={28} height={118} rx={13} fill="url(#coralG)" transform={`rotate(${-stride*0.5} 82 -252)`}/><circle cx={88} cy={-134} r={13} fill="url(#skinG)"/></g>}
    {holding && <g>
      <ellipse cx={0} cy={-168} rx={82} ry={36} fill="url(#swG2)" transform="rotate(-14 0 -168)"/>
      <path d="M-62 -158 Q0 -134 68 -162" stroke="#E0C9AE" strokeWidth={3} fill="none" opacity={0.8}/>
      <circle cx={-54} cy={-186} r={26} fill="url(#skinG)"/>
      <path d="M-78 -190 Q-76 -214 -54 -214 Q-32 -214 -30 -192 Q-54 -200 -78 -190 Z" fill="#F2A99B"/>
      <path d="M-64 -184 q8 7 16 0" stroke="#6B3E2D" strokeWidth={3} fill="none" strokeLinecap="round"/>
      <circle cx={-70} cy={-174} r={5} fill="#F08A7C" opacity={0.5}/>
      <path d="M-76 -214 Q-30 -150 40 -142" stroke="url(#coralG)" strokeWidth={38} fill="none" strokeLinecap="round"/>
      <path d="M74 -210 Q40 -150 -10 -140" stroke="#DB5B4D" strokeWidth={32} fill="none" strokeLinecap="round"/>
      <circle cx={-6} cy={-140} r={14} fill="url(#skinG)"/><circle cx={44} cy={-144} r={14} fill="url(#skinG)"/>
    </g>}
  </g>);

