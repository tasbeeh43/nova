import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

/**
 * Glassy floating accent card that hovers around the dashboard mockup.
 * Combines an entrance animation with a gentle, infinite vertical drift.
 * Hidden on small screens by default to avoid crowding the hero on mobile.
 *
 * @param {number} delay  Entrance delay (s).
 * @param {number} float  Drift amplitude (px).
 */
export default function FloatingCard({
  children,
  className,
  delay = 0,
  float = 10,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn('absolute z-20', className)}
    >
      <motion.div
        animate={{ y: [0, -float, 0] }}
        transition={{
          duration: 5 + float / 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="rounded-2xl border border-border bg-surface/80 p-3 shadow-glass backdrop-blur-md"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
