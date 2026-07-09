import { useState } from 'react'
import { motion } from 'framer-motion'
import BillingToggle from './BillingToggle'
import PricingCard from './PricingCard'

const EASE = [0.22, 1, 0.36, 1]

const headerVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const plans = [
  {
    name: 'Starter',
    description: 'For individuals getting started.',
    monthly: 0,
    yearly: 0,
    suffix: '/month',
    cta: 'Get Started',
    features: [
      'Up to 3 projects',
      'AI task suggestions',
      'Basic analytics',
      'Team collaboration',
      'Email support',
    ],
  },
  {
    name: 'Pro',
    description: 'For startups and growing teams.',
    monthly: 24,
    yearly: 19,
    suffix: '/month',
    cta: 'Start Free Trial',
    badge: 'Most Popular',
    highlighted: true,
    features: [
      'Unlimited projects',
      'Advanced AI automation',
      'Workflow builder',
      'Team workspaces',
      'Advanced analytics',
      'Priority support',
      'API access',
    ],
  },
  {
    name: 'Enterprise',
    description: 'For large organizations.',
    custom: true,
    cta: 'Contact Sales',
    features: [
      'Unlimited everything',
      'Dedicated account manager',
      'Enterprise security',
      'SSO',
      'Custom integrations',
      'SLA support',
      'Advanced permissions',
    ],
  },
]

export default function PricingSection() {
  const [billing, setBilling] = useState('monthly')

  return (
    <section id="pricing" className="relative overflow-hidden py-24 sm:py-32">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-24 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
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
            Pricing
          </span>
          <h2 className="mt-6 text-3xl font-semibold leading-tight text-text sm:text-4xl lg:text-5xl">
            Simple pricing for every growing team.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Choose the perfect plan for your team. Upgrade anytime as your
            business grows.
          </p>

          <div className="mt-8 flex justify-center">
            <BillingToggle value={billing} onChange={setBilling} />
          </div>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="mx-auto mt-16 grid max-w-5xl grid-cols-1 items-start gap-6 sm:mt-20 lg:grid-cols-3"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} billing={billing} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
