import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Animal, Lantern} from './chars';
import {AUDIO, Background, Boat, Door, Water} from './set';
import {CAPTIONS, at, TOTAL} from './timeline';
import {SHOTS, type Shot} from './takes';
import {SFX} from './sfx';
import {LOOK} from './look';

export {TOTAL};
const INK = LOOK.ink;

const Props = ({s, f, t, len}: {s: Shot; f: number; t: number; len: number}) => {
  const has = (p: string) => s.p?.includes(p as never);
  return (
    <g>
      {has('emptyDock') && <g>{[260, 800].map((x) => <g key={x}><path d={`M ${x} 1310 V 1480`} stroke="#6b4429" strokeWidth={34} /><path d={`M ${x} 1360 q 120 60 90 240 q -10 50 60 90`} fill="none" stroke="#e8d3a2" strokeWidth={11} /></g>)}</g>}
      {has('claws') && <g>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${360 + k * 120} ${1545 - (k % 2) * 80})`} opacity={interpolate(t, [k * 4, k * 4 + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}>{[-22, 0, 22].map((x) => <path key={x} d={`M ${x} -28 q 8 26 -4 52`} stroke="#fff1c9" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>)}</g>}
      {has('boats') && <g>{[[180, 1330, 0.8], [560, 1390, 0.95], [920, 1340, 0.7], [350, 1540, 1], [780, 1600, 1.1]].map(([x, y, sc], i) => <Boat key={i} i={i} x={x} y={y} s={sc} f={f} color={['#b5653a', '#3f7d8c', '#c9a13b', '#8c4a5c', '#5f8a4a'][i]} />)}</g>}
      {has('lantern') && <g transform={`translate(${interpolate(t, [0, len], [700, 860])} ${760 + Math.sin(f * 0.11) * 35}) scale(1.5)`}><Lantern f={f} /></g>}
      {has('knock') && [0, 11, 22].map((d, k) => t >= d && <g key={d} transform={`translate(${210 + k * 90} ${620 - k * 90})`} opacity={interpolate(t - d, [0, 4, 30], [0, 1, 0.55], {extrapolateRight: 'clamp'})}>{[-40, 0, 40].map((a) => <path key={a} d="M 0 -35 V -105" transform={`rotate(${a - 20})`} stroke={LOOK.accent} strokeWidth={18} strokeLinecap="round" />)}</g>)}
      {has('question') && <text x={540} y={520 + Math.sin(f * 0.15) * 15} textAnchor="middle" fontFamily="Archivo Black" fontSize={240} fill={LOOK.accent} stroke={INK} strokeWidth={16} paintOrder="stroke">?</text>}
      {has('crack') && <path d="M 540 650 L 500 800 L 590 900 L 480 1060 L 570 1200 L 520 1450 M 500 800 L 390 870 M 590 900 L 700 950 M 480 1060 L 360 1150" fill="none" stroke={INK} strokeWidth={24} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={has('burst') ? 0 : 1 - interpolate(t, [0, 45], [0, 1], {extrapolateRight: 'clamp'})} />}
      {has('bell') && <g transform={`translate(720 700)`}><path d="M -200 800 V -130 H 160 V 800" fill="none" stroke="#6b4429" strokeWidth={40} /><g transform={`translate(0 -110) rotate(${Math.sin(t * 0.55) * 28})`}><path d="M 0 0 C -90 0 -80 130 -130 180 H 130 C 80 130 90 0 0 0 Z" fill="#f2c14e" stroke={INK} strokeWidth={10} /><circle cy={200} r={28} fill="#a87b1f" stroke={INK} strokeWidth={8} /></g></g>}
    </g>
  );
};

const Scene = ({s, f, len}: {s: Shot; f: number; len: number}) => {
  const t = f - at(s.w);
  const k = interpolate(t, [0, len], [0, 1], {easing: Easing.inOut(Easing.sin), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const [a, b] = s.cam ?? [[540, 960, 1], [540, 960, 1.07]];
  const zoom = Math.max(1, a[2] + (b[2] - a[2]) * k);
  // Keep the camera inside the painted stage.
  const clamp = (v: number, size: number) => Math.min(size - size / (2 * zoom), Math.max(size / (2 * zoom), v));
  const cx = clamp(a[0] + (b[0] - a[0]) * k, 1080), cy = clamp(a[1] + (b[1] - a[1]) * k, 1920);
  const has = (p: string) => s.p?.includes(p as never);
  const burst = has('burst') ? interpolate(t, [at(203) - at(s.w) - 6, len], [0.05, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  return (
    <g transform={`translate(540 960) scale(${zoom}) translate(${-cx} ${-cy})`}>
      <Background place={s.place} f={f} night={!!s.night} rain={false} burst={burst} />
      {has('door') && <Door open={0} />}
      {has('doorOpen') && <Door open={interpolate(t, [0, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />}
      {has('raft') && <Water y={1420} f={f} color="#123c4a" />}
      {!has('boats') ? null : <Props s={{...s, p: ['boats']}} f={f} t={t} len={len} />}
      {(s.a ?? []).map(([who, x, y, sc, pose, face, e], i) => {
        const m = interpolate(t, [0, Math.max(1, len - 5)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const px = e?.to ? x + (e.to[0] - x) * m : x, py = e?.to ? y + (e.to[1] - y) * m : y;
        const enter = interpolate(t, [0, 8], [0.93, 1], {easing: Easing.out(Easing.back(2)), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <g key={i} transform={`translate(${px} ${py}) scale(${sc * enter * (e?.flip ? -1 : 1)} ${sc * enter})`} opacity={s.w === 14 && i === 1 ? 0.6 : 1}>
            <Animal who={who} f={f + i * 13} pose={pose} face={face} talk={e?.talk} lantern={e?.lantern} />
          </g>
        );
      })}
      {has('raft') && <g transform={`translate(0 ${Math.sin(f * 0.08) * 6})`}><path d="M 70 1385 H 1020 L 980 1480 H 110 Z" fill="#9b6b3f" stroke={INK} strokeWidth={10} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M ${180 + i * 125} 1385 v 95`} stroke={INK} strokeWidth={7} />)}<Water y={1470} f={f} color="#0f3441" /></g>}
      <Props s={{...s, p: s.p?.filter((p) => p !== 'boats')}} f={f} t={t} len={len} />
      {s.rain && <g stroke="#cfe6ff" strokeWidth={5} opacity={0.55} strokeLinecap="round">{Array.from({length: 90}, (_, i) => {const x = (i * 197) % 1200 - 60, y = ((i * 331 + f * 55) % 2100) - 100; return <path key={i} d={`M ${x} ${y} l -18 70`} />;})}</g>}
      {has('flashback') && <rect x={-300} y={-300} width={1680} height={2520} fill="#c89b5a" opacity={0.28} />}
    </g>
  );
};

export const Picture = ({f}: {f: number}) => {
  let i = 0;
  while (i + 1 < SHOTS.length && at(SHOTS[i + 1].w) <= f) i++;
  const s = SHOTS[i];
  const len = (i + 1 < SHOTS.length ? at(SHOTS[i + 1].w) : TOTAL) - at(s.w);
  const cap = CAPTIONS.find((c) => f >= c.from && f < c.to);
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <Scene s={s} f={f} len={len} />
      {cap && <text x={540} y={LOOK.captionY} textAnchor="middle" fontFamily="Archivo Black" fontSize={cap.text.length > 17 ? 64 : LOOK.captionSize} fill={LOOK.captionColor} stroke={INK} strokeWidth={18} strokeLinejoin="round" paintOrder="stroke">{cap.text.toUpperCase()}</text>}
    </svg>
  );
};

export const Movie = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#0c1438'}}>
      <Picture f={f} />
      <Audio src={staticFile(AUDIO.voice)} />
      <Audio src={staticFile(AUDIO.music)} volume={0.09} />
      {SFX.map(([name, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} /></Sequence>)}
    </AbsoluteFill>
  );
};
