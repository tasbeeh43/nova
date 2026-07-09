import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { ROUTES } from '@/constants'
import { cn } from '@/utils/cn'

const EASE = [0.22, 1, 0.36, 1]

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

/**
 * Animated price value. Prefixed strings (e.g. "Custom") render statically;
 * numeric prices crossfade + slide when the billing period changes.
 */
function Price({ billing, monthly, yearly, suffix, custom }) {
  if (custom) {
    return (
      <span className="font-heading text-4xl font-semibold text-text">
        Custom
      </span>
    )
  }

  const amount = billing === 'yearly' ? yearly : monthly

  return (
    <div className="flex items-end gap-1">
      <span className="font-heading text-2xl font-semibold text-text">$</span>
      <div className="relative h-11 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={amount}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="block font-heading text-4xl font-semibold leading-[2.75rem] text-text"
          >
            {amount}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mb-1 text-sm font-medium text-muted">{suffix}</span>
    </div>
  )
}

/**
 * Premium pricing card. The highlighted (Pro) variant is larger, elevated,
 * bordered in primary, and wrapped in a soft green glow.
 */
export default function PricingCard({ plan, billing }) {
  const {
    name,
    description,
    features,
    cta,
    badge,
    highlighted,
    monthly,
    yearly,
    suffix,
    custom,
  } = plan

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, scale: highlighted ? 1.01 : 1.02 }}
      transition={{ duration: 0.3, ease: EASE }}
      className={cn(
        'relative flex flex-col rounded-3xl border bg-surface p-8 transition-shadow duration-300',
        highlighted
          ? 'border-primary/40 shadow-large lg:-my-4 lg:p-9'
          : 'border-border shadow-soft hover:shadow-medium',
      )}
    >
      {/* Soft green glow for the highlighted plan */}
      {highlighted && (
        <div
          className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-[radial-gradient(60%_60%_at_50%_0%,_var(--color-primary)_0%,_transparent_70%)] opacity-20 blur-lg"
          aria-hidden="true"
        />
      )}

      {badge && (
        <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-surface shadow-soft">
          {badge}
        </span>
      )}

      <div className="flex flex-col gap-1">
        <h3 className="font-heading text-lg font-semibold text-text">{name}</h3>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
      </div>

      <div className="mt-6">
        <Price
          billing={billing}
          monthly={monthly}
          yearly={yearly}
          suffix={suffix}
          custom={custom}
        />
        {!custom && billing === 'yearly' && monthly > 0 && (
          <p className="mt-1 text-xs text-secondary">billed annually</p>
        )}
      </div>

      <Link
        to={ROUTES.DASHBOARD}
        className={cn(
          'mt-6 inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-medium shadow-soft transition-all duration-300 hover:shadow-medium',
          highlighted
            ? 'bg-primary text-surface hover:bg-primary/90'
            : 'border border-border bg-surface text-text hover:bg-background',
        )}
      >
        {cta}
      </Link>

      <div className="mt-8 h-px w-full bg-border" />

      <ul className="mt-6 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-text">
            <span
              className={cn(
                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                highlighted ? 'bg-primary/10 text-primary' : 'bg-accent/30 text-primary',
              )}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
