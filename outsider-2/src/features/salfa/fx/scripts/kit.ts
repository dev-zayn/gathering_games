import type { SalfaView } from '@shared/protocol'
import { stage } from '../../stage/controls'
import type { Point } from '../moments/Flyer'

// Small things every script reaches for.

export const seatAt = (id: string): Point => stage.seatAt(id)

export const trayAt = (): Point => stage.trayAt()

/** A seat's face and name as the newest view has them. */
export function who(view: SalfaView, id: string | null | undefined, me: string): { look: number; name: string } {
  const p = view.players.find((x) => x.id === id)
  return { look: p?.look ?? 0, name: id === me ? 'إنت' : (p?.name ?? '؟') }
}

/** A seat's size on screen, for what flies to it. */
export function seatSize(id: string): number {
  return stage.seatBox(id)?.width ?? 60
}
