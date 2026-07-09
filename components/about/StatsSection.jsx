import { motion } from 'framer-motion'
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter'
import { fadeUp, stagger, viewport } from './motion'

function StatItem({ value, suffix, label, decimals = 0 }) {
  const { ref, value: count } = useAnimatedCounter(value, { decimals })

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="text-center"
    >
      <p className="font-heading text-4xl font-semibold text-text sm:text-5xl">
        {decimals > 0 ? count.toFixed(decimals) : count}
        {suffix}
      </p>
      <p className="mt-2 text-sm font-medium text-muted">{label}</p>
    </motion.div>
  )
}

const stats = [
  { value: 120, suffix: 'K+', label: 'Active Users' },
  { value: 8, suffix: 'M+', label: 'Tasks Automated' },
  { value: 99.9, suffix: '%', label: 'Platform Uptime', decimals: 1 },
  { value: 40, suffix: '+', label: 'Countries' },
]

export default function StatsSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="rounded-3xl border border-border bg-surface p-10 shadow-soft sm:p-14"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div
            variants={fadeUp}
            className="mx-auto max-w-xl text-center"
          >
            <h2 className="font-heading text-3xl font-semibold text-text sm:text-4xl">
              Trusted by teams worldwide
            </h2>
            <p className="mt-4 text-muted">
              Numbers that reflect our commitment to reliability and growth.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 gap-10 lg:grid-cols-4">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
