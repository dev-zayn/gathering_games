// A magician's trick in pixels (24 × 24): a black card in a gold border with
// its glyph; the four suit tricks carry the suit's big mark (red suits ruby,
// black suits cream so they read on black).

import type { Suit, TrickId } from '@shared/run/types'
import { BIG } from '../cards/glyphs'
import { fill, grid, plot, rowsOf, stamp } from '../pixel'

const GLYPHS: Readonly<Record<Exclude<TrickId, `trick:${Suit}`>, readonly string[]>> = {
  'trick:rise': [
    '....ee....',
    '...eEee...',
    '..eEeeee..',
    '.eeEeeeee.',
    '....Ee....',
    '....Ee....',
    '....Ee....',
    '..DGGGGD..',
    '..DgGggD..',
    '..DKKKKD..',
    'DGGGGGGGGD',
    '.DDDDDDDD.',
  ],
  'trick:vanish': [
    '......m...',
    'cccc...m..',
    'ccccc.m...',
    'crcrc..c..',
    'crrrc.c..m',
    'ccrcc..c..',
    'cccc.c....',
    'cccc..c.m.',
    'ccc.c.....',
    'cccc..m...',
    'cc.c......',
    'c.c.......',
  ],
  'trick:copy': [
    'cccccc....',
    'crcrcc....',
    'crrrcc....',
    'ccrcdddddd',
    'ccccdccccc',
    'ccccdcrcrc',
    'ccccdcrrrc',
    'ccccdccrcc',
    'ccccdccccc',
    '....dccccc',
    '....dccccc',
    '....dddddd',
  ],
  'trick:gloss': [
    '....ff....',
    '....ef....',
    '...fEef...',
    '...fEef...',
    '..fEeeef..',
    '..fEeeef..',
    '.fEeeeeef.',
    '.fEeeeeef.',
    '.feeeeepf.',
    '..feeeef..',
    '...ffff...',
    '..........',
  ],
  'trick:engrave': [
    '.......GG.',
    '......GggD',
    '......dgD.',
    '.....wD...',
    '....wW....',
    '...wW.....',
    '..wW......',
    '.wW.......',
    'w.........',
    '..........',
    '.gg..gg..g',
    'g..gg..gg.',
  ],
  'trick:gild': [
    '..G....G..',
    '.GGG..GGG.',
    '..G....G..',
    '.....G....',
    '..........',
    '...DDDDD..',
    '..DGGGGGD.',
    '.DGGGGGGGD',
    'DggggGgggD',
    'DgggGGGggD',
    'DddddddddD',
    '.DDDDDDDD.',
  ],
  'trick:jackpot': [
    '..G.......',
    '.GGG......',
    '..G..rRrr.',
    '.....pxpx.',
    '.....gGgg.',
    '.....pdpd.',
    'eEee.eEee.',
    'pfpf.pfpf.',
    'rRrr.rRrr.',
    'pxpx.pxpx.',
    'gGgg.gGgg.',
    'pdpd.pdpd.',
  ],
}

const SUIT_TONES: Readonly<Record<Suit, Readonly<Record<string, string>>>> = {
  heart: { '#': 'r', R: 'R' },
  diamond: { '#': 'r', R: 'R' },
  club: { '#': 'c', R: 'p' },
  spade: { '#': 'c', R: 'p' },
}

const built = new Map<TrickId, readonly string[]>()

export function trickRows(id: TrickId): readonly string[] {
  const known = built.get(id)
  if (known) return known
  const g = grid(24, 24)
  const card = (x: number, y: number) => x >= 5 && x <= 18 && y >= 1 && y <= 22 && !((x === 5 || x === 18) && (y === 1 || y === 22))
  fill(g, 'D', card)
  fill(g, 'g', (x, y) => card(x, y) && x >= 6 && x <= 17 && y >= 2 && y <= 21)
  fill(g, 'K', (x, y) => x >= 7 && x <= 16 && y >= 3 && y <= 20)
  for (const [x, y] of [[7, 3], [16, 3], [7, 20], [16, 20]] as const) plot(g, x, y, 'd')
  for (const [x, y] of [[11, 3], [12, 3], [11, 20], [12, 20]] as const) plot(g, x, y, 'G')
  const suit = id.slice(6) as Suit
  if (suit in SUIT_TONES) stamp(g, BIG[suit], 7, 7, { swap: SUIT_TONES[suit] })
  else stamp(g, GLYPHS[id as keyof typeof GLYPHS], 7, 6)
  const rows = rowsOf(g)
  built.set(id, rows)
  return rows
}
