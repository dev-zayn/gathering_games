import { useState } from 'react'

export interface EntryLine {
  text: string
  refused: boolean
}

interface Words {
  /** Said while the app's sheet is up, if anything. */
  pending?: string
  done: (code: string) => string
  refused: (code: string) => string
}

/**
 * A way into a room or a tournament through گعدة's own sheet: the keys stay down while it is
 * up, a refusal is said in words, a cancel says nothing. Once in, the app takes the page away.
 */
export function useEntry() {
  const [busy, setBusy] = useState(false)
  const [line, setLine] = useState<EntryLine | null>(null)

  const run = async (go: () => Promise<string>, words: Words) => {
    setBusy(true)
    setLine(words.pending ? { text: words.pending, refused: false } : null)
    try {
      const code = await go()
      setLine({ text: words.done(code), refused: false })
    } catch (e) {
      setBusy(false)
      const code = e instanceof Error ? e.message : ''
      setLine(code === 'cancelled' ? null : { text: words.refused(code), refused: true })
    }
  }

  return { busy, line, run }
}
