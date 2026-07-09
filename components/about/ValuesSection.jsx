import { motion } from 'framer-motion'
import { Lightbulb, Users, Eye, ShieldCheck } from 'lucide-react'
import { fadeUp, stagger, viewport } from './motion'
import { cn } from '@/utils/cn'

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We push boundaries with AI and design to create tools that feel ahead of their time.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description:
      'Great products are built together. We design every feature around how real teams communicate.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description:
      'Clear pricing, honest communication, and open roadmaps. No hidden agendas, ever.',
  },
  {
    icon: ShieldCheck,
    title: 'Security',
    description:
      'Enterprise-grade protection is built in from day one — encryption, compliance, and trust.',
  },
]

export default function ValuesSection() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <h2 className="font-heading text-3xl font-semibold text-text sm:text-4xl">
            Our Values
          </h2>
          <p className="mt-4 text-lg text-muted">
            The principles that guide every decision we make at NovaFlow.
          </p>
        </motion.div>

        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {values.map((value) => (
            <motion.article
              key={value.title}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className={cn(
                'group rounded-3xl border border-border bg-background p-6 shadow-soft',
                'transition-shadow duration-300 hover:shadow-medium',
              )}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                <value.icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-text">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {value.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
