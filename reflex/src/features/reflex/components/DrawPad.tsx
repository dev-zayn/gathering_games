import type { ReflexTap, ReflexView } from '@shared/protocol'
import { SignalPad } from './SignalPad'

interface Props {
  view: ReflexView
  lit: boolean
  /** This phone's go, as the host has it (or as it was just sent). */
  yours: ReflexTap | null
  record: boolean
  onTap: (timeStamp: number) => void
}

/** What the pad says, and how it is lit, at each moment of a draw. */
function look(view: ReflexView, lit: boolean, yours: ReflexTap | null, record: boolean) {
  if (!view.dealt) return { line: 'تتفرج هالجولة', tag: 'WATCH', sub: 'بالجولة الجاية تلعب', lit: '' }
  if (view.phase === 'result') {
    const row = view.rows.find((r) => r.you)
    const tap = row?.tap ?? { kind: 'miss' }
    if (row?.won && tap.kind === 'time') return { line: `${String(tap.ms)}ms`, tag: '+1', sub: 'إنت الأسرع!', lit: 'bg-success-soft' }
    if (tap.kind === 'time') return { line: `${String(tap.ms)}ms`, tag: 'MISS', sub: 'أبطأ بشوية', lit: '' }
    if (tap.kind === 'foul') return { line: 'استعجلت!', tag: 'FOUL', sub: 'دست قبل الإشارة', lit: 'bg-plasma-soft' }
    return { line: 'ما دست', tag: 'TOO SLOW', sub: 'الإشارة راحت عليك', lit: '' }
  }
  if (yours?.kind === 'time') {
    return { line: `${String(yours.ms)}ms`, tag: record ? 'NEW RECORD' : 'NICE', sub: `ننتظر الباقين ${String(view.done)}/${String(view.of)}`, lit: '' }
  }
  if (yours?.kind === 'foul') return { line: 'استعجلت!', tag: 'FOUL', sub: 'طلعت من هالجولة', lit: 'bg-plasma-soft animate-shake' }
  if (lit) return { line: 'دوس!', tag: 'NOW!', sub: '', lit: 'bg-coin text-screen' }
  return { line: 'استنى…', tag: 'WAIT', sub: 'لا تدوس قبل ما يضوي', lit: '' }
}

/** This phone's pad in the room's draw: the whole of it is the key (`SignalPad`). */
export function DrawPad({ view, lit, yours, record, onTap }: Props) {
  const l = look(view, lit, yours, record)
  return (
    <SignalPad
      head={`DRAW ${String(view.draw)}`}
      line={l.line}
      tag={l.tag}
      sub={l.sub}
      tint={l.lit}
      go={l.lit.includes('bg-coin')}
      beat={`${String(view.draw)}-${l.line}`}
      disabled={!view.dealt}
      onTap={onTap}
    />
  )
}
