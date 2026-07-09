import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport } from './motion'
import { cn } from '@/utils/cn'

const milestones = [
  {
    year: '2024',
    title: 'Idea was born',
    description:
      'Frustrated by fragmented tools, our founders envisioned a single workspace where AI handles the busywork.',
  },
  {
    year: '2025',
    title: 'First MVP launched',
    description:
      'NovaFlow entered private beta with core project management and AI task prioritization.',
  },
  {
    year: '2026',
    title: 'Reached thousands of active users',
    description:
      'Teams across 40+ countries adopted NovaFlow, automating millions of tasks every month.',
  },
  {
    year: 'Future',
    title: 'Building the next generation of AI productivity',
    description:
      'We are investing in predictive workflows, deeper integrations, and enterprise-scale intelligence.',
    isFuture: true,
  },
]

export default function TimelineSection() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <h2 className="font-heading text-3xl font-semibold text-text sm:text-4xl">
            Our Story
          </h2>
          <p className="mt-4 text-lg text-muted">
            From a simple idea to a platform trusted by teams around the world.
          </p>
        </motion.div>

        <motion.ol
          className="relative mt-14"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {/* Vertical line */}
          <div
            className="absolute bottom-0 left-[1.125rem] top-0 w-px bg-border sm:left-1/2 sm:-translate-x-px"
            aria-hidden="true"
          />

          {milestones.map((item, index) => (
            <motion.li
              key={item.year}
              variants={fadeUp}
              className={cn(
                'relative pb-12 last:pb-0',
                index % 2 === 0
                  ? 'sm:pr-[calc(50%+2rem)] sm:text-right'
                  : 'sm:pl-[calc(50%+2rem)]',
              )}
            >
              {/* Dot */}
              <span
                className={cn(
                  'absolute left-3 top-1.5 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-surface sm:left-1/2',
                  item.isFuture ? 'bg-accent' : 'bg-primary',
                )}
                aria-hidden="true"
              />

              <span
                className={cn(
                  'inline-flex rounded-full px-3 py-1 text-xs font-semibold',
                  item.isFuture
                    ? 'bg-accent/40 text-primary'
                    : 'bg-primary/10 text-primary',
                )}
              >
                {item.year}
              </span>
              <h3 className="mt-3 font-heading text-lg font-semibold text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
