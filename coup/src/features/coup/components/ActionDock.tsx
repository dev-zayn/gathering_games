import { useState } from 'react'
import { Eye, Hourglass } from 'lucide-react'
import { ACTIONS } from '@shared/data/court'
import type { CoupAction, CoupView } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { realtime } from '@/lib/realtime/connection'
import { ActionGrid } from './ActionGrid'
import { CardChoice } from './CardChoice'
import { ExamineVerdict } from './ExamineVerdict'
import { RespondKeys } from './RespondKeys'
import { TargetPicker } from './TargetPicker'

interface Props {
  view: CoupView
  me: string
}

const act = (action: Record<string, unknown>) => {
  haptic()
  realtime.act(action)
}

const WHY: Record<string, string> = {
  challenge: 'خسرت التحدّي: اختار ورقة تخسرها',
  caught: 'انكشفت: اختار ورقة تخسرها',
  coup: 'انقلاب عليك! اختار ورقة تخسرها',
  assassinate: 'اغتالوك! اختار ورقة تخسرها',
}

/** A line while the table waits on someone else. */
function Waiting({ text }: { text: string }) {
  return (
    <p className="flex items-center justify-center gap-2 py-3 text-center text-14 font-medium text-ink-soft">
      <Hourglass aria-hidden className="size-4 animate-breathe text-gold" />
      {text}
    </p>
  )
}

/** What this phone does now, under its hand: the turn's keys, its say on a claim, a card to give up, an exchange, an examination. */
export function ActionDock({ view, me }: Props) {
  const [aiming, setAiming] = useState<{ action: CoupAction; turn: number } | null>(null)
  const name = (id: string) => view.seats.find((s) => s.id === id)?.name ?? '؟'
  const turnKey = view.log[0]?.n ?? 0
  const seat = view.seats.find((s) => s.id === me)

  if (!view.dealt) return <Waiting text="دخلت بعد التوزيع: تتفرّج هاللعبة." />
  if (view.phase === 'between' || view.phase === 'over') return null
  if (seat?.out) return <Waiting text="انطردت من البلاط. تفرّج لين تخلص اللعبة." />

  switch (view.phase) {
    case 'turn': {
      if (view.turn !== me) return <Waiting text={`${name(view.turn)} يفكّر شيسوّي…`} />
      const target = aiming?.turn === turnKey ? aiming.action : null
      if (target)
        return (
          <TargetPicker
            view={view}
            action={target}
            onBack={() => {
              setAiming(null)
            }}
            onTarget={(id) => {
              setAiming(null)
              act({ type: 'declare', action: target, target: id })
            }}
          />
        )
      return (
        <ActionGrid
          view={view}
          onPick={(action) => {
            if (ACTIONS[action].targeted) setAiming({ action, turn: turnKey })
            else act({ type: 'declare', action })
          }}
        />
      )
    }
    case 'respond':
    case 'blocked':
      if (view.canPass)
        return (
          <RespondKeys
            view={view}
            me={me}
            onChallenge={() => {
              act({ type: 'challenge' })
            }}
            onBlock={(role) => {
              act({ type: 'block', role })
            }}
            onPass={() => {
              act({ type: 'pass' })
            }}
          />
        )
      return <Waiting text={view.claim?.actor === me ? 'ننتظر شيگولون…' : 'ننتظر الباقين…'} />
    case 'lose':
      if (view.losing?.who !== me) return <Waiting text={`${name(view.losing?.who ?? '')} يختار ورقة يخسرها…`} />
      return (
        <CardChoice
          key={`lose-${String(turnKey)}`}
          title={WHY[view.losing.why] ?? 'اختار ورقة تخسرها'}
          note="الورقة تنقلب للكل وتطلع من إيدك."
          cards={view.hand}
          pick={1}
          confirm="اقلبها"
          tone="crimson"
          onConfirm={([card]) => {
            act({ type: 'lose', card })
          }}
        />
      )
    case 'exchange':
      if (!view.exchange) return <Waiting text={`${name(view.turn)} يبدّل ورقه ويّا البلاط…`} />
      return (
        <CardChoice
          key={`keep-${String(turnKey)}`}
          title={`اختار ${view.exchange.keep === 1 ? 'ورقة وحدة تبقى' : 'ورقتين يبقون'} وياك`}
          note="الباقي يرجع للبلاط مخبوط."
          cards={view.exchange.cards}
          pick={view.exchange.keep}
          start={view.hand.map((c) => c.id)}
          confirm="خلّيهم"
          tone="gold"
          onConfirm={(cards) => {
            act({ type: 'keep', cards })
          }}
        />
      )
    case 'examine': {
      const ex = view.examine
      if (!ex) return null
      if (!ex.shown && ex.of === me)
        return (
          <CardChoice
            key={`show-${String(turnKey)}`}
            title={`${name(ex.by)} يريد يشوف وحدة من ورقك`}
            note="إنت تختار يا ورقة يشوف. بس هو يشوفها."
            cards={view.hand}
            pick={1}
            confirm="راويه إياها"
            tone="gold"
            onConfirm={([card]) => {
              act({ type: 'show', card })
            }}
          />
        )
      if (ex.card)
        return (
          <ExamineVerdict
            card={ex.card}
            of={name(ex.of)}
            onDecide={(force) => {
              act({ type: 'decide', force })
            }}
          />
        )
      return (
        <p className="flex items-center justify-center gap-2 py-3 text-14 text-ink-soft">
          <Eye aria-hidden className="size-4 animate-breathe text-inquisitor" />
          {ex.shown ? `${name(ex.by)} يتفرّج على ورقة ${ex.of === me ? 'منك' : name(ex.of)}…` : `${name(ex.of)} يختار يا ورقة يراوي…`}
        </p>
      )
    }
  }
}
