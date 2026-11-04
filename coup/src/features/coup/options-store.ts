import { COUP_WINS, type CoupOptions } from '@shared/protocol'
import { StorageKeys } from '@/constants/storage'
import { createPersistedStore, usePersisted } from '@/lib/persisted-store'

// The last set-up picked, kept on this phone: sent with «ابدأ» by a host.

const isOptions = (v: unknown): v is CoupOptions => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return COUP_WINS.some((w) => w === o.wins) && (o.fifth === 'ambassador' || o.fifth === 'inquisitor')
}

export const optionsStore = createPersistedStore<CoupOptions>(StorageKeys.options, { wins: 1, fifth: 'ambassador' }, isOptions)

export const useOptions = () => usePersisted(optionsStore)
