// معركة الأساطيل's colours for the art (SVG fills take hex; the page's tokens are in
// src/index.css under the same names). A command centre at night: gunmetal panels,
// a radar's green on near-black glass, stencil yellow for every key and warning, red
// for a hit and danger, white for a miss, cyan for a scan.

export const P = {
  // The room and its panels: near-black blue-grey, gunmetal, a lit edge.
  night: '#0c1216',
  panel: '#1a2228',
  panelLit: '#26323a',
  panelDeep: '#0f161a',
  steel: '#3a4852',
  steelLit: '#5b6b76',
  // A radar's glass and its green phosphor.
  glass: '#07130f',
  radar: '#36d68f',
  radarLit: '#8ff5c4',
  radarDeep: '#12553a',
  // Stencil yellow: every key a hand reaches for, a warning stripe.
  yellow: '#f0c232',
  yellowLit: '#ffe07a',
  yellowDeep: '#9c7a12',
  // A hit, fire, danger.
  red: '#e2432f',
  redLit: '#ff8a6b',
  redDeep: '#7d1c12',
  // A miss: a white splash.
  white: '#e9eef1',
  whiteDeep: '#a9b4bb',
  // A scan.
  cyan: '#45c6f2',
  cyanDeep: '#145a73',
  // Friendly hulls (navy grey) and the enemy's (olive drab), and a wreck's char.
  friend: '#8c9aa5',
  friendLit: '#b8c4cc',
  friendDeep: '#4d5a64',
  foe: '#7d7a4a',
  foeLit: '#a6a26a',
  foeDeep: '#45432a',
  wreck: '#2b2a29',
  ink: '#0a0e10',
  sea: '#0f2a36',
  seaLit: '#1b4456',
  // Added for the art. Fire's middle, between the red and the yellow.
  orange: '#f28a2e',
  // The hulls' darkest paint: tracks, hatches, barrels, funnels.
  friendDark: '#38444d',
  foeDark: '#34321f',
  // A wreck's char: its hull (the char above is its shaded side), its lit edge, its soot.
  wreckHull: '#3d3935',
  wreckLit: '#625a52',
  wreckDeep: '#171615',
  wreckDark: '#1f1d1c',
  // The officers: skin, hair, a uniform's dark blue.
  skin: '#d39d78',
  skinLit: '#ebc19f',
  skinDeep: '#a26b4b',
  hair: '#2b211c',
  hairGrey: '#b3babe',
  uniform: '#22324a',
  uniformLit: '#35496b',
  uniformDeep: '#131c2b',
} as const
