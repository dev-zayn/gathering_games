import { useState } from 'react'
import type { TradeSide } from '@shared/protocol'
import { EMPTY_SIDE } from '../lib/trade'
import type { TradeDraft } from './sheets-store'

/** The offer being written. Picking another partner clears what was to come from the last one. */
export function useTradeDraft(draft: TradeDraft | undefined, firstPartner: string) {
  const [to, setTo] = useState(draft?.to ?? firstPartner)
  const [give, setGive] = useState<TradeSide>(draft?.give ?? EMPTY_SIDE)
  const [get, setGet] = useState<TradeSide>(draft?.get ?? EMPTY_SIDE)
  return {
    to,
    give,
    get,
    setGive,
    setGet,
    pickPartner: (id: string) => {
      if (id === to) return
      setTo(id)
      setGet(EMPTY_SIDE)
    },
  }
}
