import { colorOf, runs, type Cloth } from './pixel'

const cache = new WeakMap<readonly string[], Map<string, string>>()

/** A sprite's pixels as paths (one per colour), placed at (x, y) inside a picture. */
export function Pixels({ rows, x = 0, y = 0, cloth }: { rows: readonly string[]; x?: number; y?: number; cloth?: Cloth }) {
  let paths = cache.get(rows)
  if (!paths) {
    paths = runs(rows)
    cache.set(rows, paths)
  }
  return (
    <g transform={x || y ? `translate(${String(x)} ${String(y)})` : undefined}>
      {[...paths].map(([ch, d]) => (
        <path key={ch} d={d} fill={colorOf(ch, cloth) ?? 'none'} />
      ))}
    </g>
  )
}
