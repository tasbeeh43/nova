import { motion } from 'framer-motion'

const stats = [
  { label: 'Active projects', value: '12', change: '+2 this week' },
  { label: 'Tasks completed', value: '148', change: '+18% vs last month' },
  { label: 'Team velocity', value: '94%', change: 'On track' },
  { label: 'AI suggestions', value: '23', change: 'Pending review' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-muted">Welcome back, Jane</p>
        <h2 className="mt-1 font-heading text-2xl font-semibold text-text">
          Here&apos;s what&apos;s happening today
        </h2>
      </div>

      <motion.div
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {stats.map((stat) => (
          <motion.article
            key={stat.label}
            variants={item}
            className="rounded-2xl border border-border bg-surface p-6 shadow-soft"
          >
            <p className="text-sm font-medium text-muted">{stat.label}</p>
            <p className="mt-3 font-heading text-3xl font-semibold text-text">
              {stat.value}
            </p>
            <p className="mt-2 text-xs text-secondary">{stat.change}</p>
          </motion.article>
        ))}
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8"
      >
        <h3 className="font-heading text-lg font-semibold text-text">
          Recent activity
        </h3>
        <p className="mt-2 text-sm text-muted">
          Activity feed and charts will be added in the next step.
        </p>
        <div className="mt-6 space-y-4">
          {['Design system review completed', 'Sprint 14 planning started', 'AI prioritized 6 backlog items'].map(
            (activity) => (
              <div
                key={activity}
                className="flex items-center gap-3 rounded-xl bg-background px-4 py-3"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                <p className="text-sm text-text">{activity}</p>
              </div>
            ),
          )}
        </div>
      </motion.section>
    </div>
  )
}
