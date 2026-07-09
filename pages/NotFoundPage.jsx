import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-background p-6">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-10 text-center shadow-medium">
        <p className="font-heading text-6xl font-semibold text-primary">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-text">
          Page not found
        </h1>
        <p className="mt-3 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          to={ROUTES.HOME}
          className="mt-8 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-surface shadow-soft transition-all duration-200 hover:bg-primary/90 hover:shadow-medium"
        >
          Back to home
        </Link>
      </div>
    </div>
  )
}
