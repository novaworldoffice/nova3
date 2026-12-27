import type { CSSProperties } from 'react'
import { useChristmas } from '../hooks/christmas-context'

/**
 * A sparse, deterministic flake field: just a few tiny snowflakes
 * drifting slowly through the background, like a quiet winter evening
 * outside the shop. Three faint depth layers, minimal sideways drift,
 * and only 18 flakes total (12 on mobile, via CSS) so the snowfall
 * adds atmosphere without ever demanding attention.
 */
const FLAKES = Array.from({ length: 18 }, (_, i) => {
  const layer = i % 3 // 0 = far, 1 = mid, 2 = near
  const spread = (seed: number, range: number) => ((i * seed + seed * 7) % 100) / 100 * range
  return {
    left: (i * 53 + 7) % 100,
    size: [1.8 + spread(13, 0.9), 2.4 + spread(17, 1), 3.2 + spread(19, 1.2)][layer],
    duration: [23 + spread(23, 9), 20 + spread(29, 7), 17 + spread(31, 6)][layer],
    delay: -((i * 19) % 26),
    // Barely-there sideways drift, alternating direction.
    sway: (6 + spread(11, 10)) * (i % 2 === 0 ? 1 : -1),
    drift: (spread(41, 20) - 10).toFixed(1),
    opacity: [0.16 + spread(7, 0.12), 0.24 + spread(7, 0.14), 0.32 + spread(7, 0.18)][layer],
    blur: [0, 0.2, 0.5][layer],
  }
})

/** Very subtle snowfall overlay. Pure decoration: never blocks interaction. */
export function ChristmasDecor() {
  const { christmas } = useChristmas()
  if (!christmas) return null
  return (
    <div className="snow-layer" aria-hidden="true">
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              '--sway': `${flake.sway}px`,
              '--drift': `${flake.drift}px`,
              '--flake-blur': `${flake.blur}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
