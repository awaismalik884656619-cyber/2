// Painted 2D environments on a 1080 x 1920 stage (oversized edges so camera moves never expose a gap).
import React from 'react';

export const AUDIO = {voice: 'lantern/voice.wav', music: 'lantern/music.wav'};
export type Place = 'home' | 'dock' | 'forest' | 'cliff' | 'dam' | 'village';
const INK = '#24140f';
const rnd = (i: number) => {const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x);};

const Sky = ({top, bottom, night, f}: {top: string; bottom: string; night?: boolean; f: number}) => (
  <g>
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#sky)" />
    {night ? <>
      <circle cx={830} cy={260} r={95} fill="#fff3c4" />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * 800} r={2 + rnd(i + 9) * 3} fill="#fff" opacity={0.35 + 0.35 * Math.sin(f * 0.1 + i)} />)}
    </> : <circle cx={780} cy={520} r={150} fill="#ffe08a" />}
  </g>
);

const Trees = ({color, y, n, seed, f}: {color: string; y: number; n: number; seed: number; f: number}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const x = -100 + (i * 1280) / n + rnd(i + seed) * 90, h = 330 + rnd(i + seed + 3) * 380, sway = Math.sin(f * 0.04 + i) * 10;
    return (
      <g key={i}>
        <path d={`M ${x - 24} ${y} L ${x - 10} ${y - h} L ${x + 14} ${y - h} L ${x + 30} ${y} Z`} fill={color} />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={x + sway + (k - 1) * 80} cy={y - h - (k === 1 ? 70 : 0)} rx={115} ry={95} fill={color} />)}
      </g>
    );
  })}</g>
);

export const Water = ({y, f, color = '#1d5c78'}: {y: number; f: number; color?: string}) => (
  <g>
    <rect x={-300} y={y} width={1680} height={2220 - y} fill={color} />
    {Array.from({length: 22}, (_, i) => {
      const yy = y + 25 + i * ((1920 - y) / 22), x = ((rnd(i) * 1300 + f * (1.5 + rnd(i + 4) * 2)) % 1400) - 200;
      return <path key={i} d={`M ${x} ${yy} q 50 -14 100 0 t 100 0`} fill="none" stroke="#bfe6ee" strokeWidth={6} opacity={0.35} strokeLinecap="round" />;
    })}
  </g>
);

export const Boat = ({x, y, f, s = 1, color = '#b5653a', i = 0}: {x: number; y: number; f: number; s?: number; color?: string; i?: number}) => (
  <g transform={`translate(${x} ${y + Math.sin(f * 0.08 + i * 2) * 8}) rotate(${Math.sin(f * 0.06 + i) * 2}) scale(${s})`}>
    <path d="M -210 -55 H 210 Q 165 62 80 68 H -90 Q -175 55 -210 -55 Z" fill={color} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -190 -20 H 190 M -160 22 H 160" stroke={INK} strokeWidth={5} opacity={0.55} />
  </g>
);

const Hut = ({x, y, s, lit}: {x: number; y: number; s: number; lit: boolean}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <path d="M -180 0 V -250 H 180 V 0 Z" fill="#9a6a43" />
    <path d="M -240 -230 L 0 -440 L 240 -230 Z" fill="#6f7f3f" />
    <rect x={40} y={-180} width={90} height={90} rx={10} fill={lit ? '#ffd76a' : '#4b3a33'} />
    <path d="M -110 0 V -170 H -30 V 0 Z" fill="#5b3822" />
  </g>
);

export const Door = ({open}: {open: number}) => (
  <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
    <rect x={-60} y={300} width={1200} height={1250} fill="#8d5d3a" />
    {Array.from({length: 11}, (_, i) => <path key={i} d={`M ${-60 + i * 120} 300 V 1550`} strokeWidth={4} opacity={0.4} />)}
    <rect x={300} y={650} width={480} height={900} fill="#f0b45a" />
    <g transform={`translate(300 0) scale(${1 - open * 0.82} 1)`}>
      <rect x={0} y={650} width={480} height={900} fill="#6a4027" />
      <circle cx={420} cy={1110} r={20} fill="#f2c14e" />
      <path d="M 60 720 H 420 M 60 1480 H 420" />
    </g>
    <rect x={-60} y={1550} width={1200} height={600} fill="#5a3b2a" />
  </g>
);

