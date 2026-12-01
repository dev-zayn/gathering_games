// جنجفة بابل's colours for the art (SVG fills take hex; the page's tokens are in
// src/index.css). Babylon at dusk, in fired clay: the screens' ground is a bare mud-brick
// wall in the last light; lapis-glazed brick with beasts in yellow-gold relief is only the
// gate and the keepers' tiles; white-and-gold rosettes, fired clay, ivory cards.

export const P = {
  // The glazed brick: deep lapis, its lit face, the glaze's shine.
  lapisDeep: '#0a1533',
  lapis: '#16337a',
  lapisLit: '#2a56b0',
  glaze: '#5f8fe0',
  // The beasts' relief and every key: glazed yellow-gold.
  gold: '#e2b13c',
  goldLit: '#f7d978',
  goldDeep: '#a8741b',
  // Fired clay: tablets, panels, the points' box.
  clay: '#c27a45',
  clayLit: '#e0a874',
  clayDeep: '#7e4624',
  clayDark: '#3b2417',
  // A clay tablet's face and its incised ink.
  tablet: '#e8cf9c',
  tabletDeep: '#cdb07a',
  // The cards' ivory and the ink they are drawn with.
  ivory: '#f6ecd4',
  ivoryDeep: '#e4d3ad',
  ink: '#241712',
  // The glaze's turquoise (this player's own: a chosen card; the mult's box) and danger's red.
  turquoise: '#2fa89b',
  turquoiseLit: '#79e0cf',
  turquoiseDeep: '#15625a',
  crimson: '#b8322b',
  crimsonLit: '#ee6a55',
  // Silver (the money) and the rosette's white.
  silver: '#c8cdd6',
  silverDeep: '#7d8594',
  white: '#fbf6e8',
  // The screens' ground (index.css --palace, --velvet, --velvet-raised, --velvet-deep):
  // mud brick at dusk and the kiln-dark clay panels on it.
  brick: '#24130b',
  brickPanel: '#3a2216',
  brickRaised: '#4a2c1c',
  brickDeep: '#1a0e08',
  // The dusk sky behind the gate: amber low down, rose above it.
  duskAmber: '#f0a84e',
  duskRose: '#c86a63',
} as const

/** The four suits' inks on ivory: four colours apart, so a flush reads at a glance. */
export const SUIT_INK = {
  sun: '#c25e0c',
  moon: '#1d4aa3',
  star: '#b3242b',
  spade: '#1e6a44',
} as const
