// The game's icon: the red table with its rays, a black wild card behind and a
// yellow «1» in front, both in the deck's own drawing (white card stock, a white
// disc, the number outlined in ink). Writes public/favicon.svg, art/icon.svg and
// art/icon.png (512 px, the store's tile; macOS's qlmanage draws it). Lalezar is embedded so
// the number is the cards' own face wherever the SVG is opened.
//   bun scripts/render-icon.ts
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'

const root = join(import.meta.dir, '..')
// The tokens in src/index.css.
const C = { lit: '#e2333a', table: '#c8161f', deep: '#93101a', dark: '#55070e', paper: '#fffdf8', ink: '#1c1210', wild: '#201a19', yellow: '#ffc21a', red: '#e5262e', green: '#12a150', blue: '#1767d6' }
const font = readFileSync(join(root, 'src/fonts/lalezar-latin-400.woff2')).toString('base64')

const rays = Array.from({ length: 24 }, (_, i) => {
  const a = (i * 15 * Math.PI) / 180
  const b = ((i * 15 + 7.5) * Math.PI) / 180
  const p = (t: number) => `${(256 + Math.cos(t) * 520).toFixed(1)} ${(210 + Math.sin(t) * 520).toFixed(1)}`
  return `<path d="M256 210 L${p(a)} L${p(b)} Z" fill="#fff" fill-opacity="0.06"/>`
}).join('')

/** One card, 100 × 150, its face and middle drawn by `inner`. */
const card = (face: string, inner: string, at: string) => `<g transform="${at}">
<rect width="100" height="150" rx="11" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
<rect x="5" y="5" width="90" height="140" rx="7" fill="${face}"/>
<g transform="translate(50 75)">${inner}</g></g>`

const one = `<circle r="33" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
<text y="21" text-anchor="middle" font-family="Lalezar" font-size="62" fill="${C.yellow}" stroke="${C.ink}" stroke-width="7.5" stroke-linejoin="round" paint-order="stroke" transform="skewX(-8)">1</text>`
const corner = (x: number, y: number, r: number) =>
  `<text x="0" y="8" transform="translate(${String(x)} ${String(y)}) rotate(${String(r)}) skewX(-8)" text-anchor="middle" font-family="Lalezar" font-size="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke">1</text>`

const quarter = (i: number, fill: string) => {
  const at = (deg: number) => `${(Math.cos((deg * Math.PI) / 180) * 33).toFixed(2)} ${(Math.sin((deg * Math.PI) / 180) * 33).toFixed(2)}`
  return `<path d="M0 0 L${at(180 + i * 90)} A33 33 0 0 1 ${at(270 + i * 90)} Z" fill="${fill}"/>`
}
const wheel = `<g transform="rotate(-20)">${[C.red, C.yellow, C.green, C.blue].map((c, i) => quarter(i, c)).join('')}<circle r="33" fill="none" stroke="${C.ink}" stroke-width="3"/></g>`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<defs>
<style>@font-face{font-family:Lalezar;src:url(data:font/woff2;base64,${font}) format('woff2');}</style>
<radialGradient id="t" cx="50%" cy="41%" r="75%"><stop offset="0" stop-color="${C.lit}"/><stop offset="0.45" stop-color="${C.table}"/><stop offset="0.8" stop-color="${C.deep}"/><stop offset="1" stop-color="${C.dark}"/></radialGradient>
</defs>
<rect width="512" height="512" fill="url(#t)"/>
${rays}
${card(C.wild, wheel, 'translate(96 120) rotate(-16) scale(2.05)')}
${card(C.yellow, `${one}`, 'translate(214 96) rotate(10) scale(2.2)')}
<g transform="translate(214 96) rotate(10) scale(2.2)">${corner(17, 22, 0)}${corner(83, 128, 180)}</g>
</svg>`

writeFileSync(join(root, 'public', 'favicon.svg'), svg)
writeFileSync(join(root, 'art', 'icon.svg'), svg)
const out = join(root, 'scripts', 'out')
mkdirSync(out, { recursive: true })
const tmp = join(out, 'icon.svg')
writeFileSync(tmp, svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', out, tmp], { stdio: 'ignore' })
copyFileSync(join(out, 'icon.svg.png'), join(root, 'art', 'icon.png'))
console.log('public/favicon.svg, art/icon.png')
