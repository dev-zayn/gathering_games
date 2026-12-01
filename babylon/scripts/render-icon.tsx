// The game's icon: a fan of three cards (a king, the ace of stars, a queen) standing on
// warm clay brick in the Ishtar Gate's doorway at dusk (its two towers, a gold bull and a
// dragon walking toward the door on each, an amber-to-rose sky), under a band of gold rosettes,
// drawn by the game's own art (src/features/babylon/art). Writes public/favicon.svg,
// art/icon.svg and art/icon.png (512 px, the store's tile; macOS's qlmanage draws it).
//   bun scripts/render-icon.tsx
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { CardFace } from '../src/features/babylon/art/cards/CardFace'
import { circle, star } from '../src/features/babylon/art/geom'
import { BULL, DRAGON } from '../src/features/babylon/art/keepers/beasts'
import { P } from '../src/features/babylon/art/palette'
import { CROWN, PETALS } from '../src/features/babylon/art/props/petals'
import { Relief } from '../src/features/babylon/art/Relief'
import { GOLD, WHITE } from '../src/features/babylon/art/tones'

const root = join(import.meta.dir, '..')
const s = (v: number) => String(Math.round(v * 100) / 100)

/** A picture's root <svg>, placed and sized in the icon (and its viewBox swapped, to crop). */
function place(el: ReactElement, x: number, y: number, w: number, h: number, viewBox?: string): string {
  let svg = renderToStaticMarkup(el)
  if (viewBox) svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${viewBox}"`)
  return svg.replace('<svg ', `<svg x="${s(x)}" y="${s(y)}" width="${s(w)}" height="${s(h)}" preserveAspectRatio="xMidYMid slice" `)
}

/** One card of the fan: its shadow, then the card, turned about the fan's pivot. */
function card(el: ReactElement, turn: number, dx: number, dy: number): string {
  const w = 138
  const h = w * 1.4
  const x = 256 - w / 2 + dx
  const y = 262 + dy
  return `<g transform="rotate(${s(turn)} 256 600)">
<rect x="${s(x + 7)}" y="${s(y + 9)}" width="${s(w)}" height="${s(h)}" rx="12" fill="${P.brickDeep}" fill-opacity="0.45"/>
${place(el, x, y, w, h)}
</g>`
}

/** The band of gold rosettes across the top. */
function band(): string {
  const rosette = (cx: number) =>
    place(
      <svg viewBox="0 0 100 100">
        <Relief figure={{ parts: [PETALS] }} tone={GOLD} rim={2} edge={2.6} />
        <Relief figure={{ parts: [`${CROWN}${circle(50, 50, 14)}`] }} tone={WHITE} rim={1.6} edge={2} />
        <path d={circle(50, 50, 7.4)} fill={P.lapis} stroke={P.lapisDeep} strokeWidth={2} />
      </svg>,
      cx - 33,
      2,
      66,
      66,
    )
  return `<rect x="0" y="0" width="512" height="70" fill="${P.lapis}"/>
<path d="M0 66H512" stroke="${P.gold}" stroke-width="5"/>
<path d="M0 72H512" stroke="${P.lapisDeep}" stroke-width="5"/>
${[40, 148, 256, 364, 472].map(rosette).join('')}`
}

/** A gold beast from the gate's frieze, `flip` turning it to walk right. */
function beast(kind: 'bull' | 'dragon', x: number, y: number, w: number, flip: boolean): string {
  const el = (
    <svg viewBox="0 0 100 86">
      <Relief figure={kind === 'bull' ? BULL : DRAGON} tone={GOLD} rim={1.8} edge={2.2} />
    </svg>
  )
  const h = (w * 86) / 100
  return flip ? `<g transform="translate(${s(2 * x + w)} 0) scale(-1 1)">${place(el, x, y, w, h)}</g>` : place(el, x, y, w, h)
}

/** Stepped merlons on a wall's top, from x0 to x1. */
function merlons(x0: number, x1: number, top: number, w: number, h: number, gap: number): string {
  const count = Math.floor((x1 - x0 + gap) / (w + gap))
  const start = x0 + (x1 - x0 - (count * (w + gap) - gap)) / 2
  let d = ''
  for (let i = 0; i < count; i++) {
    const x = start + i * (w + gap)
    const t = [top, top - h / 3, top - (2 * h) / 3, top - h]
    d += `M${s(x)} ${s(t[0] ?? 0)}V${s(t[1] ?? 0)}H${s(x + w / 6)}V${s(t[2] ?? 0)}H${s(x + w / 3)}V${s(t[3] ?? 0)}H${s(x + (2 * w) / 3)}V${s(t[2] ?? 0)}H${s(x + (5 * w) / 6)}V${s(t[1] ?? 0)}H${s(x + w)}V${s(t[0] ?? 0)}Z`
  }
  return d
}

const wall = (x0: number, x1: number, top: number, w: number, h: number) =>
  `M${s(x0)} ${s(top)}H${s(x1)}V520H${s(x0)}Z${merlons(x0 + 4, x1 - 4, top, w, h, 8)}`

