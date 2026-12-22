import {at} from './timeline';
// [file in public/sfx, frame, volume]
export const SFX: [string, number, number][] = [
  ['thud', 3, 0.3], ['thud', 14, 0.3], ['thud', 25, 0.3], ['whoosh_soft', at(24), 0.2], ['impact', at(34), 0.18],
  ['pop_soft', at(72), 0.2], ['riser', at(83), 0.16], ['whoosh', at(87), 0.18], ['impact', at(107), 0.2], ['chime_down', at(123), 0.18],
  ['whoosh_soft', at(153), 0.2], ['impact', at(162), 0.25], ['thud', at(177), 0.3], ['thud', at(177) + 11, 0.3], ['ding', at(194), 0.25],
  ['shop_bell', at(194) + 8, 0.2], ['riser', at(201), 0.18], ['impact', at(203), 0.28], ['chime_up', at(212), 0.2],
];
