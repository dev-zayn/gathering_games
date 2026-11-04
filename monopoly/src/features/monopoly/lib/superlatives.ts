import type { MonopolyView, PlayerStats } from '@shared/protocol'

// The funny titles at the end, from `stats`: only with real numbers, each to
// whoever earned it most. A tie goes to the first in the order of play.

export interface Superlative {
  id: string
  title: string
  who: string
  line: string
}

interface Rule {
  id: string
  title: string
  score: (s: PlayerStats) => number
  line: (n: number) => string
}

const RULES: readonly Rule[] = [
  { id: 'landlord', title: 'أكبر مؤجّر', score: (s) => s.rentEarned, line: (n) => `جمع ${String(n)} إيجار` },
  { id: 'tenant', title: 'صديق المؤجّرين', score: (s) => s.rentPaid, line: (n) => `دفع ${String(n)} إيجار` },
  { id: 'jailbird', title: 'ابن التوقيف', score: (s) => s.jailed, line: (n) => `انلزم ${String(n)} مرات` },
  { id: 'doubles', title: 'ملك الدبل', score: (s) => s.doubles, line: (n) => `جاب ${String(n)} دبل` },
  { id: 'builder', title: 'أبو البنايات', score: (s) => s.built, line: (n) => `بنى ${String(n)} بناية` },
  { id: 'trader', title: 'شيخ الدلّالين', score: (s) => s.trades, line: (n) => `سوّى ${String(n)} صفقات` },
  { id: 'buyer', title: 'أبو الطوابو', score: (s) => s.bought, line: (n) => `اشترى ${String(n)} طابو` },
]

export function superlatives(view: MonopolyView): Superlative[] {
  const stats = view.stats
  if (!stats) return []
  return RULES.flatMap((rule) => {
    let best: { who: string; n: number } | null = null
    for (const p of view.players) {
      const row = stats[p.id]
      const n = row ? rule.score(row) : 0
      if (n > 0 && (!best || n > best.n)) best = { who: p.id, n }
    }
    return best ? [{ id: rule.id, title: rule.title, who: best.who, line: rule.line(best.n) }] : []
  })
}
