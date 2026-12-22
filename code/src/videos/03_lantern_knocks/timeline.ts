import words from './words.json';
export const FPS = 30;
export const AUDIO_SECONDS = 67.22;
export const TOTAL = Math.ceil(AUDIO_SECONDS * FPS);
export const WORDS = words as {w: string; s: number; e: number}[];
export const at = (i: number) => Math.round(WORDS[i].s * FPS);
// Caption groups of 1-3 words, broken at punctuation and pauses.
export const CAPTIONS = (() => {
  const out: {text: string; from: number; to: number; ids: number[]}[] = [];
  let g: number[] = [];
  WORDS.forEach((w, i) => {
    g.push(i);
    const next = WORDS[i + 1];
    if (!next || g.length === 3 || /[.,!?"]$/.test(w.w) || next.s - w.e > 0.25 || g.map((k) => WORDS[k].w).join(' ').length > 13) {
      out.push({text: g.map((k) => WORDS[k].w).join(' '), from: at(g[0]), to: next ? at(i + 1) : TOTAL, ids: g});
      g = [];
    }
  });
  return out;
})();
