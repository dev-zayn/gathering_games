// The people's emblems: Enkidu, the priestess, the silent guard, the porter,
// Gilgamesh with his lions, Nebuchadnezzar.
import { circle, n, rrect } from '../geom'
import type { Figure } from '../tones'
import { bar, oval, ribbon, trace } from './shapes'

/** A horn from its root, tapering along a curve. */
const horn = (side: 1 | -1) =>
  ribbon(
    trace(12, (t) => [50 + side * (9 + 18 * t - 4 * t * t), 31 - 3 * t - 14 * t * t] as const),
    (t) => 8 * (1 - t) + 1.4,
  )

export const enkidu: Figure = {
  parts: [
    'M50 29Q28 29 26 50Q25 68 22 80Q30 83 38 78L50 80L62 78Q70 83 78 80Q75 68 74 50Q72 29 50 29Z',
    horn(-1) + horn(1),
    oval(31, 40, 5.5, 3, 25) + oval(69, 40, 5.5, 3, -25),
    'M38 50Q38 33 50 33Q62 33 62 50Q62 60 56 64H44Q38 60 38 50Z',
    'M40 60Q45 65 50 64Q55 65 60 60Q63 72 56 82H44Q37 72 40 60Z',
  ],
  cuts:
    'M30 58Q27 66 31 72Q35 75 36 70M70 58Q73 66 69 72Q65 75 64 70' +
    'M44 69Q47 71 50 69Q53 71 56 69M44 75Q47 77 50 75Q53 77 56 75',
  holes: oval(44.5, 47, 2.8, 1.7) + oval(55.5, 47, 2.8, 1.7) + 'M45 58H55V59.8H45Z',
}

export const priestess: Figure = {
  parts: [
    'M46 24Q64 20 70 34Q74 50 72 66Q73 76 78 82H52Q56 70 54 56Z',
    'M45 24Q58 24 58 38Q58 48 54 56Q56 64 62 70Q70 72 74 82H26Q30 72 40 70Q44 66 43 60Q37 60 35 55L33 52L30 50L33 46Q32 38 34 32Q37 24 45 24Z',
    'M33 33Q46 26 60 31L60 36Q46 32 34 38Z',
    circle(35, 35, 4.2),
  ],
  cuts: 'M62 40Q66 54 64 66M67 38Q70 52 69 64M34 72Q44 76 56 74',
  holes: oval(39.5, 43, 2.6, 1.6, -6) + 'M35 52.5H39V54H35Z',
}

export const silent: Figure = {
  parts: [
    'M34 50Q34 34 50 34Q66 34 66 50Q66 66 50 72Q34 66 34 50Z',
    'M31 40Q31 21 50 21Q69 21 69 40Z' + rrect(28, 37, 44, 6, 3),
    rrect(46.5, 48, 7, 24, 3.5) + rrect(41, 66, 18, 16, 6),
  ],
  cuts: 'M37.5 51Q41.5 55 45.5 51M54.5 51Q58.5 55 62.5 51M36 30Q50 25 64 30M41 70Q44 74 47 70',
  holes: 'M40 61.5H46V63.3H40ZM54 61.5H60V63.3H54Z',
}

export const porter: Figure = {
  parts: [
    oval(61, 38, 15, 13.5, -20) + bar(54, 26, 71, 51, 2),
    bar(48, 64, 38, 80, 6.5) + bar(54, 63, 62, 80, 6.5) + rrect(30, 78, 11, 4, 2) + rrect(58, 78, 11, 4, 2),
    'M36 42Q42 37 49 39L58 58Q57 66 50 67Q43 68 42 62Z',
    circle(34, 33, 6.5),
    bar(40, 45, 31, 53, 5.5),
    bar(31, 40, 26, 82, 3.4),
  ],
  cuts: 'M47 61Q51 63 56 60',
  holes: oval(31.5, 32.5, 1.6, 1.2),
}

/** A rampant lion beside the hero, facing out: `side` -1 on the left, 1 on the right (mirrored). */
function lion(side: 1 | -1): string {
  const d =
    'M17 29L22 26L24 21L28 23L31 18.5L34 23L38.5 21.5L38 26.5L42 29L38.5 32L41 37L37.5 38.5' +
    'Q40 50 37.5 61L39.5 81H32L31.5 74L28 69L25 81H18.5L21.5 76Q23 64 25.5 56Q25 49 27.5 45' +
    'L18 48L16 45L25.5 39.5L23 37L17.5 36L20 33L16.5 31.5Z'
  return side === -1 ? d : d.replace(/(-?\d*\.?\d+)([ ,])(-?\d*\.?\d+)/g, (_, a: string, sep: string, b: string) => `${n(100 - Number(a))}${sep}${b}`).replace(/H(-?\d*\.?\d+)/g, (_, a: string) => `H${n(100 - Number(a))}`)
}

export const gilgamesh: Figure = {
  parts: [
    lion(-1),
    lion(1),
    'M43 38H57L61 82H39Z',
    bar(44, 42, 37, 32, 5) + bar(56, 42, 63, 32, 5),
    'M42 25Q42 18 50 18Q58 18 58 25L59.5 37Q56 39.5 54 36H46Q44 39.5 40.5 37Z' + circle(41.5, 36.5, 3.4) + circle(58.5, 36.5, 3.4),
    oval(50, 27, 5.2, 6.2),
    'M44.5 31.5H55.5L54.5 42Q50 44.5 45.5 42Z',
  ],
  cuts: 'M44 52H56M43 60H57M42 68H58M41 76H59',
  holes: oval(23, 29, 1.6, 1.2) + oval(77, 29, 1.6, 1.2) + oval(47.8, 26.5, 1.2, 0.9) + oval(52.2, 26.5, 1.2, 0.9) + 'M46.5 35.5H53.5V36.7H46.5ZM46.8 39H53.2V40.2H46.8Z',
}

export const nebuchadnezzar: Figure = {
  parts: [
    'M64 42Q71 50 69 60Q67 67 58 66L57 82H32L34 58L32 56.5L34 54.5L28.5 52L35 44L37 42Z',
    'M36 43L39 23H61L64 43Z' + 'M46 23.5L50 15L54 23.5Z',
    rrect(34, 38, 32, 6.5, 3),
  ],
  cuts: 'M38.6 29H61.4',
  holes:
    oval(41, 48, 3, 1.6, -6) +
    'M44 47.5Q48 46 50 48.6Q47 49.4 44 47.5Z' +
    [62, 68, 74].map((y) => bar(36, y, 55, y, 2)).join('') +
    'M61 49Q66 52 64 58Q60 56 61 49Z' +
    [39, 44.5, 50, 55.5, 61].map((x) => circle(x, 41.2, 1.4)).join(''),
}
