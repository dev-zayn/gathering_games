import { LIGHTS, lightOf, type SoloRun } from '@/lib/solo-run'
import type { SoloPhase } from '../hooks/use-solo-run'
import { SignalPad } from './SignalPad'

type Playing = Exclude<SoloPhase, { kind: 'done' }>

interface Props {
  phase: Playing
  run: SoloRun
  lit: boolean
  onTap: (timeStamp: number) => void
}

/** What the pad says, and how it is lit, at each moment of the run. */
function look(phase: Playing, lit: boolean, last: boolean) {
  switch (phase.kind) {
    case 'ready':
      return { line: 'جاهز؟', tag: 'READY?', sub: 'دوس على الشاشة وابدي', tint: '' }
    case 'time':
      return { line: `${String(phase.ms)}ms`, tag: last ? 'DONE' : 'NICE', sub: last ? 'خلصت الخمسة!' : 'تجهّز للجاية', tint: '' }
    case 'foul':
      return { line: 'استعجلت!', tag: 'FOUL', sub: 'دست قبل الإشارة، ما تنحسب ونعيدها', tint: 'bg-plasma-soft animate-shake' }
    case 'armed':
      return lit
        ? { line: 'دوس!', tag: 'NOW!', sub: '', tint: 'bg-coin text-screen' }
        : { line: 'استنى…', tag: 'WAIT', sub: 'لا تدوس قبل ما يضوي', tint: '' }
  }
}

/** The run's one pad (`SignalPad`): start key, signal and key for every light. */
export function SoloPad({ phase, run, lit, onTap }: Props) {
  // The time on the pad is the light just counted; otherwise the one coming.
  const light = phase.kind === 'time' ? run.times.length : lightOf(run)
  const l = look(phase, lit, light === LIGHTS)
  const go = phase.kind === 'armed' && lit
  return (
    <SignalPad
      head={phase.kind === 'ready' ? 'SOLO' : `LIGHT ${String(light)}/${String(LIGHTS)}`}
      line={l.line}
      tag={l.tag}
      sub={l.sub}
      tint={l.tint}
      go={go}
      beat={`${String(light)}-${String(run.fouls)}-${l.line}`}
      onTap={onTap}
    />
  )
}
