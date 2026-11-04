import { place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'

interface Props {
  text: string
  x: number
  y: number
  ms: number
  delay?: number
}

/** A painted speech bubble with its tail on the speaker; kept on the screen on a narrow phone. */
export function SpeechBubble({ text, x, y, ms, delay }: Props) {
  const { w } = screenSize()
  const cx = Math.max(82, Math.min(w - 82, x))
  return (
    <Act
      kf={[
        { offset: 0, opacity: 0, transform: place(cx, y + 14, -8, 0.3) },
        { offset: 0.18, opacity: 1, transform: place(cx, y - 2, 3, 1.14) },
        { offset: 0.28, opacity: 1, transform: place(cx, y, -2, 1) },
        { offset: 0.86, opacity: 1, transform: place(cx, y - 2, -2, 1) },
        { offset: 1, opacity: 0, transform: place(cx, y - 10, -2, 0.92) },
      ]}
      ms={ms}
      delay={delay}
      className="absolute start-0 top-0"
    >
      <div dir="rtl" className="paper-face relative rounded-card border-2 border-paper-ink px-4 pt-1 pb-2 shadow-court">
        <span className="whitespace-nowrap font-decree text-28 leading-none text-crimson">{text}</span>
        <span className="paper-face absolute -bottom-2 start-1/2 size-4 -translate-x-1/2 rotate-45 border-e-2 border-b-2 border-paper-ink" />
      </div>
    </Act>
  )
}
