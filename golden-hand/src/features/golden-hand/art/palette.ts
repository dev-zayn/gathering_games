// اليد الذهبية's colours for the art (SVG fills take hex; the page's tokens are in
// src/index.css under the same names). A 1920s card club at night: black lacquer,
// gold leaf and gold line, cream card stock, an emerald and a ruby for jewels.

export const P = {
  // Black lacquer: the club's walls and panels.
  lacquer: '#0b0b0d',
  lacquerLit: '#1c1b20',
  lacquerRaised: '#26242b',
  // Gold leaf and its line.
  gold: '#d9b45a',
  goldLit: '#f3dc96',
  goldDeep: '#9a7630',
  goldDark: '#5c4519',
  // Cream card stock and its ink.
  cream: '#f4ecda',
  creamDeep: '#e2d5b8',
  ink: '#16141a',
  // Jewels: emerald (this player's own; the mult) and ruby (a dealer's rule, a run lost).
  emerald: '#1f8a6a',
  emeraldLit: '#5fd1a8',
  emeraldDeep: '#0f4d3b',
  // A glossed card's enamelled stock.
  emeraldPale: '#cfe8da',
  ruby: '#b4233a',
  rubyLit: '#e85a70',
  rubyDeep: '#6e1222',
  // Champagne: the points' box.
  champagne: '#c9a56a',
  champagneLit: '#ecd3a0',
  champagneDeep: '#7d6033',
  // Pearl: highlights, the chips' edge.
  pearl: '#efe9e1',
  smoke: '#8b8794',
  // Raised black (a black feather, dark glass) and a diamond's white.
  jet: '#36333d',
  ice: '#e8f1ef',
  iceDeep: '#a7bdb8',
} as const

/** The four suits' inks on cream: the classic two colours. */
export const SUIT_INK = {
  heart: '#b4233a',
  diamond: '#b4233a',
  club: '#16141a',
  spade: '#16141a',
} as const

/** A court figure's cloth in its suit: the ink, a deeper fold and a lighter one. */
export const SUIT_CLOTH = {
  heart: { suit: '#b4233a', suitDeep: '#6e1222', suitLit: '#d4495f' },
  diamond: { suit: '#b4233a', suitDeep: '#6e1222', suitLit: '#d4495f' },
  club: { suit: '#16141a', suitDeep: '#0b0b0d', suitLit: '#3d3a45' },
  spade: { suit: '#16141a', suitDeep: '#0b0b0d', suitLit: '#3d3a45' },
} as const
