// The parts the dealers' busts share, in the bust's 26 × 26 grid: a face (its
// eyes at x 11 and 14), and the bodies under it. Each dealer lays its own hair,
// hat and props over them (busts-a.ts, busts-b.ts).

export type Layer = readonly [rows: readonly string[], x: number, y: number]

/** Ten wide, nine tall, from the forehead to the neck; stamped at (8, 8) unless a dealer stoops. */
export const FACE: readonly string[] = [
  '.DgGggggD.',
  '.DgGggggD.',
  '.DgKggKgD.',
  'dDggggggDd',
  '.DgggdggD.',
  '.DggggggD.',
  '..DgKKgD..',
  '...DggD...',
  '....gg....',
]

/** A dinner jacket: deep gold, gold lapels, a pearl shirt front, a black bow tie and a stud. From y 17. */
export const TUX: readonly string[] = [
  '........DddppppddD........',
  '....DdddddgKKKKgdddddD....',
  '..DdddddddgppppgdddddddD..',
  '.DddddddddgppppgddddddddD.',
  '.DdddddddddgppgdddddddddD.',
  '.DdddddddddgpGgdddddddddD.',
  '.DddddddddddggddddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
]

/** Bare shoulders, a pearl necklace, a gown with a sweetheart neckline. From y 17. */
export const GOWN: readonly string[] = [
  '.........DggggggD.........',
  '....DgggggpggggpgggggD....',
  '..DggggggggppppggggggggD..',
  '.DggggggggggggggggggggggD.',
  '.DdddddggggggggggggdddddD.',
  '.DdddddddddggggdddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
]

/** Shoulders hunched up round a stooping head. From y 13. */
export const HUNCH: readonly string[] = [
  '...DddD............DddD...',
  '..DddddD..........DddddD..',
  '.DdddddddD......DdddddddD.',
  '.DddddddddD....DddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
  '.DddddddddddddddddddddddD.',
]

/** A collar turned up beside the neck (a coat's). */
export const COLLAR: readonly string[] = ['D........D', 'DD......DD', 'DdD....DdD']

/** Hair slicked back to a widow's peak. At (8, 5). */
export const PEAK: readonly string[] = ['..DDDDDD..', '.DddddddD.', '.DddddddD.', '.Dd.dd.dD.']

/** The same rows read right to left (a figure's other side). */
export const mirror = (rows: readonly string[]): string[] => rows.map((r) => Array.from({ length: r.length }, (_, i) => r.charAt(r.length - 1 - i)).join(''))
