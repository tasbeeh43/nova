import { motion } from 'framer-motion'
import { Sparkles, Users, LineChart, Workflow, ShieldCheck, Bell } from 'lucide-react'
import FeatureCard from './FeatureCard'
import {
  TaskAutomationPreview,
  CollaborationPreview,
  AnalyticsPreview,
  WorkflowPreview,
  StoragePreview,
  NotificationsPreview,
} from './previews'

const EASE = [0.22, 1, 0.36, 1]

const headerVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

/**
 * Asymmetric bento layout: two large cards paired with a smaller card per row.
 * Spans collapse to a single column on mobile.
 */
const features = [
  {
    icon: Sparkles,
    title: 'AI Task Automation',
    description: 'Automatically prioritize and organize tasks using AI.',
    preview: <TaskAutomationPreview />,
    className: 'lg:col-span-2',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description:
      'Work together in real time with comments, mentions, and shared workspaces.',
    preview: <CollaborationPreview />,
    className: 'lg:col-span-1',
  },
  {
    icon: LineChart,
    title: 'Smart Analytics',
    description: 'Visual dashboards with project insights and performance metrics.',
    preview: <AnalyticsPreview />,
    className: 'lg:col-span-1',
  },
  {
    icon: Workflow,
    title: 'Workflow Builder',
    description: 'Create custom workflows using a simple drag-and-drop experience.',
    preview: <WorkflowPreview />,
    className: 'lg:col-span-2',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Cloud Storage',
    description: 'Enterprise-grade security with encrypted cloud synchronization.',
    preview: <StoragePreview />,
    className: 'lg:col-span-2',
  },
  {
    icon: Bell,
    title: 'Instant Notifications',
    description: 'Receive real-time updates across desktop and mobile devices.',
    preview: <NotificationsPreview />,
    className: 'lg:col-span-1',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="relative overflow-hidden py-24 sm:py-32">
      {/* Floating background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, -24, 0], opacity: [0.5, 0.75, 0.5] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/4 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], opacity: [0.4, 0.65, 0.4] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-1/4 bottom-0 h-80 w-80 translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={headerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-secondary shadow-soft backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Powerful Features
          </span>
          <h2 className="mt-6 text-3xl font-semibold leading-tight text-text sm:text-4xl lg:text-5xl">
            Everything your team needs to build faster.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            NovaFlow combines AI automation, collaboration, analytics, and
            project management into one beautiful workspace.
          </p>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          className="mt-16 grid grid-cols-1 gap-5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
