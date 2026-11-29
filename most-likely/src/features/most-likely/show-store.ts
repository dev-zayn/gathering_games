import { CARD_COUNTS, type MostLikelyOptions } from '@shared/protocol'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// The host's round, kept on their phone: how many cards it plays, picked at
// the front door or in the room's setup, sent with «يلا نبدأ».

const isOptions = (v: unknown): v is MostLikelyOptions =>
  typeof v === 'object' && v !== null && (CARD_COUNTS as readonly unknown[]).includes((v as MostLikelyOptions).cards)

export const showStore = createPersistedStore<MostLikelyOptions>(StorageKeys.cards, { cards: 10 }, isOptions)

export const useShowOptions = () => usePersisted(showStore)
