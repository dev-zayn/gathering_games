import type { CoupRole } from '@shared/protocol'

// Each character's colours as token classes (src/index.css), whole class
// names so Tailwind sees them: the emblem's two fills, its text, the deep
// ground of its card, its border, and the glow behind the emblem.

export interface RoleStyle {
  fill: string
  fill2: string
  text: string
  ground: string
  border: string
  glow: string
  /** A key or chip in the character's colour. */
  chip: string
}

export const ROLE_STYLE: Record<CoupRole, RoleStyle> = {
  duke: {
    fill: 'fill-duke',
    fill2: 'fill-duke-2',
    text: 'text-duke',
    ground: 'bg-duke-deep',
    border: 'border-duke/45',
    glow: 'from-duke/30',
    chip: 'border-duke/50 bg-duke-deep text-duke',
  },
  assassin: {
    fill: 'fill-assassin',
    fill2: 'fill-assassin-2',
    text: 'text-assassin',
    ground: 'bg-assassin-deep',
    border: 'border-assassin/40',
    glow: 'from-assassin/25',
    chip: 'border-assassin/45 bg-assassin-deep text-assassin',
  },
  captain: {
    fill: 'fill-captain',
    fill2: 'fill-captain-2',
    text: 'text-captain',
    ground: 'bg-captain-deep',
    border: 'border-captain/45',
    glow: 'from-captain/30',
    chip: 'border-captain/50 bg-captain-deep text-captain',
  },
  ambassador: {
    fill: 'fill-ambassador',
    fill2: 'fill-ambassador-2',
    text: 'text-ambassador',
    ground: 'bg-ambassador-deep',
    border: 'border-ambassador/45',
    glow: 'from-ambassador/30',
    chip: 'border-ambassador/50 bg-ambassador-deep text-ambassador',
  },
  inquisitor: {
    fill: 'fill-inquisitor',
    fill2: 'fill-inquisitor-2',
    text: 'text-inquisitor',
    ground: 'bg-inquisitor-deep',
    border: 'border-inquisitor/45',
    glow: 'from-inquisitor/30',
    chip: 'border-inquisitor/50 bg-inquisitor-deep text-inquisitor',
  },
  contessa: {
    fill: 'fill-contessa',
    fill2: 'fill-contessa-2',
    text: 'text-contessa',
    ground: 'bg-contessa-deep',
    border: 'border-contessa/45',
    glow: 'from-contessa/30',
    chip: 'border-contessa/50 bg-contessa-deep text-contessa',
  },
}
