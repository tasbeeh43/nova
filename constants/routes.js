export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  DASHBOARD: '/dashboard',
  PROJECTS: '/dashboard/projects',
  SETTINGS: '/dashboard/settings',
  NOT_FOUND: '/404',
}

export const NAV_LINKS = {
  marketing: [
    { label: 'Features', href: '/#features' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'About', to: '/about' },
  ],
  dashboard: [
    { label: 'Overview', path: ROUTES.DASHBOARD, icon: 'overview' },
    { label: 'Projects', path: ROUTES.PROJECTS, icon: 'projects' },
    { label: 'Settings', path: ROUTES.SETTINGS, icon: 'settings' },
  ],
}
