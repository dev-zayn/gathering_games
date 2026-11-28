import { createElement, type ComponentType, type CSSProperties, type ReactNode } from 'react'
import { SYMBOLS } from '@shared/data/spot-symbols'

type Art = ComponentType<{ className?: string; style?: CSSProperties }>

// Every symbol file in this folder, each exporting a component named like its
// file (`Istikan.tsx` → `Istikan`), in the deck's order (shared/data/spot-symbols.ts).
const files = import.meta.glob<Record<string, Art>>('./*.tsx', { eager: true })

const bySlug = new Map<string, Art>()
for (const [path, mod] of Object.entries(files)) {
  const slug = path.replace('./', '').replace('.tsx', '')
  const art = mod[slug]
  if (art) bySlug.set(slug, art)
}

interface Look {
  className?: string
  style?: CSSProperties
}

/** Symbol `i` (its number on the wire) drawn, or null for one not drawn yet. */
export const drawSymbol = (i: number, look: Look = {}): ReactNode => drawThing(SYMBOLS[i]?.slug ?? '', look)

/** One of the market's things by its slug, drawn (the door's keys), or null for one not drawn yet. */
export function drawThing(slug: string, look: Look = {}): ReactNode {
  const art = bySlug.get(slug)
  return art ? createElement(art, look) : null
}

/** The Arabic name of symbol `i`, for a screen reader and the catch line. */
export const symbolName = (i: number): string => SYMBOLS[i]?.name ?? '؟'
