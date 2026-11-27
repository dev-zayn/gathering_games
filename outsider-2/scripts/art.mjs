// Draws برا السالفة's store tile (art/icon.svg, 1024×1024) and share picture
// (art/poster.svg, 1200×630) from the game's own art components, then their PNGs
// with headless Chrome. `bun run art` (bun reads the .tsx and the `@/` alias).
//
// Plain JS on purpose: scripts/ is in no tsconfig, and a .tsx here would break the
// type-checked lint. The components are typed where they live.

import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  Cushion,
  Face,
  FACE_LOOKS,
  Logo,
  Mask,
  P,
  QMark,
  Rug,
  TeaTray,
} from '../src/features/salfa/art/index.ts'

const ROOT = join(import.meta.dirname, '..')
const OUT = join(ROOT, 'art')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const FONT = join(ROOT, 'src/fonts/baloo-bhaijaan-2-arabic-600.woff2')

const r1 = (v) => Math.round(v * 10) / 10
let uid = 0

/** One art component as a nested <svg> at (x, y) sized w×h, its ids made unique. */
function place(el, x, y, w, hgt, transform) {
  const k = ++uid
  const svg = renderToStaticMarkup(el)
    .replaceAll('_R_', `_R${k}_`)
    .replace(/ class="[^"]*"/, '')
    .replace('<svg ', `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(hgt)}" `)
  return transform ? `<g transform="${transform}">${svg}</g>` : svg
}

/** A seat: the cushion, and the face in a round sticker on it (masked if asked).
 *  Without the cushion it's a die-cut sticker: a cream edge round the ink. */
function seat(look, mood, cx, cy, d, { mask = false, tilt = 0, cushion = true } = {}) {
  const l = FACE_LOOKS[look]
  const c = d * 1.34
  const k = ++uid
  const r = d / 2
  return `<g transform="rotate(${tilt} ${r1(cx)} ${r1(cy)})">
    ${cushion ? place(h(Cushion, { color: l.seat, shade: l.seatShade }), cx - c / 2, cy - c / 2 + d * 0.06, c, c) : ''}
    ${cushion ? '' : `<circle cx="${r1(cx)}" cy="${r1(cy + d * 0.035)}" r="${r1(r + d * 0.085)}" fill="${P.ink}"/>
    <circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r + d * 0.085)}" fill="${P.ink}"/>
    <circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r + d * 0.06)}" fill="${P.paper}"/>`}
    <clipPath id="seat${k}"><circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}"/></clipPath>
    <circle cx="${r1(cx)}" cy="${r1(cy + d * 0.045)}" r="${r1(r + d * 0.03)}" fill="${P.ink}"/>
    <circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="${l.seat}"/>
    <g clip-path="url(#seat${k})">${place(h(Face, { look, mood }), cx - r, cy - r, d, d)}</g>
    <circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="none" stroke="${P.ink}" stroke-width="${r1(d * 0.03)}"/>
    ${mask ? place(h(Mask), cx - r + d * 0.22, cy - r + d * 0.31, d * 0.56, d * 0.28) : ''}
  </g>`
}

/** The house's cream floor tiles (كاشي) under everything. */
function floor(w, hgt, tile) {
  return `<defs><pattern id="tiles" width="${tile}" height="${tile}" patternUnits="userSpaceOnUse">
      <rect width="${tile}" height="${tile}" fill="${P.floor}"/>
      <path d="M0 0H${tile}M0 0V${tile}" stroke="${P.floorDeep}" stroke-width="${r1(tile * 0.03)}"/>
      <path d="M${tile / 2} ${r1(tile * 0.36)}L${r1(tile * 0.64)} ${tile / 2}L${tile / 2} ${r1(tile * 0.64)}L${r1(tile * 0.36)} ${tile / 2}Z" fill="${P.floorDeep}"/>
    </pattern></defs>
    <rect width="${w}" height="${hgt}" fill="url(#tiles)"/>`
}

const svgDoc = (w, hgt, body, style = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${hgt}" width="${w}" height="${hgt}">${style}${body}</svg>\n`

// ── The store tile: the rug, four seats round it, the outsider masked, a "?" ──
const icon = svgDoc(
  1024,
  1024,
  [
    floor(1024, 1024, 170),
    place(h(Rug), -138, -394, 1300, 1820, 'rotate(-9 512 512)'),
    seat(0, 'shock', 182, 182, 260, { tilt: -6, cushion: false }),
    seat(4, 'sweat', 168, 858, 236, { tilt: 5, cushion: false }),
    seat(8, 'think', 860, 852, 246, { tilt: 8, cushion: false }),
    seat(2, 'smug', 500, 540, 540, { mask: true, tilt: -4, cushion: false }),
    place(h(QMark), 650, 50, 370, 370, 'rotate(12 835 235)'),
  ].join(''),
)

// ── The share picture: the logo over the rug, the faces round it ──
const fontCss = `<style>@font-face{font-family:'Baloo Bhaijaan 2';font-weight:600 800;src:url(data:font/woff2;base64,${readFileSync(FONT).toString('base64')}) format('woff2')}</style>`
const ring = [
  [0, 'happy', 250, 120],
  [3, 'calm', 470, 92],
  [6, 'think', 730, 92],
  [10, 'smug', 950, 120],
  [11, 'talk', 250, 512],
  [9, 'happy', 470, 540],
  [7, 'calm', 730, 540],
  [1, 'shock', 950, 512],
]
const poster = svgDoc(
  1200,
  630,
  [
    floor(1200, 630, 150),
    place(h(Rug), 120, -330, 960, 1344, 'rotate(90 600 342)'),
    ...ring.map(([look, mood, x, y], i) => seat(look, mood, x, y, 150, { tilt: i % 2 ? 5 : -5 })),
    seat(5, 'sweat', 112, 316, 150, { tilt: -4 }),
    seat(2, 'smug', 1072, 326, 150, { mask: true, tilt: 4 }),
    place(h(TeaTray), 816, 330, 150, 150),
    place(h(QMark), 1092, 186, 100, 100, 'rotate(12 1142 236)'),
    place(h(Logo), 258, 150, 620, 358),
  ].join(''),
  fontCss,
)

writeFileSync(join(OUT, 'icon.svg'), icon)
writeFileSync(join(OUT, 'poster.svg'), poster)

// ── The PNGs, through headless Chrome ──
const scratch = mkdtempSync(join(tmpdir(), 'salfa-art-'))
for (const [name, svg, w, hgt] of [
  ['icon', icon, 1024, 1024],
  ['poster', poster, 1200, 630],
]) {
  const page = join(scratch, `${name}.html`)
  writeFileSync(
    page,
    `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;width:${w}px;height:${hgt}px;overflow:hidden}svg{display:block}</style>${svg}`,
  )
  execFileSync(CHROME, [
    '--headless',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--virtual-time-budget=2000',
    `--screenshot=${join(OUT, `${name}.png`)}`,
    `--window-size=${w},${hgt}`,
    `file://${page}`,
  ], { stdio: 'ignore' })
}
rmSync(scratch, { recursive: true, force: true })
console.log('art/icon.svg, art/icon.png, art/poster.svg, art/poster.png')
