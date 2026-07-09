import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NovaFlowLogo } from '@/components/brand'
import { NAV_LINKS, ROUTES } from '@/constants'
import { cn } from '@/utils/cn'

function Logo({ className }) {
  return (
    <Link to={ROUTES.HOME} className={cn('inline-flex', className)}>
      <NovaFlowLogo />
    </Link>
  )
}

function NavItem({ link, onNavigate, className }) {
  return link.to ? (
    <Link key={link.label} to={link.to} onClick={onNavigate} className={className}>
      {link.label}
    </Link>
  ) : (
    <a key={link.label} href={link.href} onClick={onNavigate} className={className}>
      {link.label}
    </a>
  )
}

function MarketingHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    closeMenu()
  }, [location.pathname, location.hash])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-navbar/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.marketing.map((link) => (
            <NavItem
              key={link.label}
              link={link}
              className="text-sm font-medium text-muted transition-colors duration-200 hover:text-text"
            />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={ROUTES.DASHBOARD}
            className="hidden text-sm font-medium text-muted transition-colors duration-200 hover:text-text sm:inline-flex"
          >
            Log in
          </Link>
          <Link
            to={ROUTES.DASHBOARD}
            className="hidden h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-surface shadow-soft transition-all duration-200 hover:bg-primary/90 hover:shadow-medium sm:inline-flex"
          >
            Get started
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors duration-200 hover:bg-background hover:text-text md:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 top-16 z-40 bg-text/20 backdrop-blur-sm md:hidden"
              onClick={closeMenu}
              aria-hidden="true"
            />
            <motion.nav
              key="menu-panel"
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-16 z-50 border-b border-border bg-surface px-4 pb-6 pt-2 shadow-large sm:px-6 md:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.marketing.map((link) => (
                  <NavItem
                    key={link.label}
                    link={link}
                    onNavigate={closeMenu}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors duration-200 hover:bg-background hover:text-text"
                  />
                ))}
              </div>

              <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                <Link
                  to={ROUTES.DASHBOARD}
                  onClick={closeMenu}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-surface px-4 text-sm font-medium text-text shadow-soft transition-all duration-200 hover:bg-background"
                >
                  Log in
                </Link>
                <Link
                  to={ROUTES.DASHBOARD}
                  onClick={closeMenu}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-surface shadow-soft transition-all duration-200 hover:bg-primary/90 hover:shadow-medium"
                >
                  Get started
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}

function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Logo />
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} NovaFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function MarketingLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <MarketingHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <MarketingFooter />
    </div>
  )
}
