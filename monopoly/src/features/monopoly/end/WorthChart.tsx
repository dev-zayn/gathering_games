import { m, useReducedMotion } from 'framer-motion'
import type { MonopolyView } from '@shared/protocol'
import { TokenArt } from '@/features/monopoly/art/tokens'
import { colorOf, playerOf } from '../lib/players'
import { CHART, chartSeries } from '../lib/worth-chart'

/** The game as a story: each player's worth round by round, a line in their token's colour that draws itself in, named at its end. No axes. */
export function WorthChart({ view }: { view: MonopolyView }) {
  const still = useReducedMotion()
  const series = view.players.flatMap((p) => {
    const values = view.stats?.[p.id]?.worthByRound ?? []
    return values.length > 0 ? [{ id: p.id, values }] : []
  })
  const drawn = chartSeries(series)
  if (Math.max(0, ...series.map((s) => s.values.length)) < 2) return null
  const { width, height } = CHART
  return (
    <section aria-labelledby="worth-title" dir="ltr" className="flex flex-col gap-1 rounded-card paper-face p-3 shadow-court">
      <h2 id="worth-title" dir="rtl" className="font-deed text-18 leading-tight font-bold">
        شلون صارت الفلوس
      </h2>
      <svg viewBox={`0 0 ${String(width)} ${String(height)}`} className="w-full" role="img" aria-label="ثروة كل لاعب بكل جولة">
        <line x1="6" x2={String(width - CHART.right)} y1={height - CHART.bottom} y2={height - CHART.bottom} className="stroke-paper-soft/40" strokeWidth="1" strokeDasharray="2 4" strokeLinecap="round" />
        {drawn.map((s, i) => {
          const player = playerOf(view, s.id)
          const color = colorOf(player)
          return (
            <g key={s.id}>
              <m.path
                d={s.path}
                fill="none"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-paper-lit"
                initial={still ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, delay: 0.6 + i * 0.12, ease: 'easeInOut' }}
              />
              <m.path
                d={s.path}
                fill="none"
                stroke={color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={still ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, delay: 0.6 + i * 0.12, ease: 'easeInOut' }}
              />
              <m.g initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 + i * 0.12 }}>
                <line x1={s.endX} y1={s.endY} x2={s.endX + 6} y2={s.labelY} stroke={color} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx={s.endX} cy={s.endY} r="3.5" fill={color} className="stroke-paper-lit" strokeWidth="1.5" />
                {player?.token && (
                  <foreignObject x={s.endX + 6} y={s.labelY - 8} width="16" height="16">
                    <TokenArt id={player.token} className="size-4" />
                  </foreignObject>
                )}
                <text x={s.endX + 23} y={s.labelY + 4} className="fill-paper-ink font-decree text-12">
                  {s.last}
                </text>
              </m.g>
            </g>
          )
        })}
      </svg>
    </section>
  )
}