/** The gate at dusk: the sky, the middle wall, the arch, the towers and their beasts. */
function gate(): string {
  const rosettes = (x0: number, x1: number, y: number) =>
    Array.from({ length: Math.floor((x1 - x0) / 22) }, (_, i) => x0 + 11 + i * 22 + ((x1 - x0) % 22) / 2)
      .map((x) => `<circle cx="${s(x)}" cy="${s(y)}" r="7.4" fill="${P.white}" stroke="${P.lapisDeep}" stroke-width="2"/><circle cx="${s(x)}" cy="${s(y)}" r="3" fill="${P.gold}"/>`)
      .join('')
  const block = (d: string) => `<path d="${d}" fill="${P.lapis}" stroke="${P.lapisDeep}" stroke-width="5" stroke-linejoin="round"/><path d="${d}" fill="url(#brick)"/>`
  const arch = (r: number) => `M${s(256 - r)} 520V300A${s(r)} ${s(r)} 0 0 1 ${s(256 + r)} 300V520Z`
  return `<defs>
<linearGradient id="sky" x1="0" y1="70" x2="0" y2="230" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${P.duskRose}"/><stop offset="1" stop-color="${P.duskAmber}"/></linearGradient>
<linearGradient id="glow" x1="0" y1="80" x2="0" y2="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${P.duskAmber}" stop-opacity="0.42"/><stop offset="1" stop-color="${P.duskAmber}" stop-opacity="0"/></linearGradient>
<pattern id="brick" width="36" height="18" patternUnits="userSpaceOnUse"><path d="M0 17H36M0 8.5H36M9 0V8.5M27 8.5V17" stroke="${P.lapisDeep}" stroke-opacity="0.4" stroke-width="1.6"/></pattern>
</defs>
<rect width="512" height="512" fill="url(#sky)"/>
<path d="${star(330, 110, 8, 13, 4.8)}" fill="${P.goldLit}"/><circle cx="330" cy="110" r="3.4" fill="${P.white}"/>
${block(wall(112, 400, 176, 26, 22))}
<path d="${arch(122)}" fill="${P.gold}" stroke="${P.lapisDeep}" stroke-width="5"/>
${Array.from({ length: 11 }, (_, i) => {
    const a = Math.PI + (i * Math.PI) / 10
    return `<circle cx="${s(256 + 110 * Math.cos(a))}" cy="${s(300 + 110 * Math.sin(a))}" r="6.4" fill="${P.white}" stroke="${P.goldDeep}" stroke-width="2"/>`
  }).join('')}
<path d="${arch(98)}" fill="${P.brickDeep}" stroke="${P.lapisDeep}" stroke-width="5"/>
${block(wall(-12, 128, 128, 26, 24))}
${block(wall(384, 524, 128, 26, 24))}
<path d="M120 128H130V520H120ZM384 128H394V520H384Z" fill="${P.lapisDeep}" fill-opacity="0.75"/>
${rosettes(-12, 120, 142)}${rosettes(392, 524, 142)}
${beast('bull', 4, 160, 112, true)}
${beast('dragon', 4, 278, 112, true)}
${beast('bull', 396, 160, 112, false)}
${beast('dragon', 396, 278, 112, false)}
<rect width="512" height="512" fill="url(#glow)"/>`
}

/** The warm clay brick the cards stand on: courses and staggered joints, lit at the top. */
function ground(): string {
  const top = 432
  const out = [`<rect x="0" y="${s(top)}" width="512" height="${s(512 - top)}" fill="${P.clay}"/>`]
  for (let i = 0, y = top; y < 512; i++, y += 23) {
    out.push(`<path d="M0 ${s(y)}H512" stroke="${P.clayDeep}" stroke-width="3"/>`)
    out.push(`<path d="M0 ${s(y + 3.5)}H512" stroke="${P.clayLit}" stroke-width="2" stroke-opacity="0.6"/>`)
    for (let x = i % 2 === 0 ? 30 : 74; x < 512; x += 88) out.push(`<path d="M${s(x)} ${s(y)}V${s(y + 23)}" stroke="${P.clayDeep}" stroke-width="3"/>`)
  }
  out.push(`<path d="M0 ${s(top)}H512" stroke="${P.clayDark}" stroke-width="4"/>`)
  return out.join('')
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
${gate()}
${ground()}
<ellipse cx="256" cy="470" rx="170" ry="22" fill="${P.brickDeep}" fill-opacity="0.35"/>
${card(<CardFace rank={13} suit="sun" />, -15, -4, 0)}
${card(<CardFace rank={12} suit="moon" />, 15, 4, 0)}
${card(<CardFace rank={14} suit="star" />, 0, 0, -12)}
${band()}
</svg>`

mkdirSync(join(root, 'art'), { recursive: true })
writeFileSync(join(root, 'art/icon.svg'), svg)
writeFileSync(join(root, 'public/favicon.svg'), svg)
execFileSync('qlmanage', ['-t', '-s', '512', '-o', join(root, 'art'), join(root, 'art/icon.svg')], { stdio: 'ignore' })
copyFileSync(join(root, 'art/icon.svg.png'), join(root, 'art/icon.png'))
execFileSync('rm', [join(root, 'art/icon.svg.png')])
console.log('art/icon.png, art/icon.svg, public/favicon.svg')
