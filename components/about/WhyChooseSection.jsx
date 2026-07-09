import { motion } from 'framer-motion'
import {
  Check,
  Sparkles,
  ShieldCheck,
  LayoutDashboard,
  Users,
  Cloud,
  BarChart3,
} from 'lucide-react'
import { AreaChart } from '@/components/hero'
import { fadeUp, slideInLeft, stagger, viewport } from './motion'

const reasons = [
  { icon: Sparkles, text: 'AI-powered workflows' },
  { icon: ShieldCheck, text: 'Enterprise security' },
  { icon: LayoutDashboard, text: 'Beautiful dashboards' },
  { icon: Users, text: 'Fast collaboration' },
  { icon: Cloud, text: 'Cloud synchronization' },
  { icon: BarChart3, text: 'Powerful analytics' },
]

function WhyIllustration() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-medium">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-muted">Team Performance</p>
          <p className="mt-1 font-heading text-2xl font-semibold text-text">
            94% velocity
          </p>
        </div>
        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
          +24%
        </span>
      </div>

      <AreaChart
        data={[18, 24, 20, 32, 28, 40, 36, 52, 48, 60]}
        height={120}
        className="mt-4 h-28 w-full"
      />

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { label: 'Projects', value: '12' },
          { label: 'Tasks', value: '148' },
          { label: 'Members', value: '8' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-border bg-background/60 p-3 text-center"
          >
            <p className="font-heading text-lg font-semibold text-text">
              {item.value}
            </p>
            <p className="text-[10px] text-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function WhyChooseSection() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <WhyIllustration />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.h2
            variants={fadeUp}
            className="font-heading text-3xl font-semibold text-text sm:text-4xl"
          >
            Why teams choose NovaFlow
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-muted">
            Everything your team needs to plan, execute, and deliver — in one
            beautifully designed workspace.
          </motion.p>

          <ul className="mt-8 space-y-4">
            {reasons.map((reason) => (
              <motion.li
                key={reason.text}
                variants={fadeUp}
                className="flex items-center gap-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <reason.icon className="h-5 w-5" />
                </span>
                <span className="flex items-center gap-2 text-sm font-medium text-text">
                  <Check className="h-4 w-4 text-primary" strokeWidth={3} />
                  {reason.text}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
