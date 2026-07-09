import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ROUTES } from '@/constants'
import { fadeUp, viewport } from './motion'

export default function AboutCTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-border px-8 py-16 text-center shadow-medium sm:px-16 sm:py-20"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {/* Soft gradient background */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-accent)_0%,_var(--color-surface)_50%,_var(--color-background)_100%)] opacity-60"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-20 top-0 h-60 w-60 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-accent/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-heading text-3xl font-semibold text-text sm:text-4xl">
              Ready to transform the way your team works?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-muted">
              Join thousands of teams already using NovaFlow to ship faster and
              work smarter.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to={ROUTES.DASHBOARD}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-surface shadow-soft transition-all duration-300 hover:bg-primary/90 hover:shadow-medium"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="mailto:sales@novaflow.io"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-surface px-6 text-sm font-medium text-text shadow-soft transition-all duration-300 hover:bg-background hover:shadow-medium"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
