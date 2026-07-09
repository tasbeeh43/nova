import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

const options = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'yearly', label: 'Yearly' },
]

/**
 * Segmented monthly/yearly toggle with a sliding pill (shared layout animation).
 *
 * @param {'monthly'|'yearly'} value
 * @param {(id: string) => void} onChange
 */
export default function BillingToggle({ value, onChange }) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="relative inline-flex rounded-full border border-border bg-surface p-1 shadow-soft">
        {options.map((option) => {
          const isActive = value === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              className={cn(
                'relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300',
                isActive ? 'text-surface' : 'text-muted hover:text-text',
              )}
              aria-pressed={isActive}
            >
              {isActive && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              {option.label}
            </button>
          )
        })}
      </div>
      <span className="inline-flex items-center rounded-full border border-accent bg-accent/25 px-2.5 py-1 text-xs font-semibold text-primary">
        Save 20%
      </span>
    </div>
  )
}
