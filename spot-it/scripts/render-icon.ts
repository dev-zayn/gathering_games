// The game's icon, the arcade's way: the night floor with its pixel grid, one
// round card in its coin tube on a hard pixel shadow, four of the deck's emoji on
// it. Writes public/favicon.svg and art/icon.png (512 px, the store's tile;
// macOS's qlmanage draws it, with Apple's colour emoji).
//   bun scripts/render-icon.ts
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'

const root = join(import.meta.dir, '..')
const EMOJI_FONT = 'Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'
// The arcade's tokens (src/index.css): --night, --cabinet, --crt, --coin, the grid's line.
const C = { night: '#120d24', cabinet: '#1d1638', crt: '#0a0716', coin: '#ffd23f', grid: '#2a2150' }

const grid = Array.from({ length: 15 }, (_, i) => {
  const at = String((i + 1) * 32)
  return `<path d="M${at} 0V512M0 ${at}H512" stroke="${C.grid}" stroke-width="2"/>`
}).join('')

/** One emoji on the card: its centre, its size, its turn. */
const thing = (glyph: string, x: number, y: number, size: number, turn: number) =>
  `<text x="${String(x)}" y="${String(y)}" font-size="${String(size)}" text-anchor="middle" dominant-baseline="central" font-family="${EMOJI_FONT}" transform="rotate(${String(turn)} ${String(x)} ${String(y)})">${glyph}</text>`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<rect width="512" height="512" fill="${C.night}"/>
${grid}
<circle cx="268" cy="268" r="200" fill="${C.crt}"/>
<circle cx="256" cy="256" r="216" fill="none" stroke="${C.coin}" stroke-opacity="0.3" stroke-width="10"/>
<circle cx="256" cy="256" r="200" fill="${C.cabinet}" stroke="${C.coin}" stroke-width="16"/>
${thing('☕', 252, 184, 176, -6)}
${thing('🍉', 152, 312, 136, 14)}
${thing('🐪', 362, 304, 136, -10)}
${thing('🌴', 262, 402, 118, 6)}
</svg>`

writeFileSync(join(root, 'public', 'favicon.svg'), svg)
const out = join(root, 'scripts', 'out')
mkdirSync(out, { recursive: true })
const tmp = join(out, 'icon.svg')
writeFileSync(tmp, svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', out, tmp], { stdio: 'ignore' })
copyFileSync(join(out, 'icon.svg.png'), join(root, 'art', 'icon.png'))
console.log('public/favicon.svg, art/icon.png')
