import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

const EASE = [0.22, 1, 0.36, 1]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

/**
 * Premium bento feature card.
 * - Scroll reveal via parent `whileInView` stagger.
 * - Scale on hover, icon rotates, glass surface, 24px radius.
 *
 * @param {React.ComponentType} icon      Lucide icon component.
 * @param {string}              title
 * @param {string}              description
 * @param {React.ReactNode}     preview    Realistic mini UI illustration.
 * @param {string}              className  Grid span overrides.
 */
export default function FeatureCard({
  icon: Icon,
  title,
  description,
  preview,
  className,
}) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: EASE }}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface/70 p-6 shadow-soft backdrop-blur-sm transition-shadow duration-300 hover:shadow-large sm:p-8',
        className,
      )}
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/25 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="relative flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
          <Icon className="h-5 w-5" strokeWidth={2} />
        </span>
        <h3 className="font-heading text-lg font-semibold text-text">{title}</h3>
      </div>

      <p className="relative mt-3 max-w-md text-sm leading-relaxed text-muted">
        {description}
      </p>

      {/* Realistic UI preview */}
      <div className="relative mt-6 flex-1 rounded-2xl border border-border bg-background/60 p-3 sm:p-4">
        {preview}
      </div>
    </motion.article>
  )
}
