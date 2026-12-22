// Story gates (no rendering to images): assets, beats, captions, and markup validity on every frame.
import React from 'react';
import fs from 'fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {Picture} from './Movie';
import {AUDIO} from './set';
import {SHOTS} from './takes';
import {SFX} from './sfx';
import {at, CAPTIONS, TOTAL, WORDS} from './timeline';

const fail = (m: string) => {console.error('FAIL: ' + m); process.exit(1);};
for (const p of [AUDIO.voice, AUDIO.music, ...SFX.map((s) => `sfx/${s[0]}.wav`)]) if (!fs.existsSync('public/' + p)) fail('missing ' + p);
if (TOTAL !== 2017) fail('TOTAL ' + TOTAL);
WORDS.forEach((w, i) => {if (w.e <= w.s || (i && w.s < WORDS[i - 1].s)) fail('word timing ' + i);});
if (CAPTIONS.flatMap((c) => c.ids).length !== WORDS.length || CAPTIONS.some((c) => c.ids.length > 3)) fail('caption coverage');
const lens = SHOTS.map((s, i) => (i + 1 < SHOTS.length ? at(SHOTS[i + 1].w) : TOTAL) - at(s.w));
if (lens.some((l) => l <= 0)) fail('shot order');
for (let f = 0; f < TOTAL; f++) if (/NaN|undefined|Infinity/.test(renderToStaticMarkup(<Picture f={f} />))) fail('bad value at frame ' + f);
console.log(`OK: ${TOTAL} frames, ${SHOTS.length} beats (avg ${(TOTAL / 30 / SHOTS.length).toFixed(2)}s, longest ${(Math.max(...lens) / 30).toFixed(2)}s), ${WORDS.length} words, ${CAPTIONS.length} captions`);
