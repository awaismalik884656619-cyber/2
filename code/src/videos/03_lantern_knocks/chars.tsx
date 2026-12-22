// Flat 2D cut-out rigs. Origin = between the feet; adult height is about 500 units.
import React from 'react';

export type Who = 'nia' | 'tomas' | 'pip' | 'mara' | 'echo';
export type Face = 'calm' | 'scared' | 'sad' | 'happy' | 'firm' | 'shock';
export type Pose = 'stand' | 'walk' | 'point' | 'reach' | 'cheer' | 'hold' | 'crouch' | 'fly';

const INK = '#24140f';
const S = {stroke: INK, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

export const CAST = {
  nia: {fur: '#c98a4b', light: '#f4dcb8', coat: '#f6c623', legs: '#8a5a32', shoe: '#c93a32', h: 1},
  tomas: {fur: '#6d6a72', light: '#f1ede6', coat: '#8a5630', legs: '#8a5630', shoe: '#3d2a20', h: 0.98},
  pip: {fur: '#7b4a2d', light: '#e9c9a0', coat: '#f2eee2', legs: '#4d3527', shoe: '#4d3527', h: 0.82},
  mara: {fur: '#8ea35a', light: '#c8d490', coat: '#3f7d55', legs: '#8ea35a', shoe: '#5d4632', h: 0.86},
  echo: {fur: '#2b2a33', light: '#4a4858', coat: '#2b2a33', legs: '#f0a629', shoe: '#f0a629', h: 0.55},
};

const limb = (x1: number, y1: number, x2: number, y2: number, color: string, w: number) => (
  <g strokeLinecap="round">
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={w + 14} />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} />
  </g>
);

