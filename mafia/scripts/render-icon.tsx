// The game's icon: the city at night in the rain, the moon over the roofs, a
// card face down and the mafioso's card turned up in front of it, drawn by the
// game's own art components (src/features/mafia/art). Writes public/favicon.svg,
// art/icon.svg and art/icon.png (512 px, the store's tile; macOS's qlmanage
// draws it). Rakkas is embedded so the card's name is the game's own face
// wherever the SVG is opened.
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { CardBack } from '../src/features/mafia/art/CardBack'
import { Mafioso } from '../src/features/mafia/art/Mafioso'
import { Moon } from '../src/features/mafia/art/Moon'
import { Skyline } from '../src/features/mafia/art/Skyline'
import { INK, P } from '../src/features/mafia/art/palette'

const root = join(import.meta.dir, '..')
const font = readFileSync(join(root, 'src/fonts/rakkas-arabic-400.woff2')).toString('base64')

/** A component's <svg>, sized to sit in the icon at its own viewBox's units. */
const art = (markup: string, w: number, h: number, extra = '') => markup.replace('<svg ', `<svg width="${String(w)}" height="${String(h)}" ${extra} `)

const back = art(renderToStaticMarkup(<CardBack />), 100, 140)
const mafioso = art(renderToStaticMarkup(<Mafioso />), 84, 84)
const moon = art(renderToStaticMarkup(<Moon />), 100, 100)
const skyline = art(renderToStaticMarkup(<Skyline />), 512, 180)

/** The mafioso's card, 100 × 140: newsprint round a red panel under a spotlight, the name under it. */
const face = `<g>
<rect x="1.5" y="1.5" width="97" height="137" rx="9" fill="${P.paperLit}" stroke="${INK}" stroke-width="3"/>
<rect x="8" y="8" width="84" height="98" rx="5" fill="${P.blood}" stroke="${INK}" stroke-width="2.5"/>
<rect x="8" y="8" width="84" height="98" rx="5" fill="url(#spot)"/>
<svg x="8" y="22" width="84" height="84" viewBox="0 0 84 84" overflow="hidden"><g>${mafioso}</g></svg>
<rect x="8" y="8" width="84" height="98" rx="5" fill="none" stroke="${INK}" stroke-width="2.5"/>
<text x="50" y="129" text-anchor="middle" direction="rtl" font-family="Rakkas" font-size="22" fill="${INK}">مافيا</text>
</g>`

const rain = Array.from({ length: 34 }, (_, i) => {
  const x = (i * 97) % 540
  const y = (i * 53) % 470
  return `<path d="M${String(x)} ${String(y)} l-7 34" stroke="#c9d6ff" stroke-opacity="0.22" stroke-width="2" stroke-linecap="round"/>`
}).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<defs>
<style>@font-face{font-family:Rakkas;src:url(data:font/woff2;base64,${font}) format('woff2');}</style>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04070f"/><stop offset="0.45" stop-color="${P.nightDeep}"/><stop offset="0.8" stop-color="${P.night}"/><stop offset="1" stop-color="${P.nightLit}"/></linearGradient>
<radialGradient id="spot" cx="50%" cy="35%" r="65%"><stop offset="0" stop-color="${P.paperLit}" stop-opacity="0.5"/><stop offset="1" stop-color="${P.paperLit}" stop-opacity="0"/></radialGradient>
<radialGradient id="glow" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="${P.lamp}" stop-opacity="0.28"/><stop offset="1" stop-color="${P.lamp}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="512" height="512" fill="url(#sky)"/>
<g transform="translate(316 24) scale(1.7)">${moon}</g>
<g transform="translate(0 332)">${skyline}</g>
<ellipse cx="262" cy="300" rx="230" ry="200" fill="url(#glow)"/>
${rain}
<g transform="translate(70 128) rotate(-14) scale(2.05)">${back}</g>
<g transform="translate(210 104) rotate(9) scale(2.3)">${face}</g>
</svg>`

writeFileSync(join(root, 'public', 'favicon.svg'), svg)
writeFileSync(join(root, 'art', 'icon.svg'), svg)
const out = join(root, 'scripts', 'out')
mkdirSync(out, { recursive: true })
const tmp = join(out, 'icon.svg')
writeFileSync(tmp, svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', out, tmp], { stdio: 'ignore' })
copyFileSync(join(out, 'icon.svg.png'), join(root, 'art', 'icon.png'))
console.log('public/favicon.svg, art/icon.svg, art/icon.png')
