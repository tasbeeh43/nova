import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlineCheckCircle,
  HiOutlineArrowTrendingUp,
  HiOutlineUsers,
  HiOutlineArrowRight,
} from 'react-icons/hi2'
import { ROUTES } from '@/constants'
import {
  HeroBackground,
  DashboardMockup,
  FloatingCard,
  AreaChart,
} from '@/components/hero'
import { FeaturesSection } from '@/components/features'
import { PricingSection } from '@/components/pricing'

const EASE = [0.22, 1, 0.36, 1]

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
      <HeroBackground />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
        {/* Headline block */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeUp} className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-medium text-secondary shadow-soft backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              AI Project Management
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl font-semibold leading-[1.1] text-text sm:text-5xl lg:text-6xl"
          >
            Ship projects faster with
            <span className="text-primary"> intelligent</span> workflow
            automation
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted"
          >
            NovaFlow helps teams plan, prioritize, and deliver with clarity.
            A premium project management experience built for modern product
            teams.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              to={ROUTES.DASHBOARD}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-surface shadow-soft transition-all duration-200 hover:bg-primary/90 hover:shadow-medium"
            >
              Open dashboard
              <HiOutlineArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#features"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-surface px-6 text-sm font-medium text-text shadow-soft transition-all duration-200 hover:bg-background hover:shadow-medium"
            >
              View features
            </a>
          </motion.div>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          className="relative mx-auto mt-12 max-w-4xl sm:mt-16 lg:mt-[72px]"
          style={{ perspective: 1200 }}
          initial={{ opacity: 0, y: 48, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          {/* Glow beneath the window */}
          <div
            className="pointer-events-none absolute inset-x-8 -bottom-6 h-24 rounded-full bg-primary/20 blur-3xl"
            aria-hidden="true"
          />

          <DashboardMockup />

          {/* Floating accent cards */}
          <FloatingCard
            className="-left-4 top-16 sm:-left-10 lg:-left-16"
            delay={0.9}
            float={12}
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <HiOutlineCheckCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-text">Task completed</p>
                <p className="text-[10px] text-muted">Design review · just now</p>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard
            className="-right-4 top-32 sm:-right-8 lg:-right-14"
            delay={1.1}
            float={9}
          >
            <div className="w-36">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-[10px] font-medium text-secondary">
                  <HiOutlineArrowTrendingUp className="h-3.5 w-3.5" />
                  Growth
                </span>
                <span className="text-[10px] font-semibold text-primary">
                  +24%
                </span>
              </div>
              <AreaChart
                data={[10, 16, 12, 22, 20, 30, 28]}
                height={40}
                className="mt-2 h-10 w-full"
              />
            </div>
          </FloatingCard>

          <FloatingCard
            className="-bottom-8 left-8 sm:left-16 lg:left-24"
            delay={1.3}
            float={11}
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/40 text-primary">
                <HiOutlineUsers className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-text">4 teammates</p>
                <p className="text-[10px] text-muted">active on Sprint 14</p>
              </div>
            </div>
          </FloatingCard>
        </motion.div>
      </div>
      </section>

      <FeaturesSection />

      <PricingSection />
    </>
  )
}
