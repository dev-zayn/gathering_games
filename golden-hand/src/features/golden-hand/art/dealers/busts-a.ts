// The dealers' busts as layers in draw order (bust grid 26 × 26), one jewel
// each: baroness, count, conductor, miser, pickpocket.

import { COLLAR, FACE, GOWN, HUNCH, mirror, PEAK, TUX, type Layer } from './parts'

const WING = ['D....', 'dD...', 'ddD..', 'dddD.', 'ddddD', 'ddddD', 'ddddD', 'ddddd', 'ddddd', 'ddddd', 'ddddd', 'ddddd']

/** Tiara (a ruby in it) on an updo, a folding fan beside her face. */
const BARONESS: readonly Layer[] = [
  [GOWN, 0, 17],
  [FACE, 8, 8],
  [['....DD....', '...DddD...', '...DddD...', '..DDddDD..', '.DddddddD.', 'DdGGrrGGdD', 'DddddddddD', 'Dd......dD', 'Dd......dD', 'D........D'], 8, 1],
  [['p'], 8, 12],
  [['....GGGG.', '...GgGgGG', '..GgGgGgG', '.GgGgGgG.', '.gGgGgG..', 'GgGgGg...', 'gGgG.....', 'Dg.......', 'D........'], 17, 11],
]

/** A cape's high collar behind his head, a widow's peak, a monocle on a chain, a ruby clasp. */
const COUNT: readonly Layer[] = [
  [WING, 2, 5],
  [mirror(WING), 19, 5],
  [TUX, 0, 17],
  [FACE, 8, 8],
  [PEAK, 8, 5],
  [['KK'], 10, 9],
  [['GGG', 'GKG', 'GGG'], 13, 9],
  [['G', 'G', '.G', '.G'], 16, 12],
  [['rr'], 12, 17],
]

/** Wild hair, a big moustache, baton raised; an emerald stud. */
const CONDUCTOR: readonly Layer[] = [
  [
    [
      '...D...D...D......',
      '...dD.DdD.Dd..D...',
      '.D.ddDdddDddD.dD..',
      '.dDddddddddddDdd..',
      'DdddddddddddddddD.',
      '.ddddddddddddddd..',
      'Ddddddddddddddddd.',
      '.ddd........ddddD.',
      'Dddd........dddd..',
      '.ddd........ddd...',
      '..dd........dd....',
      '...D........D.....',
    ],
    4,
    2,
  ],
  [TUX, 0, 17],
  [FACE, 8, 8],
  [['KK..KK'], 10, 9],
  [['dddddd'], 10, 13],
  [['...gG', '...dd', '..ddD', '..dd.', '.ddD.', '.dd..', 'ddD..', 'dd...'], 18, 10],
  [['p...', '.p..', '.p..', '..p.', '..p.', '...p', '...p'], 19, 3],
  [['e'], 13, 22],
]

/** Hunched, a skull cap, a long nose and a squint, clutching a purse with an emerald clasp. */
const MISER: readonly Layer[] = [
  [HUNCH, 0, 13],
  [FACE, 8, 10],
  [['..DDDD..', '.DddddD.', 'DddddddD'], 9, 8],
  [['KK..KK'], 10, 12],
  [['g', 'gG', 'gg'], 13, 13],
  [['....DD....', '...DeeD...', '..DgGggD..', '.DgGggggD.', '.DgGggggD.', '.DggggggD.', '..DDDDDD..'], 8, 19],
  [['gg', 'gg', 'gD'], 7, 21],
  [['gg', 'gg', 'Dg'], 17, 21],
]

/** A flat cap pulled low, a sideways glance and a smirk, collar up, a hand reaching with a ruby. */
const PICKPOCKET: readonly Layer[] = [
  [TUX.map((r) => r.replaceAll('p', 'g').replaceAll('K', 'g')), 0, 17],
  [FACE, 8, 8],
  [COLLAR, 8, 15],
  [['ggKggK'], 10, 10],
  [['.DD.DD'], 10, 9],
  [['gKK'], 12, 14],
  [['...DDDDDD....', '..DddddddDD..', '.DdddddddddD.', '.DddddddddddD', '..DDDDDDDDDD.'], 7, 4],
  [['....gGg', '...gggg', '..dggg.', '..dd...', '.dd....', '.dd....', 'dd.....', 'dd.....', 'd......', 'd......'], 0, 16],
  [['rR'], 5, 14],
]

export const BUSTS_A = { baroness: BARONESS, count: COUNT, conductor: CONDUCTOR, miser: MISER, pickpocket: PICKPOCKET }
