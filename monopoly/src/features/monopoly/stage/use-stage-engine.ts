import { isLite, watchQuality } from './lib/quality'
import { useEffect, useState, type RefObject } from 'react'
import { installStage } from './controls'
import { markSettled } from './lib/settled'
import { StageEngine } from './lib/stage-engine'

export interface StageParts {
  root: RefObject<HTMLDivElement | null>
  camera: RefObject<HTMLDivElement | null>
  billboards: RefObject<HTMLDivElement | null>
  fx: RefObject<HTMLDivElement | null>
  tiles: RefObject<HTMLDivElement | null>
}

/**
 * Under a 3D context a layer rasterises at the device's scale. The tiles' layer is
 * the biggest thing on the screen, so it gets a fixed budget, about 2500 device px
 * across (25 MB) on any phone: past Chrome's tile memory, tiles are thrown away and
 * repainted as the camera moves, and everything crawls. The space in focus stays
 * sharp on its own small layer.
 */
const denseFactor = (): number => Math.min(1.25, (isLite() ? 1900 : 2500) / (1000 * Math.max(1, devicePixelRatio)))

/** One engine per Stage, wired to its elements and installed as `stage.*` while it is up. */
export function useStageEngine(parts: StageParts): StageEngine {
  const [engine] = useState(() => new StageEngine())
  const { root, camera, billboards, fx, tiles } = parts
  useEffect(() => {
    if (!root.current || !camera.current || !billboards.current || !fx.current || !tiles.current) return
    const rootEl = root.current
    const applyDensity = () => {
      const dense = denseFactor()
      rootEl.style.setProperty('--dense', dense.toFixed(3))
      rootEl.style.setProperty('--dense-in', (1 / dense).toFixed(4))
    }
    applyDensity()
    const stopWatching = watchQuality(applyDensity)
    engine.camera.attach(rootEl, camera.current, billboards.current)
    engine.fx.attach(fx.current, tiles.current)
    installStage(engine.controls)
    const watcher = new ResizeObserver(() => {
      engine.camera.resize()
    })
    watcher.observe(rootEl)
    // First paints are the truth, not news: entrances play only from here on.
    const settle = window.setTimeout(() => {
      markSettled(true)
    }, 600)
    return () => {
      stopWatching()
      clearTimeout(settle)
      markSettled(false)
      watcher.disconnect()
      installStage(null)
      engine.tokens.clear()
      engine.fx.detach()
      engine.camera.detach()
    }
  }, [engine, root, camera, billboards, fx, tiles])
  return engine
}
