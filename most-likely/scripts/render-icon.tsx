// The game's icon: the show's purple stage under two spotlights, bulbs round
// the frame, a contestant beaming in their podium's light and the crown
// dropping onto them, drawn by the game's own art components
// (src/features/most-likely/art). Writes public/favicon.svg, art/icon.svg and
// art/icon.png (512 px, the store's tile; macOS's qlmanage draws it).
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { Contestant } from '../src/features/most-likely/art/Contestant'
import { Crown } from '../src/features/most-likely/art/Crown'
import { INK, P } from '../src/features/most-likely/art/palette'
import { lookOf } from '../src/features/most-likely/data/contestant-looks'

const root = join(import.meta.dir, '..')

/** A component's <svg>, sized to sit in the icon at its own viewBox's units. */
const art = (markup: string, w: number, h: number) => markup.replace('<svg ', `<svg width="${String(w)}" height="${String(h)}" `)

const look = { ...lookOf(2), light: '#ffdb78' }
const face = art(renderToStaticMarkup(<Contestant look={look} beaming />), 100, 100)
const crown = art(renderToStaticMarkup(<Crown />), 100, 72)

/** Bulbs round the tile's edge, every one lit. */
const bulbs = Array.from({ length: 40 }, (_, i) => {
  const side = Math.floor(i / 10)
  const t = ((i % 10) + 0.5) / 10
  const at = 30 + t * 452
  const [x, y] = side === 0 ? [at, 30] : side === 1 ? [482, at] : side === 2 ? [512 - at, 482] : [30, 512 - at]
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="url(#bulb)"/>`
}).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f0322"/><stop offset="0.5" stop-color="${P.stageDeep}"/><stop offset="1" stop-color="${P.stageLit}"/></linearGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffecb4" stop-opacity="0.5"/><stop offset="1" stop-color="#ffdb78" stop-opacity="0"/></linearGradient>
<radialGradient id="bulb" cx="40%" cy="35%" r="60%"><stop offset="0" stop-color="#fffbe8"/><stop offset="0.5" stop-color="${P.goldLit}"/><stop offset="1" stop-color="${P.gold}"/></radialGradient>
<clipPath id="disc"><circle cx="256" cy="318" r="128"/></clipPath>
</defs>
<rect width="512" height="512" fill="url(#bg)"/>
<g opacity="0.08" stroke="#fff" stroke-width="18">${Array.from({ length: 15 }, (_, i) => `<path d="M${String(i * 36 + 9)} 0 V512"/>`).join('')}</g>
<path d="M150 0 L176 0 L330 512 L-20 512 Z" fill="url(#beam)"/>
<path d="M336 0 L362 0 L532 512 L182 512 Z" fill="url(#beam)"/>
${bulbs}
<circle cx="256" cy="318" r="128" fill="${look.light}"/>
<g clip-path="url(#disc)"><g transform="translate(140 214) scale(2.32)">${face}</g></g>
<circle cx="256" cy="318" r="128" fill="none" stroke="${INK}" stroke-width="7"/>
<g transform="translate(150 70) rotate(-8 106 76) scale(2.12)">${crown}</g>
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
