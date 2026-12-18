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
  const hop = Math.abs(Math.sin(t*3+i*1.7))*26; const arm = Math.sin(t*5+i)*16;
  return <Figure x={x} y={y} s={s} shirt={shirt} skin={skin} hop={hop} arm={arm} girl={i%3===0} hair={i%2?'#1E1414':'#3A2418'} pants={i%2?'#2E3A74':'#5A3A52'} look={Math.sin(t+i)*1.5}/>; };
