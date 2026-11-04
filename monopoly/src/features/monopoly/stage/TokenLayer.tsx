import { TOKENS, isTokenId } from '@shared/data/tokens'
import { restSpot, seatedPlayers } from './lib/spots'
import type { TokenRig } from './lib/token-rig'
import { TokenActor } from './TokenActor'
import { useShown } from './shown-store'

/** Every player still in the game, standing where the table says. */
export function TokenLayer({ me, rig }: { me: string; rig: TokenRig }) {
  const shown = useShown()
  return (
    <>
      {seatedPlayers(shown).map((who) => {
        const token = shown.tokens[who]
        if (!isTokenId(token) || !(token in TOKENS)) return null
        return <TokenActor key={who} who={who} token={token} at={restSpot(shown, who)} current={shown.turn === who} mine={who === me} rig={rig} />
      })}
    </>
  )
}
