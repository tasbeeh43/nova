import { useId } from 'react'

/**
 * Lightweight, dependency-free area chart rendered as inline SVG.
 * Kept bespoke (instead of Recharts) for pixel-perfect control inside the
 * compact hero mockup and to avoid responsive-container sizing quirks.
 *
 * @param {number[]} data      Series values.
 * @param {string}   stroke    Line color (CSS color).
 * @param {string}   fill      Gradient base color (CSS color).
 * @param {number}   height    Drawing height in px.
 */
export default function AreaChart({
  data = [],
  stroke = 'var(--color-primary)',
  fill = 'var(--color-primary)',
  height = 120,
  className,
}) {
  const gradientId = useId()
  const width = 320
  const max = Math.max(...data, 1)
  const min = Math.min(...data, 0)
  const range = max - min || 1

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1 || 1)) * width
    const y = height - ((value - min) / range) * (height - 12) - 6
    return [x, y]
  })

  const linePath = points
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ')

  const areaPath = `${linePath} L${width},${height} L0,${height} Z`

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      role="img"
      aria-label="Performance trend chart"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fill} stopOpacity="0.28" />
          <stop offset="100%" stopColor={fill} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradientId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