const Eyes = ({face, blink, dx, y, r}: {face: Face; blink: boolean; dx: number; y: number; r: number}) => {
  const big = face === 'scared' || face === 'shock' ? 1.25 : 1;
  const tilt = face === 'firm' ? 16 : face === 'sad' || face === 'scared' ? -16 : 0;
  return (
    <g>
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * dx} ${y})`}>
          {blink || face === 'happy' ? (
            <path d={`M ${-r} 4 Q 0 ${-r} ${r} 4`} fill="none" {...S} />
          ) : (
            <>
              <ellipse rx={r * big} ry={r * 1.2 * big} fill="#fff" {...S} strokeWidth={5} />
              <circle cx={4} cy={3} r={face === 'shock' ? r * 0.3 : r * 0.55} fill={INK} />
              <circle cx={8} cy={-3} r={r * 0.18} fill="#fff" />
            </>
          )}
          <path d={`M ${-r} ${-r * 1.8} L ${r} ${-r * 1.8}`} transform={`rotate(${k * -tilt} 0 ${-r * 1.8})`} {...S} />
        </g>
      ))}
    </g>
  );
};

const Mouth = ({open, face, y}: {open: number; face: Face; y: number}) => {
  if (open > 0.05 || face === 'shock') {
    const o = face === 'shock' ? 1 : open;
    return <ellipse cx={0} cy={y + 6} rx={20} ry={6 + 20 * o} fill="#6e1f22" {...S} strokeWidth={5} />;
  }
  const bend = face === 'happy' ? 22 : face === 'sad' || face === 'scared' ? -14 : face === 'firm' ? -3 : 9;
  return <path d={`M -24 ${y} Q 0 ${y + bend} 24 ${y}`} fill="none" {...S} />;
};

const Head = ({who, face, open, blink}: {who: Who; face: Face; open: number; blink: boolean}) => {
  const c = CAST[who];
  if (who === 'nia') return (
    <g>
      {[-1, 1].map((k) => (
        <g key={k} transform={`scale(${k} 1)`}>
          <path d={`M 62 -55 Q 170 ${face === 'scared' ? -55 : -140} 168 ${face === 'scared' ? -5 : -112} Q 135 -30 75 -10 Z`} fill={c.fur} {...S} />
          <path d="M 38 -88 q 8 -55 34 -66 q -6 30 4 52" fill={c.light} {...S} />
        </g>
      ))}
      <ellipse rx={96} ry={102} fill={c.fur} {...S} />
      <ellipse cy={48} rx={58} ry={50} fill={c.light} {...S} strokeWidth={5} />
      <Eyes face={face} blink={blink} dx={40} y={-18} r={22} />
      <ellipse cy={24} rx={20} ry={13} fill={INK} />
      <Mouth open={open} face={face} y={60} />
    </g>
  );
  if (who === 'tomas') return (
    <g>
      {[-1, 1].map((k) => <circle key={k} cx={k * 78} cy={-68} r={32} fill={c.fur} {...S} />)}
      <ellipse rx={104} ry={96} fill={c.light} {...S} />
      {[-1, 1].map((k) => <path key={k} transform={`scale(${k} 1)`} d="M 22 -90 Q 60 -10 58 62 Q 100 40 102 -8 Q 90 -78 22 -90 Z" fill="#3b3941" />)}
      <Eyes face={face} blink={blink} dx={46} y={-10} r={18} />
      <ellipse cy={30} rx={26} ry={17} fill={INK} />
      <Mouth open={open} face={face} y={62} />
      <path d="M -88 -62 Q -80 -140 0 -140 Q 80 -140 88 -62 Z" fill="#e5a92f" {...S} />
      <circle cy={-104} r={23} fill="#fff6bd" {...S} />
    </g>
  );
  if (who === 'pip') return (
    <g>
      {[-1, 1].map((k) => <circle key={k} cx={k * 82} cy={-55} r={23} fill={c.fur} {...S} />)}
      <ellipse rx={98} ry={88} fill={c.fur} {...S} />
      <ellipse cy={32} rx={70} ry={50} fill={c.light} />
      <Eyes face={face} blink={blink} dx={38} y={-20} r={20} />
      <ellipse cy={14} rx={24} ry={15} fill={INK} />
      {[-1, 1].map((k) => <path key={k} d={`M ${k * 34} 30 l ${k * 66} -8 M ${k * 34} 42 l ${k * 62} 10`} {...S} strokeWidth={4} />)}
      <Mouth open={open} face={face} y={50} />
    </g>
  );
  if (who === 'mara') return (
    <g>
      <ellipse rx={82} ry={90} fill={c.light} {...S} />
      <Eyes face={face} blink={blink} dx={34} y={-16} r={17} />
      {[-1, 1].map((k) => <circle key={k} cx={k * 34} cy={-16} r={31} fill="none" stroke="#5a3b1c" strokeWidth={6} />)}
      <path d="M -4 -16 h 8" stroke="#5a3b1c" strokeWidth={6} />
      <circle cx={-9} cy={24} r={4} fill={INK} /><circle cx={9} cy={24} r={4} fill={INK} />
      <Mouth open={open} face={face} y={48} />
    </g>
  );
  return (
    <g>
      <path d="M -10 -80 q -5 -50 30 -55 q -8 25 8 48" fill={c.fur} {...S} />
      <circle r={90} fill={c.fur} {...S} />
      {[-1, 1].map((k) => <ellipse key={k} cx={k * 40} cy={-14} rx={32} ry={34} fill="#f7c531" />)}
      <Eyes face={face} blink={blink} dx={40} y={-14} r={19} />
      <path d={`M -34 22 L 34 22 L 0 ${50} Z`} fill="#f0a629" {...S} />
      <path d={`M -22 ${42 + open * 14} L 22 ${42 + open * 14} L 0 ${64 + open * 24} Z`} fill="#d88a16" {...S} />
    </g>
  );
};

export const Animal = ({who, f, pose = 'stand', face = 'calm', talk = false, lantern = false}: {who: Who; f: number; pose?: Pose; face?: Face; talk?: boolean; lantern?: boolean}) => {
  const c = CAST[who];
  const seed = who.length * 17 + who.charCodeAt(0);
  const blink = (f + seed) % 101 < 4;
  const open = talk ? Math.abs(Math.sin(f * 0.75)) * (0.45 + 0.55 * Math.abs(Math.sin(f * 0.23))) : 0;
  const walk = pose === 'walk' ? Math.sin(f * 0.42) : 0;
  const breathe = Math.sin((f + seed) * 0.09) * 4;
  const shake = face === 'scared' ? Math.sin(f * 2.1) * 2.5 : 0;
  const drop = pose === 'crouch' ? 60 : 0;
  const flap = pose === 'fly' ? Math.sin(f * 0.9) * 70 : 0;
  const arms: Record<Pose, [number, number, number, number]> = {
    stand: [-118, -130, 118, -130], walk: [-120 - walk * 35, -145, 120 - walk * 35, -145],
    point: [-118, -130, 215, -285], reach: [-175, -235, 175, -235], cheer: [-160, -390, 160, -390],
    hold: [-118, -130, 165, -215], crouch: [-70, -135, 70, -135], fly: [-190, -220 - flap, 190, -220 - flap],
  };
  const [lx, ly, rx, ry] = arms[pose];
  return (
    <g transform={`translate(${shake} 0) scale(${c.h})`}>
      {who === 'mara' && <ellipse cy={-175 + drop} rx={140} ry={150} fill="#7a5a32" {...S} />}
      {who === 'nia' && <circle cx={-95} cy={-95 + drop} r={28} fill={c.light} {...S} />}
      {(who === 'pip' || who === 'echo') && <path d={`M -40 -90 Q -190 -60 -180 ${-10 + Math.sin(f * 0.12) * 18}`} fill="none" stroke={c.fur} strokeWidth={46} strokeLinecap="round" />}
      {limb(-42, -110 + drop, -50 - walk * 55, -22 - Math.max(0, walk) * 35, c.legs, 40)}
      {limb(42, -110 + drop, 50 + walk * 55, -22 - Math.max(0, -walk) * 35, c.legs, 40)}
      <ellipse cx={-52 - walk * 55} cy={-14 - Math.max(0, walk) * 35} rx={44} ry={22} fill={c.shoe} {...S} />
      <ellipse cx={52 + walk * 55} cy={-14 - Math.max(0, -walk) * 35} rx={44} ry={22} fill={c.shoe} {...S} />
      <g transform={`translate(0 ${drop + breathe})`}>
        <path d="M -70 -280 Q 0 -310 70 -280 L 100 -90 Q 0 -60 -100 -90 Z" fill={c.coat} {...S} />
        {who === 'nia' && <><path d="M 0 -285 L 0 -80" {...S} />{[-230, -180, -130].map((y) => <circle key={y} cx={20} cy={y} r={8} fill={INK} />)}</>}
        {who === 'tomas' && <><path d="M -62 -280 L -48 -205 H 48 L 62 -280" fill="none" stroke="#5d3618" strokeWidth={20} />{[-1, 1].map((k) => <circle key={k} cx={k * 48} cy={-205} r={11} fill="#f2c14e" {...S} strokeWidth={4} />)}<rect x={-38} y={-175} width={76} height={55} rx={8} fill="#74441f" {...S} strokeWidth={4} /></>}
        {who === 'pip' && <>{[-240, -200, -160, -120].map((y) => <path key={y} d={`M -82 ${y} H 82`} stroke="#d8553a" strokeWidth={14} />)}{[-1, 1].map((k) => <path key={k} d={`M ${k * 18} -288 L ${k * 82} -272 L ${k * 92} -130 L ${k * 18} -130 Z`} fill="#2f79c9" {...S} />)}</>}
        {who === 'mara' && <><path d="M -88 -275 Q 0 -185 88 -275 L 0 -140 Z" fill="#4f9a68" {...S} /><circle cy={-205} r={13} fill="#f2c14e" {...S} strokeWidth={4} /></>}
        {who === 'echo' && <><path d="M -72 -278 Q 0 -235 72 -278 L 66 -245 Q 0 -205 -66 -245 Z" fill="#8e44ad" {...S} /><path d="M 30 -240 l 45 90 l -20 -10 l -6 28 l -48 -100 Z" fill="#8e44ad" {...S} /></>}
        {limb(-68, -255, lx, ly, who === 'mara' || who === 'echo' ? c.fur : c.coat, 36)}
        {limb(68, -255, rx, ry, who === 'mara' || who === 'echo' ? c.fur : c.coat, 36)}
        <circle cx={lx} cy={ly} r={24} fill={c.fur} {...S} />
        <circle cx={rx} cy={ry} r={24} fill={c.fur} {...S} />
        {lantern && <g transform={`translate(${rx} ${ry}) rotate(${Math.sin(f * 0.1) * 8})`}><Lantern f={f} /></g>}
        <g transform={`translate(0 -372) rotate(${Math.sin((f + seed) * 0.05) * 2.5})`}><Head who={who} face={face} open={open} blink={blink} /></g>
      </g>
    </g>
  );
};

export const Lantern = ({f}: {f: number}) => (
  <g>
    {[150, 105, 68].map((r, i) => <circle key={r} cy={65} r={r + Math.sin(f * 0.2 + i) * 6} fill="#ffc94a" opacity={0.13} />)}
    <path d="M -25 22 Q 0 -18 25 22" fill="none" {...S} />
    <rect x={-34} y={22} width={68} height={86} rx={14} fill="#ffdd66" {...S} />
    <path d="M -42 22 H 42 M -42 108 H 42 M 0 22 V 108" {...S} />
  </g>
);
