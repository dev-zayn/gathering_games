// The dealers' busts as layers in draw order (bust grid 26 × 26), one jewel
// each: tycoon, dandy, magician, inspector, hypnotist.

import { COLLAR, FACE, PEAK, TUX, type Layer } from './parts'

/** A tall top hat, muttonchops and a walrus moustache, a black tie with a pearl pin. */
const TYCOON: readonly Layer[] = [
  [TUX.map((r) => r.replaceAll('K', 'p')), 0, 17],
  [FACE, 8, 8],
  [['..DDDDDD..', '..DddddD..', '..DdGddD..', '..DdGddD..', '..DdGddD..', '..DggggD..', 'DDDDDDDDDD', '.DddddddD.'], 8, 0],
  [['dd......dd', 'dd......dd', '.d......d.'], 8, 10],
  [['dddddd'], 10, 13],
  [['DD', 'DD', 'wD', 'DD', 'DD'], 12, 18],
]

/** Glossy slicked hair, a raised brow and a pencil moustache, a gold bow tie, a cane, a ruby boutonniere. */
const DANDY: readonly Layer[] = [
  [TUX, 0, 17],
  [FACE, 8, 8],
  [['..DDDDDD..', '.DdGGGddD.', '.DdddddGdD', '.Dd....ddD'], 8, 5],
  [['K'], 14, 9],
  [['KKKK'], 11, 13],
  [['gGggGg'], 10, 18],
  [['rR', 'g.'], 5, 19],
  [['GG', 'Gg', ...Array.from({ length: 14 }, () => '.g')], 22, 9],
]

/** A top hat at a tilt with an emerald star, a goatee and a curled moustache, a wand with a white tip. */
const MAGICIAN: readonly Layer[] = [
  [TUX, 0, 17],
  [FACE, 8, 8],
  [['....DDDDDD.', '....DddddD.', '...DddGddD.', '...DddGdD..', '..DgggggD..', '..DggeggD..', 'DDDDDDDDDDD', '.DdddddddD.'], 7, 0],
  [['d......d', '.dddddd.'], 9, 12],
  [['dd', 'd.'], 12, 15],
  [['......p', '.....pp', '....D..', '...D...', '..D....', '.D.....', 'D......'], 1, 14],
  [['G.G', '.G.', 'G.G'], 3, 9],
]

/** A fedora's brim over the eyes, a coat collar up, a magnifying glass with an emerald lens. */
const INSPECTOR: readonly Layer[] = [
  [TUX.map((r) => r.replaceAll('K', 'D')), 0, 17],
  [FACE, 8, 8],
  [COLLAR, 8, 15],
  [['.....DDDDDD.....', '....DddDDddD....', '....DddddddD....', '....DggggggD....', 'DDDDDDDDDDDDDDDD', '.DddddddddddddD.'], 5, 4],
  [['..GGG..', '.GeeeG.', 'GeeeeeG', 'GeeKeeG', 'GeeeeeG', '.GeeeG.', '..GGG..'], 12, 9],
  [['g...', '.g..', '..d.', '...d', '...d'], 18, 16],
]

/** Hair to a widow's peak, emerald eyes, a pointed goatee, a hand above swinging a gold pendant. */
const HYPNOTIST: readonly Layer[] = [
  [TUX, 0, 17],
  [FACE, 8, 8],
  [PEAK, 8, 5],
  [['KK..KK'], 10, 9],
  [['e..e'], 11, 10],
  [['dd', 'dd', '.d'], 12, 15],
  [['.....dd', '....ddd', '...ddd.', '..ddd..', '.gGg...', '.ggg...'], 19, 0],
  [['....G', '....G', '...G.', '...G.', '..G..', '..G..', '..G..', '.G...', '.G...', 'G....', 'G....'], 17, 6],
  [['.DDDDD.', 'DGGGGGD', 'DGDDDGD', 'DGDGDGD', 'DGDDDGD', 'DGGGGGD', '.DDDDD.'], 14, 17],
]

export const BUSTS_B = { tycoon: TYCOON, dandy: DANDY, magician: MAGICIAN, inspector: INSPECTOR, hypnotist: HYPNOTIST }
