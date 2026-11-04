import { deedAt } from '@shared/data/board'
import { TOKENS } from '@shared/data/tokens'
import { OwnerMark } from './OwnerMark'
import { useShown } from './shown-store'

/** The flat half of ownership, one mark per owned deed. */
export function OwnerMarks() {
  const shown = useShown()
  return (
    <>
      {Object.entries(shown.tiles).map(([key, t]) => {
        const tile = Number(key)
        if (!deedAt(tile)) return null
        const token = shown.tokens[t.owner]
        return <OwnerMark key={key} tile={tile} color={token ? TOKENS[token].color : undefined} mortgaged={t.mortgaged} />
      })}
    </>
  )
}
