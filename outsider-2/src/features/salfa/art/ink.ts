// برا السالفة's palette as raw values, for the SVGs (Tailwind's tokens are the
// same colours, src/index.css). Every sticker is outlined in INK.

export const P = {
  ink: '#2a1a14',
  inkSoft: '#5e463a',
  paper: '#fffaf0',
  paperDeep: '#f3e6cc',
  floor: '#f6e7cc',
  floorDeep: '#ead3ad',
  carpet: '#b0303a',
  carpetDeep: '#7a1d27',
  carpetLit: '#d9524f',
  indigo: '#2b3f8f',
  indigoDeep: '#1b2763',
  indigoLit: '#4a63c4',
  saffron: '#f6b23a',
  saffronLit: '#ffd06b',
  saffronDeep: '#c47f12',
  mint: '#22a38b',
  mintLit: '#5fd3b9',
  mintDeep: '#137060',
  pome: '#e23a55',
  pomeLit: '#ff6b81',
  pomeDeep: '#9e1832',
  sky: '#58b7e6',
  plum: '#8a4fa8',
  olive: '#8aa13a',
  brass: '#d9a441',
  brassLit: '#f3cf74',
  brassDeep: '#9c6b1c',
  tea: '#b8431f',
  teaLit: '#e0743a',
  glass: '#e9f6f8',
  white: '#ffffff',
} as const

/** Every sticker's outline: ink, round joins and caps. */
export const INK = {
  stroke: P.ink,
  strokeWidth: 2.6,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const

/** A template for path data, transforms and keys, where the holes are numbers. */
export const str = (parts: TemplateStringsArray, ...values: readonly (number | string)[]) =>
  String.raw({ raw: parts }, ...values)
