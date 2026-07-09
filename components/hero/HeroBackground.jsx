import { cn } from '@/utils/cn'

/**
 * Ambient background layer for the hero: soft radial gradient wash plus
 * blurred color blobs. Purely decorative and non-interactive.
 */
export default function HeroBackground({ className }) {
  return (
    <div
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden="true"
    >
      {/* Top radial wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,_var(--color-accent)_0%,_transparent_60%)] opacity-40" />

      {/* Blurred shapes */}
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute -right-20 top-40 h-80 w-80 rounded-full bg-secondary/15 blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-accent/25 blur-3xl" />

      {/* Subtle grid fade */}
      <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(to_bottom,transparent,var(--color-background))]" />
    </div>
  )
}
