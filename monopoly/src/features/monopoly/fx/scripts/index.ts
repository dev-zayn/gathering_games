import type { MonoEvent } from '@shared/protocol'
import type { Run } from '../run'
import { auctionOpenScript, auctionVoidScript, auctionWonScript, bidScript } from './auction'
import { cardScript, jailCardScript } from './card'
import { cashScript } from './cash'
import { boughtScript, declinedScript, deedScript, levelScript, mortgagedScript } from './deeds'
import { jailTryScript, orderRollScript, rollScript } from './dice'
import { bankruptScript, debtScript, monopolyScript, overScript, timeUpScript } from './fortune'
import { jailedScript, releasedScript } from './jail'
import { landScript, moveScript, offerBuyScript } from './move'
import { rentAskedScript, rentDueScript, rentMissedScript } from './rent'
import { tradeDoneScript, tradeNoScript, tradeSentScript } from './trade'
import { orderSetScript, orderTieScript, pickedScript, turnScript } from './turn'

export type Script = (run: Run) => Promise<void>

/** The script playing an event. */
export function scriptFor(e: MonoEvent): Script {
  switch (e.k) {
    case 'picked':
      return (r) => pickedScript(r, e)
    case 'orderRoll':
      return (r) => orderRollScript(r, e)
    case 'orderTie':
      return (r) => orderTieScript(r, e)
    case 'orderSet':
      return (r) => orderSetScript(r, e)
    case 'turn':
      return (r) => turnScript(r, e)
    case 'roll':
      return (r) => rollScript(r, e)
    case 'move':
      return (r) => moveScript(r, e)
    case 'land':
      return (r) => landScript(r, e)
    case 'cash':
      return (r) => cashScript(r, e)
    case 'offerBuy':
      return (r) => offerBuyScript(r, e)
    case 'bought':
      return (r) => boughtScript(r, e)
    case 'declined':
      return (r) => declinedScript(r, e)
    case 'auctionOpen':
      return (r) => auctionOpenScript(r, e)
    case 'bid':
      return (r) => bidScript(r, e)
    case 'auctionWon':
      return (r) => auctionWonScript(r, e)
    case 'auctionVoid':
      return (r) => auctionVoidScript(r)
    case 'deed':
      return (r) => deedScript(r, e)
    case 'rentDue':
      return (r) => rentDueScript(r, e)
    case 'rentAsked':
      return (r) => rentAskedScript(r, e)
    case 'rentMissed':
      return (r) => rentMissedScript(r, e)
    case 'card':
      return (r) => cardScript(r, e)
    case 'jailCard':
      return (r) => jailCardScript(r, e)
    case 'jailed':
      return (r) => jailedScript(r, e)
    case 'jailTry':
      return (r) => jailTryScript(r, e)
    case 'released':
      return (r) => releasedScript(r, e)
    case 'level':
      return (r) => levelScript(r, e)
    case 'mortgaged':
      return (r) => mortgagedScript(r, e)
    case 'monopoly':
      return (r) => monopolyScript(r, e)
    case 'debt':
      return (r) => debtScript(r, e)
    case 'bankrupt':
      return (r) => bankruptScript(r, e)
    case 'tradeSent':
      return (r) => tradeSentScript(r, e)
    case 'tradeDone':
      return (r) => tradeDoneScript(r, e)
    case 'tradeNo':
      return (r) => tradeNoScript(r, e)
    case 'timeUp':
      return (r) => timeUpScript(r)
    case 'over':
      return (r) => overScript(r, e)
    case 'bidPass':
      return (r) => {
        r.land()
        return Promise.resolve()
      }
  }
}
