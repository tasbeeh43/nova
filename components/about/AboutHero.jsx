import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { DashboardMockup } from '@/components/hero'
import { ROUTES } from '@/constants'
import { fadeUp, slideInRight } from './motion'

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-28 lg:pt-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-20 top-32 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-secondary shadow-soft backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            About NovaFlow
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] text-text sm:text-5xl lg:text-[3.25rem]">
            Building the future of intelligent teamwork.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            NovaFlow helps modern teams simplify project management, automate
            repetitive work, and collaborate effortlessly through AI-powered
            workflows.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              to={`${ROUTES.HOME}#features`}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-surface shadow-soft transition-all duration-300 hover:bg-primary/90 hover:shadow-medium"
            >
              Explore Features
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="mailto:hello@novaflow.io"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 text-sm font-medium text-text shadow-soft transition-all duration-300 hover:bg-background hover:shadow-medium"
            >
              <Mail className="h-4 w-4" />
              Contact Us
            </a>
          </div>
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.15 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <div
              className="pointer-events-none absolute inset-x-8 -bottom-4 h-20 rounded-full bg-primary/15 blur-3xl"
              aria-hidden="true"
            />
            <DashboardMockup />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
