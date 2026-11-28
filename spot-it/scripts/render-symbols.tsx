// Draws the symbols that exist (src/art/symbols/<slug>.tsx) onto one contact
// sheet, so a drawing can be judged without a browser: each big (96 px), at a
// card's real size (32 px) and small (20 px), its name under it.
//   bun scripts/render-symbols.tsx [slug …]     → scripts/out/sheet.svg and .png
// Every slug when none is named. The PNG comes from macOS's qlmanage.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { createElement, type ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { SYMBOLS } from '../shared/data/spot-symbols'

const root = join(import.meta.dir, '..')
const out = join(root, 'scripts', 'out')
mkdirSync(out, { recursive: true })

const asked = process.argv.slice(2)
const list = SYMBOLS.filter((s) => asked.length === 0 || asked.includes(s.slug))
// A square grid: qlmanage draws a square thumbnail and crops anything wider or taller.
const COLS = Math.max(1, Math.ceil(Math.sqrt(list.length)))
const CELL_W = 170
const CELL_H = 160
const rows = Math.ceil(list.length / COLS)

const place = (markup: string, x: number, y: number, size: number) =>
  markup.replace(/^<svg /, `<svg x="${String(x)}" y="${String(y)}" width="${String(size)}" height="${String(size)}" `)

const cells: string[] = []
for (const [i, s] of list.entries()) {
  const x = (i % COLS) * CELL_W
  const y = Math.floor(i / COLS) * CELL_H
  const file = join(root, 'src', 'art', 'symbols', `${s.slug}.tsx`)
  cells.push(`<rect x="${String(x + 4)}" y="${String(y + 4)}" width="${String(CELL_W - 8)}" height="${String(CELL_H - 8)}" rx="10" fill="#fbf3e2" stroke="#d9b98a"/>`)
  if (!existsSync(file)) {
    cells.push(`<text x="${String(x + CELL_W / 2)}" y="${String(y + 70)}" font-size="13" text-anchor="middle" fill="#c8352e">missing ${s.slug}</text>`)
    continue
  }
  const mod = (await import(file)) as Record<string, ComponentType<{ className?: string }>>
  const Comp = mod[s.slug]
  if (!Comp) {
    cells.push(`<text x="${String(x + CELL_W / 2)}" y="${String(y + 70)}" font-size="13" text-anchor="middle" fill="#c8352e">no export ${s.slug}</text>`)
    continue
  }
  const svg = renderToStaticMarkup(createElement(Comp))
  cells.push(place(svg, x + 10, y + 12, 96))
  cells.push(place(svg, x + 112, y + 30, 32))
  cells.push(place(svg, x + 118, y + 78, 20))
  cells.push(`<text x="${String(x + CELL_W / 2)}" y="${String(y + 140)}" font-size="14" font-family="Geeza Pro, Arial" text-anchor="middle" fill="#2a1a10">${s.name} · ${s.slug}</text>`)
}

const W = Math.max(COLS * CELL_W, rows * CELL_H)
const H = W
// Drawn at twice its size, so the PNG shows the 20 px one as a phone would.
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${String(W)} ${String(H)}" width="${String(W * 2)}" height="${String(H * 2)}"><rect width="100%" height="100%" fill="#d9b98a"/>${cells.join('')}</svg>`
const svgPath = join(out, 'sheet.svg')
writeFileSync(svgPath, sheet)
execFileSync('qlmanage', ['-t', '-s', String(2 * Math.max(W, H)), '-o', out, svgPath], { stdio: 'ignore' })
console.log(`${String(list.length)} symbols → ${svgPath}.png`)
