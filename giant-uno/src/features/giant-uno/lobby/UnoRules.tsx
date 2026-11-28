import { cardOf, signed } from '@shared/data/deck'
import { cn } from '@/lib/utils'
import { CardFace } from '../cards/CardFace'

const STEPS = [
  'كل واحد ياخذ 7 ورقات. بدورك العب ورقة تطابق اللي فوق الكومة باللون، أو الرقم، أو الرمز.',
  'ما عندك شي يركب؟ اسحب ورقة، وإذا ركبت تگدر تلعبها هسه.',
  'لمن تنزّل الورقة قبل الأخيرة صيح «وحدة!». إذا مسكك أحد ما صايح قبل الحركة الجاية، تسحب 2.',
  'أول واحد يخلّص ورقه ياخذ نقاط الورق اللي بإيد الباقين.',
] as const

/** Each special card by a card of its kind from the deck (an id is a card: red skip, yellow reverse, green +2, the wilds). */
const SPECIALS = [
  { card: 19, name: 'تخطّي', how: 'اللي بعدك يروح دوره.' },
  { card: 46, name: 'عكس', how: 'الدور يمشي بالعكس. إذا تلعبون ثنين، تلعب مرة ثانية.' },
  { card: 73, name: signed(2), how: 'اللي بعدك يسحب ورقتين ويروح دوره.' },
  { card: 100, name: 'جوكر', how: 'ينلعب على أي ورقة، وتختار اللون.' },
  { card: 102, name: `جوكر ${signed(4)}`, how: 'تختار اللون واللي بعدك يسحب 4. ينلعب بس إذا ما عندك من اللون، واللي بعدك يگدر يتحدّاك.' },
  { card: 106, name: 'جوكر القاعدة', how: 'ورقتين فارغات: صاحب الغرفة يختار شنو تسوّي قبل التوزيع.' },
] as const

/** How بقت وحدة! is played: a cream panel in the guests' lobby, or `bare` in the door's sheet. */
export function UnoRules({ bare = false }: { bare?: boolean }) {
  const body = (
    <>
      <ol className="flex flex-col gap-2">
        {STEPS.map((step, i) => (
          <li key={step} className="flex gap-2.5 text-15 leading-relaxed text-ink-soft">
            <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-gold font-display text-16 leading-none text-ink">
              {String(i + 1)}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <ul className="flex flex-col">
        {SPECIALS.map((s) => (
          <li key={s.name} className="flex items-center gap-3 border-t-2 border-divider py-2">
            <CardFace card={cardOf(s.card)} className="w-10 shadow-card" />
            <span className="flex min-w-0 flex-col">
              <span className="font-display text-18 leading-tight text-ink">{s.name}</span>
              <span className="text-13 leading-relaxed text-ink-soft">{s.how}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  )
  if (bare) return <div className="flex flex-col gap-3">{body}</div>
  return (
    <section className={cn('flex flex-col gap-3 rounded-card border-2 border-ink bg-cream p-4 text-ink shadow-hard-lg')}>
      <h2 className="font-display text-24 leading-tight">شلون نلعب؟</h2>
      {body}
    </section>
  )
}
