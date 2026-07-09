import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  HiOutlineChartBarSquare,
  HiOutlineCog6Tooth,
  HiOutlineFolderOpen,
  HiOutlineMagnifyingGlass,
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineBell,
} from 'react-icons/hi2'
import { NAV_LINKS, ROUTES } from '@/constants'
import { NovaFlowLogo } from '@/components/brand'
import { useUIStore } from '@/store/useUIStore'
import { cn } from '@/utils/cn'

const iconMap = {
  overview: HiOutlineChartBarSquare,
  projects: HiOutlineFolderOpen,
  settings: HiOutlineCog6Tooth,
}

function SidebarNav({ onNavigate }) {
  return (
    <nav className="flex flex-1 flex-col gap-1 px-3" aria-label="Dashboard">
      {NAV_LINKS.dashboard.map((item) => {
        const Icon = iconMap[item.icon]

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === ROUTES.DASHBOARD}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted hover:bg-background hover:text-text',
              )
            }
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}

function SidebarContent({ onNavigate }) {
  return (
    <>
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
        <Link
          to={ROUTES.HOME}
          onClick={onNavigate}
          className="inline-flex"
        >
          <NovaFlowLogo />
        </Link>
      </div>

      <div className="flex flex-1 flex-col py-5">
        <SidebarNav onNavigate={onNavigate} />
      </div>

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3 rounded-xl bg-background p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/40 text-sm font-semibold text-primary">
            JD
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-text">Jane Doe</p>
            <p className="truncate text-xs text-muted">jane@novaflow.io</p>
          </div>
        </div>
      </div>
    </>
  )
}

function DashboardTopbar() {
  const { toggleSidebar } = useUIStore()
  const location = useLocation()

  const pageTitle = NAV_LINKS.dashboard.find(
    (item) =>
      location.pathname === item.path ||
      (item.path !== ROUTES.DASHBOARD &&
        location.pathname.startsWith(item.path)),
  )?.label ?? 'Overview'

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-surface/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors duration-200 hover:bg-background hover:text-text lg:hidden"
          aria-label="Toggle sidebar"
        >
          <HiOutlineBars3 className="h-5 w-5" />
        </button>
        <h1 className="font-heading text-lg font-semibold text-text">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            placeholder="Search..."
            className="h-9 w-56 rounded-lg border border-border bg-background pl-9 pr-3 text-sm text-text placeholder:text-muted transition-colors duration-200 focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/10 lg:w-64"
            aria-label="Search dashboard"
          />
        </div>
        <button
          type="button"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors duration-200 hover:bg-background hover:text-text"
          aria-label="Notifications"
        >
          <HiOutlineBell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
        </button>
      </div>
    </header>
  )
}

export default function DashboardLayout() {
  const { isSidebarOpen, closeSidebar } = useUIStore()
  const location = useLocation()

  useEffect(() => {
    closeSidebar()
  }, [location.pathname, closeSidebar])

  return (
    <div className="flex min-h-svh bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-surface lg:flex">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-text/20 backdrop-blur-sm lg:hidden"
              onClick={closeSidebar}
              aria-hidden="true"
            />
            <motion.aside
              key="sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-surface shadow-large lg:hidden"
            >
              <button
                type="button"
                onClick={closeSidebar}
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:bg-background hover:text-text"
                aria-label="Close sidebar"
              >
                <HiOutlineXMark className="h-5 w-5" />
              </button>
              <SidebarContent onNavigate={closeSidebar} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
