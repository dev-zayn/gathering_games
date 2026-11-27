import { useMemo, useState } from 'react'
import { SendHorizontal } from 'lucide-react'
import { ANSWERS, LIMITS, QUESTIONS } from '@shared/data/prompts'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { realtime } from '@/lib/realtime/connection'
import { shuffle } from '@shared/random'

interface Props {
  kind: 'question' | 'answer'
  /** Who it goes to, for the placeholder. */
  to: string
}

/** Typing a question or its answer: ready lines a tap away, a field for one's own, a send key. */
export function Composer({ kind, to }: Props) {
  const [text, setText] = useState('')
  const ready = useMemo(() => (kind === 'question' ? shuffle(QUESTIONS).slice(0, 4) : [...ANSWERS]), [kind])
  const max = kind === 'question' ? LIMITS.question : LIMITS.answer
  const send = (line: string) => {
    const clean = line.trim()
    if (!clean) return
    // The field keeps the line: a refused one can be mended. The turn moving on takes the composer away.
    realtime.act({ type: kind, text: clean })
  }
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault()
        send(text)
      }}
    >
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {ready.map((line) => (
          <Button key={line} type="button" variant="paper" size="sm" className="shrink-0 rounded-full font-sans text-13 font-semibold" onClick={() => { send(line) }}>
            {line}
          </Button>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          dir="auto"
          value={text}
          maxLength={max}
          enterKeyHint="send"
          aria-label={kind === 'question' ? `سؤالك لـ${to}` : 'جوابك'}
          placeholder={kind === 'question' ? `اكتب سؤالك لـ${to}…` : 'اكتب جوابك…'}
          onChange={(e) => {
            setText(e.target.value)
          }}
        />
        <Button type="submit" size="icon-lg" aria-label="دز" disabled={!text.trim()} className="h-12.5">
          <SendHorizontal className="-scale-x-100" />
        </Button>
      </div>
    </form>
  )
}
