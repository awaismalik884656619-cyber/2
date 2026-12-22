// One entry per visual beat. w = index of the spoken word that starts it. cam = [centreX, centreY, zoom] from -> to.
import type {Face, Pose, Who} from './chars';
import type {Place} from './set';

export type Actor = [who: Who, x: number, y: number, scale: number, pose: Pose, face: Face, extra?: {talk?: boolean; lantern?: boolean; to?: [number, number]; flip?: boolean}];
export type Prop = 'knock' | 'door' | 'doorOpen' | 'lantern' | 'emptyDock' | 'claws' | 'raft' | 'boats' | 'flashback' | 'crack' | 'burst' | 'bell' | 'question';
export type Shot = {w: number; place: Place; night?: boolean; rain?: boolean; a?: Actor[]; p?: Prop[]; cam?: [[number, number, number], [number, number, number]]};

const C = (x = 540, y = 960, z = 1, x2 = x, y2 = y, z2 = z * 1.07): Shot['cam'] => [[x, y, z], [x2, y2, z2]];
const n = true;

export const SHOTS: Shot[] = [
  {w: 0, place: 'home', night: n, p: ['door', 'knock'], cam: C(540, 1050, 1.15, 540, 1050, 1.3)},
  {w: 4, place: 'home', night: n, a: [['nia', 540, 1540, 1.7, 'stand', 'shock']], cam: C(540, 980, 1.25)},
  {w: 7, place: 'home', night: n, p: ['door', 'knock', 'question'], cam: C(540, 1000, 1.25, 540, 1000, 1.4)},
  {w: 10, place: 'home', night: n, a: [['nia', 540, 1560, 2, 'reach', 'scared']], cam: C(540, 860, 1.35)},
  {w: 14, place: 'home', night: n, a: [['nia', 300, 1540, 1.35, 'stand', 'scared'], ['nia', 800, 1350, 1, 'reach', 'sad', {talk: true, flip: true}]], p: ['question'], cam: C()},
  {w: 19, place: 'home', night: n, p: ['doorOpen'], a: [['nia', 540, 1545, 1.3, 'reach', 'scared']], cam: C(540, 1100, 1.05)},
  {w: 24, place: 'dock', night: n, p: ['lantern'], cam: C(540, 960, 1.1, 640, 900, 1.3)},
  {w: 28, place: 'dock', night: n, a: [['nia', 260, 1520, 1.2, 'point', 'shock']], p: ['lantern'], cam: C()},
  {w: 30, place: 'dock', night: n, p: ['emptyDock'], cam: C(540, 1350, 1.25, 540, 1380, 1.45)},
  {w: 35, place: 'village', cam: C(540, 900, 1, 540, 1050, 1.12)},
  {w: 37, place: 'dock', a: [['nia', 540, 1540, 1.45, 'stand', 'sad']], p: ['emptyDock'], cam: C(540, 1100, 1.15)},
  {w: 42, place: 'dock', p: ['emptyDock'], a: [['nia', 200, 1540, 0.9, 'walk', 'scared', {to: [520, 1540]}]], cam: C(400, 1300, 1.2, 680, 1300, 1.2)},
  {w: 47, place: 'village', a: [['mara', 620, 1550, 1.4, 'stand', 'firm', {talk: true}], ['nia', 220, 1580, 1.1, 'stand', 'calm']], cam: C(540, 1100, 1.15)},
  {w: 52, place: 'village', a: [['mara', 540, 1600, 2, 'point', 'scared', {talk: true}]], cam: C(540, 970, 1.2)},
  {w: 57, place: 'village', a: [['tomas', 540, 1590, 1.7, 'stand', 'firm']], cam: C(540, 1050, 1.15)},
  {w: 61, place: 'village', a: [['tomas', 700, 1560, 1.35, 'point', 'firm', {talk: true}], ['mara', 250, 1560, 1.2, 'stand', 'sad']], cam: C()},
  {w: 65, place: 'dock', a: [['pip', 160, 1540, 1.4, 'walk', 'calm', {to: [500, 1540]}]], cam: C(500, 1250, 1.2)},
  {w: 70, place: 'dock', p: ['claws'], cam: C(540, 1500, 1.7, 540, 1500, 2)},
  {w: 73, place: 'dock', a: [['pip', 540, 1520, 1.6, 'crouch', 'shock']], p: ['claws'], cam: C(540, 1200, 1.15)},
  {w: 77, place: 'dock', night: n, a: [['nia', 230, 1560, 1, 'crouch', 'firm'], ['tomas', 540, 1590, 1, 'crouch', 'calm'], ['pip', 850, 1560, 1.1, 'crouch', 'scared']], cam: C(540, 1250, 1.15, 540, 1300, 1.3)},
  {w: 83, place: 'dock', night: n, p: ['lantern'], a: [['pip', 300, 1560, 1.3, 'point', 'shock']], cam: C()},
  {w: 87, place: 'forest', night: n, p: ['raft', 'lantern'], a: [['tomas', 260, 1400, 0.75, 'stand', 'firm'], ['nia', 500, 1400, 0.78, 'point', 'firm'], ['pip', 720, 1400, 0.8, 'stand', 'calm'], ['mara', 900, 1400, 0.75, 'hold', 'calm']], cam: C(520, 1100, 1.05, 620, 1100, 1.15)},
  {w: 91, place: 'forest', night: n, p: ['raft'], a: [['mara', 540, 1400, 1.4, 'hold', 'firm']], cam: C(540, 1100, 1.2)},
  {w: 94, place: 'forest', night: n, p: ['lantern'], cam: C(540, 1000, 1.05, 700, 850, 1.4)},
  {w: 99, place: 'forest', night: n, rain: true, p: ['raft'], a: [['nia', 330, 1400, 1, 'stand', 'scared'], ['pip', 750, 1400, 1.1, 'crouch', 'scared']], cam: C(540, 1150, 1.2, 540, 1150, 1.05)},
  {w: 105, place: 'forest', night: n, rain: true, a: [['pip', 540, 1620, 2.3, 'cheer', 'shock', {talk: true}]], cam: C(540, 1100, 1.1, 540, 1060, 1.3)},
  {w: 108, place: 'cliff', night: n, p: ['boats'], cam: C(300, 1350, 1.5, 700, 1350, 1.5)},
  {w: 114, place: 'cliff', night: n, p: ['boats'], cam: C(600, 1000, 1.3, 540, 960, 1)},
  {w: 118, place: 'cliff', night: n, a: [['nia', 300, 1620, 1.7, 'stand', 'shock']], cam: C(450, 1150, 1.2)},
  {w: 124, place: 'cliff', night: n, p: ['boats'], a: [['echo', 700, 720, 0.9, 'hold', 'sad', {lantern: true, talk: true}]], cam: C(540, 1000, 1, 700, 620, 1.6)},
  {w: 130, place: 'cliff', night: n, a: [['echo', 540, 1400, 2.2, 'stand', 'sad']], cam: C(540, 900, 1.2)},
  {w: 135, place: 'cliff', night: n, a: [['echo', 540, 1400, 1.8, 'fly', 'calm', {lantern: true}]], cam: C(540, 960, 1.1)},
  {w: 139, place: 'village', night: n, rain: true, p: ['flashback'], a: [['nia', 330, 1560, 0.85, 'cheer', 'scared', {talk: true}], ['echo', 800, 760, 0.7, 'fly', 'shock']], cam: C()},
  {w: 146, place: 'village', night: n, rain: true, p: ['flashback'], a: [['nia', 540, 1580, 1.2, 'reach', 'sad', {talk: true}]], cam: C(540, 1200, 1.35)},
  {w: 152, place: 'cliff', night: n, a: [['echo', 420, 1300, 1.6, 'point', 'firm', {lantern: true}]], cam: C(480, 960, 1.1, 640, 900, 1.3)},
  {w: 156, place: 'dam', night: n, cam: C(540, 1000, 1, 540, 1000, 1.2)},
  {w: 160, place: 'dam', night: n, p: ['crack'], cam: C(540, 1050, 1.3, 540, 1050, 1.7)},
  {w: 167, place: 'cliff', night: n, p: ['boats'], a: [['echo', 180, 900, 0.8, 'fly', 'firm', {lantern: true, to: [760, 800]}]], cam: C()},
  {w: 176, place: 'home', night: n, p: ['door', 'knock'], a: [['echo', 180, 1550, 1.3, 'point', 'firm', {talk: true}]], cam: C(500, 1150, 1.15)},
  {w: 181, place: 'cliff', night: n, a: [['echo', 540, 1420, 2.1, 'reach', 'sad', {talk: true}]], cam: C(540, 900, 1.25)},
  {w: 187, place: 'village', night: n, a: [['nia', -100, 1580, 1.2, 'walk', 'firm', {to: [620, 1580]}]], cam: C(540, 1200, 1.15)},
  {w: 191, place: 'village', night: n, p: ['bell'], a: [['nia', 300, 1600, 1.3, 'reach', 'firm', {talk: true}]], cam: C(540, 1100, 1.15)},
  {w: 195, place: 'village', night: n, a: [['mara', 100, 1650, 0.8, 'walk', 'calm', {to: [430, 1330]}], ['tomas', 320, 1700, 0.85, 'walk', 'firm', {to: [650, 1320]}], ['pip', 540, 1750, 0.9, 'walk', 'calm', {to: [850, 1400]}]], cam: C(540, 1200, 1.05)},
  {w: 200, place: 'dam', night: n, p: ['crack', 'burst'], cam: C(540, 1100, 1.15, 540, 1150, 1)},
  {w: 204, place: 'village', a: [['nia', 260, 1500, 1, 'stand', 'happy'], ['tomas', 820, 1500, 1, 'stand', 'happy'], ['echo', 540, 1250, 0.9, 'stand', 'happy', {lantern: true}]], cam: C(540, 1100, 1.1)},
  {w: 209, place: 'village', a: [['mara', 150, 1620, 0.85, 'cheer', 'happy'], ['nia', 380, 1560, 1, 'reach', 'happy'], ['echo', 600, 1500, 1, 'cheer', 'happy'], ['tomas', 820, 1580, 0.9, 'stand', 'happy'], ['pip', 990, 1650, 0.85, 'cheer', 'happy']], cam: C(560, 1250, 1.2, 540, 1100, 0.98)},
];
