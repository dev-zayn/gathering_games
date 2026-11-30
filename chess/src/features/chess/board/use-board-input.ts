import { useRef, type PointerEvent } from 'react'
import type { Move, Square } from '@shared/chess/types'
import { haptic } from '@/lib/miniapp'
import { slide } from '@/lib/sound'
import { squareAt } from './geometry'
import { playStore } from './play-store'
import { shownStore } from './shown-store'
import { submitMove } from './submit'

/** How far a finger travels before a press becomes a drag, px. */
const DRAG_FROM = 6

interface Hold {
  pointer: number
  /** A finger hides what it holds: the piece rides a little above it. */
  above: number
  from: Square
  x: number
  y: number
  el: HTMLElement | null
  dragging: boolean
  /** The piece was already picked up before this press: a tap puts it down. */
  wasPicked: boolean
}

function squareOf(e: { clientX: number; clientY: number }, board: HTMLElement, flip: boolean): Square | null {
  const r = board.getBoundingClientRect()
  const col = Math.floor(((e.clientX - r.left) / r.width) * 8)
  const row = Math.floor(((e.clientY - r.top) / r.height) * 8)
  if (col < 0 || col > 7 || row < 0 || row > 7) return null
  return squareAt(col, row, flip)
}

/** The picture inside a piece's element: the lift's scale goes on it, never on the element its glide moves. */
const pictureOf = (el: HTMLElement): SVGElement | null => el.querySelector('svg')

function lift(el: HTMLElement | null, dx: number, dy: number) {
  if (!el) return
  el.style.translate = `${String(dx)}px ${String(dy)}px`
  const pic = pictureOf(el)
  if (pic) pic.style.scale = '1.4'
}

function drop(el: HTMLElement | null) {
  if (!el) return
  el.style.translate = ''
  const pic = pictureOf(el)
  if (pic) pic.style.scale = ''
}

/**
 * The hand on the board: tap a piece then a square, or drag it there. Only moves the
 * rules allow are offered (`legal`, empty when it isn't this phone's move). A pawn
 * reaching the last rank asks what it becomes.
 */
export function useBoardInput(legal: readonly Move[], flip: boolean, fen: string) {
  const hold = useRef<Hold | null>(null)

  const commit = (from: Square, to: Square, droppedId: number | null): boolean => {
    const moves = legal.filter((m) => m.from === from && m.to === to)
    const first = moves[0]
    if (!first) return false
    if (moves.length > 1) playStore.patch({ promo: { from, to, droppedId }, selected: from, dragId: null })
    else submitMove(first, droppedId, fen)
    return true
  }

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0 || legal.length === 0) return
    const sq = squareOf(e, e.currentTarget, flip)
    if (sq === null) return
    const picked = playStore.get().selected
    if (picked !== null && picked !== sq && commit(picked, sq, null)) return
    if (!legal.some((m) => m.from === sq)) {
      playStore.patch({ selected: null })
      return
    }
    const id = shownStore.get().pieces.find((p) => p.sq === sq)?.id
    const el = id === undefined ? null : e.currentTarget.querySelector<HTMLElement>(`[data-piece="${String(id)}"]`)
    const above = e.pointerType === 'touch' ? e.currentTarget.getBoundingClientRect().width / 8 / 2.5 : 0
    hold.current = { pointer: e.pointerId, from: sq, x: e.clientX, y: e.clientY, el, dragging: false, wasPicked: picked === sq, above }
    e.currentTarget.setPointerCapture(e.pointerId)
    if (picked !== sq) {
      playStore.patch({ selected: sq, hint: null })
      haptic('select')
      slide()
    }
  }

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const h = hold.current
    if (h?.pointer !== e.pointerId) return
    const dx = e.clientX - h.x
    const dy = e.clientY - h.y
    if (!h.dragging && Math.hypot(dx, dy) < DRAG_FROM) return
    if (!h.dragging) {
      h.dragging = true
      playStore.patch({ dragId: Number(h.el?.dataset.piece ?? NaN) || null })
    }
    lift(h.el, dx, dy - h.above)
  }

  const onPointerUp = (e: PointerEvent<HTMLElement>) => {
    const h = hold.current
    if (h?.pointer !== e.pointerId) return
    hold.current = null
    if (!h.dragging) {
      // A tap on the piece already up puts it down.
      if (h.wasPicked) playStore.patch({ selected: null })
      return
    }
    const to = squareOf({ clientX: e.clientX, clientY: e.clientY - h.above }, e.currentTarget, flip)
    const id = Number(h.el?.dataset.piece ?? NaN) || null
    playStore.patch({ dragId: null })
    // Landed: the piece is put on its square in the next frame, never seen jumping back first.
    if (to !== null && to !== h.from && commit(h.from, to, id)) {
      const el = h.el
      window.requestAnimationFrame(() => {
        drop(el)
      })
      return
    }
    drop(h.el)
  }

  const onPointerCancel = () => {
    const h = hold.current
    hold.current = null
    drop(h?.el ?? null)
    playStore.patch({ dragId: null })
  }

  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel }
}