export const Background = ({place, f, night, rain, burst}: {place: Place; f: number; night: boolean; rain?: boolean; burst?: number}) => {
  const top = night ? '#0c1438' : '#6fbbe0', bottom = night ? '#2b4a78' : '#ffd9a0';
  return (
    <g>
      <Sky top={top} bottom={bottom} night={night} f={f} />
      <Trees color={night ? '#14304a' : '#5e9a6b'} y={1150} n={7} seed={2} f={f} />
      {place === 'home' && <><Trees color={night ? '#0d2234' : '#3f7a4c'} y={1350} n={4} seed={11} f={f} /><rect x={-300} y={1250} width={1680} height={970} fill={night ? '#23402f' : '#6f9b4a'} /><Water y={1600} f={f} /></>}
      {place === 'dock' && <><Water y={1100} f={f} color={night ? '#173f5c' : '#3b8ba6'} /><path d="M -300 1420 H 1380 V 1600 H -300 Z" fill="#a8774b" stroke={INK} strokeWidth={8} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${i * 135} 1420 V 1600`} stroke={INK} strokeWidth={5} />)}<rect x={-300} y={1600} width={1680} height={620} fill="#12364b" /></>}
      {place === 'forest' && <><Water y={1150} f={f} color="#123c4a" /><Trees color="#08202a" y={1220} n={3} seed={23} f={f} />{Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i + 70) * 1080 + Math.sin(f * 0.05 + i) * 30} cy={700 + rnd(i + 90) * 700 + Math.cos(f * 0.07 + i) * 25} r={6} fill="#d7ff7a" opacity={0.5 + 0.5 * Math.sin(f * 0.2 + i)} />)}</>}
      {place === 'cliff' && <><path d="M 420 220 L 1380 100 V 1500 H 300 L 380 1000 L 340 720 Z" fill="#4a4757" stroke={INK} strokeWidth={10} /><path d="M 520 420 L 640 700 L 560 1000 M 850 300 L 780 650 L 900 900" fill="none" stroke="#2c2a37" strokeWidth={14} /><Water y={1250} f={f} color="#154458" /></>}
      {place === 'dam' && <><path d="M -300 650 H 1380 V 1500 H -300 Z" fill="#8c8578" stroke={INK} strokeWidth={10} />{[800, 960, 1120, 1280].map((y, r) => <path key={y} d={`M -300 ${y} H 1380 ${Array.from({length: 8}, (_, i) => `M ${-200 + i * 220 + (r % 2) * 110} ${y} v 160`).join(' ')}`} stroke={INK} strokeWidth={5} opacity={0.45} />)}<Water y={1450} f={f} /></>}
      {place === 'village' && <><path d="M -300 1300 Q 540 980 1380 1300 V 2220 H -300 Z" fill={night ? '#2a4a35' : '#79a552'} stroke={INK} strokeWidth={8} /><Hut x={180} y={1260} s={0.8} lit /><Hut x={900} y={1270} s={0.7} lit /><Water y={1680} f={f} /></>}
      {burst ? <g><path d={`M 380 650 L 700 650 Q ${760 + burst * 500} ${1100} ${900 + burst * 500} ${1920} H ${180 - burst * 500} Q ${320 - burst * 500} 1100 380 650 Z`} fill="#4fa9c4" stroke="#fff" strokeWidth={16} />{Array.from({length: 26}, (_, i) => <circle key={i} cx={540 + (rnd(i) - 0.5) * 1100 * burst} cy={1000 + rnd(i + 5) * 800 - Math.sin(burst * 3 + i) * 80} r={14 + rnd(i + 8) * 40 * burst} fill="#e8fbff" opacity={0.85} />)}</g> : null}
      {rain && <g stroke="#cfe6ff" strokeWidth={4} opacity={0.5} strokeLinecap="round">{Array.from({length: 90}, (_, i) => {const x = rnd(i) * 1300 - 100, y = ((rnd(i + 33) * 2100 + f * 55) % 2100) - 100; return <path key={i} d={`M ${x} ${y} l -18 70`} />;})}</g>}
    </g>
  );
};
