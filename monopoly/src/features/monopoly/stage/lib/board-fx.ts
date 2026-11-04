import { CORNER, TILE_D, TILE_W, tileCenter, tileRect } from '../geometry'
import { px, turned } from './css'

// What a space does for a moment: dips under a landing token, lifts, rings, glows.
// Everything here is a short-lived element under the fx root with one compositor
// animation, gone when it ends. The tile layer itself is never repainted.

const GOLD = 'var(--color-gold-lit)'
const SETTLE = 'cubic-bezier(.22,1,.36,1)'
/** Heights relative to the fx root (3 above the plane): a copy lies under the day's wash. */
const COPY_Z = -2.2
const PIT_Z = -2.4

const at3d = (c: { x: number; y: number }, z: number): string => `translate3d(${px(c.x)},${px(c.y)},${px(z)})`

export class BoardFx {
  private root: HTMLElement | null = null
  private tiles: HTMLElement | null = null

  attach(root: HTMLElement, tiles: HTMLElement): void {
    this.root = root
    this.tiles = tiles
  }

  detach(): void {
    this.root = null
    this.tiles = null
  }

  /** A token touched down: the space gives a little and throws a ring. */
  land(tile: number, big = false): void {
    this.ring(tile, GOLD, 520, big ? 1.42 : 1.22)
    const copy = this.copy(tile, COPY_Z)
    if (!copy) return
    const c = tileCenter(tile)
    const base = at3d(c, COPY_Z)
    const pit = this.tileBox(tile, 'st-fx-pit', PIT_Z)
    pit.animate([{ opacity: 0.55 }, { opacity: 0 }], { duration: 340, easing: 'ease-out' }).onfinish = () => {
      pit.remove()
    }
    copy.animate(
      [
        { transform: `${base} scale(1)` },
        { transform: `${base} scale(0.955)`, offset: 0.22, easing: 'ease-out' },
        { transform: `${base} scale(1.012)`, offset: 0.62, easing: 'ease-in-out' },
        { transform: `${base} scale(1)` },
      ],
      { duration: 340 },
    ).onfinish = () => {
      copy.remove()
    }
  }

  /** A space lifts, rings and comes down. */
  pulse(tile: number, color: string = GOLD, ms = 900): void {
    this.ring(tile, color, ms * 0.8, 1.42)
    const copy = this.copy(tile, COPY_Z)
    if (!copy) return
    const c = tileCenter(tile)
    const at = (z: number, k: number) => `${at3d(c, z)} scale(${String(k)})`
    copy.animate(
      [
        { transform: at(COPY_Z, 1), easing: 'cubic-bezier(.2,.8,.3,1)' },
        { transform: at(16, 1.06), offset: 0.3, easing: 'ease-in-out' },
        { transform: at(16, 1.06), offset: 0.62, easing: 'cubic-bezier(.5,0,.8,.5)' },
        { transform: at(COPY_Z, 1) },
      ],
      { duration: ms },
    ).onfinish = () => {
      copy.remove()
    }
  }

  /** Every space of `tiles` glows for `ms`. */
  glow(tiles: readonly number[], color: string, ms: number): void {
    for (const tile of tiles) {
      const el = this.tileBox(tile, 'st-fx-glow', 0)
      el.style.color = color
      const n = Math.max(1, Math.round(ms / 700))
      el.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 0.25 }], { duration: ms / n, iterations: n, direction: 'alternate', easing: 'ease-in-out' }).onfinish = () => {
        el.remove()
      }
    }
  }

  private ring(tile: number, color: string, ms: number, grow: number): void {
    const el = this.tileBox(tile, 'st-fx-ring', 0)
    el.style.color = color
    const base = el.style.transform
    el.animate(
      [
        { transform: `${base} scale(0.92)`, opacity: 0.95 },
        { transform: `${base} scale(${String(grow)})`, opacity: 0 },
      ],
      { duration: ms, easing: SETTLE },
    ).onfinish = () => {
      el.remove()
    }
  }

  /** A box the size of the space, turned like it, centred on it. */
  private tileBox(tile: number, cls: string, z: number): HTMLElement {
    const el = document.createElement('div')
    const c = tileCenter(tile)
    const r = tileRect(tile)
    const w = r.corner ? CORNER : TILE_W
    const h = r.corner ? CORNER : TILE_D
    el.className = cls
    el.style.width = px(w)
    el.style.height = px(h)
    el.style.left = px(-w / 2)
    el.style.top = px(-h / 2)
    el.style.transform = `${at3d(c, z)} ${turned(r.rot)}`
    this.root?.append(el)
    return el
  }

  /** A painted copy of the space, centred on its middle, on a layer of its own. */
  private copy(tile: number, z: number): HTMLElement | null {
    const face = this.tiles?.querySelector<HTMLElement>(`[data-tile="${String(tile)}"]`)
    if (!face || !this.root) return null
    const c = tileCenter(tile)
    const host = document.createElement('div')
    host.className = 'st-fx-copy'
    host.style.transform = at3d(c, z)
    const dense = document.createElement('div')
    dense.className = 'st-dense-zero'
    const clone = face.cloneNode(true) as HTMLElement
    const r = tileRect(tile)
    const w = r.corner ? CORNER : TILE_W
    const h = r.corner ? CORNER : TILE_D
    clone.style.left = px(-w / 2)
    clone.style.top = px(-h / 2)
    dense.append(clone)
    host.append(dense)
    this.root.append(host)
    return host
  }
}
