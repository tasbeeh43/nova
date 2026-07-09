import { motion } from 'framer-motion'
import { Sparkles, Target, Users, Zap } from 'lucide-react'
import { fadeUp, slideInLeft, slideInRight, viewport } from './motion'

function MissionIllustration() {
  const nodes = [
    { icon: Target, label: 'Focus', x: '10%', y: '20%' },
    { icon: Zap, label: 'Automate', x: '70%', y: '15%' },
    { icon: Users, label: 'Collaborate', x: '55%', y: '65%' },
    { icon: Sparkles, label: 'AI Assist', x: '15%', y: '70%' },
  ]

  return (
    <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface shadow-medium">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-accent)_0%,_transparent_65%)] opacity-40"
        aria-hidden="true"
      />

      {/* Connection lines */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <line x1="20%" y1="30%" x2="75%" y2="25%" stroke="var(--color-border)" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="75%" y1="25%" x2="60%" y2="70%" stroke="var(--color-border)" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="20%" y1="30%" x2="22%" y2="75%" stroke="var(--color-border)" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="22%" y1="75%" x2="60%" y2="70%" stroke="var(--color-border)" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>

      {/* Center hub */}
      <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 shadow-soft">
        <span className="font-heading text-sm font-semibold text-primary">NovaFlow</span>
      </div>

      {nodes.map(({ icon: Icon, label, x, y }, index) => (
        <motion.div
          key={label}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4 + index, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute flex flex-col items-center gap-1.5"
          style={{ left: x, top: y }}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-primary shadow-soft">
            <Icon className="h-5 w-5" />
          </span>
          <span className="text-[10px] font-medium text-muted">{label}</span>
        </motion.div>
      ))}
    </div>
  )
}

export default function MissionSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <MissionIllustration />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <h2 className="font-heading text-3xl font-semibold text-text sm:text-4xl">
            Our Mission
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            We believe teams deserve tools that amplify their creativity, not
            bury it under busywork. NovaFlow was built to eliminate the friction
            between planning and execution — so every team can move with
            clarity and confidence.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Our mission is to empower teams to work smarter, move faster, and
            focus on meaningful work instead of repetitive tasks. By combining
            thoughtful design with intelligent automation, we help organizations
            of every size unlock their full potential.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
