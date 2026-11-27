import type { PlayerStats, SalfaView } from '@shared/protocol'
import { times } from './count-words'

export interface Title {
  title: string
  line: string
  who: string
}

const TITLES: { key: keyof PlayerStats; title: string; line: (n: number) => string }[] = [
  { key: 'sharp', title: 'المحقق', line: (n) => `صوّت صح ${times(n)}` },
  { key: 'escaped', title: 'الممثل', line: (n) => `فلت ${times(n)} وهو برا السالفة` },
  { key: 'guessed', title: 'اللگّاط', line: (n) => `لگط السالفة ${times(n)}` },
  { key: 'framed', title: 'المظلوم', line: (n) => `صوّتوا عليه ${times(n)} وهو يعرفها` },
]

/** The game's funny titles: each to whoever has the most of it, none for a nobody. */
export function superlatives(view: SalfaView): Title[] {
  const stats = view.stats
  if (!stats) return []
  const out: Title[] = []
  for (const t of TITLES) {
    let best: string | null = null
    let top = 0
    for (const [id, s] of Object.entries(stats)) {
      if (s[t.key] > top) {
        top = s[t.key]
        best = id
      }
    }
    if (best && top > 0) out.push({ title: t.title, line: t.line(top), who: best })
  }
  return out
}
