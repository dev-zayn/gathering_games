// لگطها's palette as raw values, for the SVGs: سوگ الشورجة, the market at noon
// under its awnings (DESIGN.md). Tailwind's tokens are the same colours
// (src/index.css). Every sticker is outlined in INK.

export const P = {
  ink: '#2a1a10',
  inkSoft: '#5c4330',
  white: '#ffffff',
  cream: '#fbf3e2',
  creamDeep: '#efe0bf',
  jute: '#d9b98a',
  juteDeep: '#b8925d',
  juteDark: '#8a6a3f',
  brass: '#e0a83e',
  brassLit: '#f7d27a',
  brassDeep: '#a8701e',
  /** A tray's well: paler than any brass thing, so brass on it still reads. */
  brassPale: '#fcebc0',
  copper: '#c8693a',
  copperLit: '#e8935f',
  copperDeep: '#8e4320',
  /** The triplet's copper well, paler than any copper thing. */
  copperPale: '#f6d2b6',
  teal: '#1f9a94',
  tealLit: '#4fc7bf',
  tealDeep: '#136a66',
  sumac: '#c8352e',
  sumacLit: '#ec5b4f',
  sumacDeep: '#8c211c',
  turmeric: '#f4b630',
  turmericLit: '#ffd56a',
  turmericDeep: '#c4850d',
  orange: '#ee8a2a',
  orangeLit: '#ffb15c',
  orangeDeep: '#b95e10',
  pistachio: '#86b33f',
  pistachioLit: '#b5dc6c',
  pistachioDeep: '#557a22',
  leaf: '#3f9a4a',
  leafLit: '#6cc274',
  leafDeep: '#25692f',
  indigo: '#2e3d8c',
  indigoLit: '#5368c9',
  indigoDeep: '#1d2760',
  sky: '#7fc8ea',
  skyLit: '#b6e3f6',
  skyDeep: '#3f8fbf',
  ice: '#d8f1fb',
  plum: '#7d3f8f',
  plumLit: '#a868bb',
  plumDeep: '#552668',
  pink: '#ee8fb0',
  pinkLit: '#f8bdd2',
  pinkDeep: '#c25d84',
  stone: '#a7a39a',
  stoneLit: '#d2cec4',
  stoneDeep: '#6e6a62',
  night: '#232a3d',
  nightLit: '#454f6b',
  wood: '#a8693a',
  woodLit: '#cf8f57',
  woodDeep: '#6f4120',
  bread: '#d69a4a',
  breadLit: '#f0c27a',
  breadDeep: '#a2652a',
} as const

/** Every sticker's outline: ink, round joins and caps. */
export const INK = {
  stroke: P.ink,
  strokeWidth: 3,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const

/** A template for path data, transforms and keys, where the holes are numbers. */
export const str = (parts: TemplateStringsArray, ...values: readonly (number | string)[]) =>
  String.raw({ raw: parts }, ...values)
