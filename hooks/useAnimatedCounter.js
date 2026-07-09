import { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

const EASE_OUT = (t) => 1 - Math.pow(1 - t, 3)

/**
 * Animates a number when scrolled into view.
 * Supports suffixes like "K+", "M+", "%", "+".
 */
export function useAnimatedCounter(target, { duration = 2000, decimals = 0 } = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const start = performance.now()

    function tick(now) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = EASE_OUT(progress)
      const current = eased * target

      setValue(
        decimals > 0
          ? parseFloat(current.toFixed(decimals))
          : Math.floor(current),
      )

      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [isInView, target, duration, decimals])

  return { ref, value, isInView }
}
