export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-semibold text-text">
          Settings
        </h2>
        <p className="mt-2 text-sm text-muted">
          Configure your workspace, notifications, and team preferences.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8">
        <h3 className="font-heading text-lg font-semibold text-text">
          Workspace
        </h3>
        <p className="mt-2 text-sm text-muted">
          Settings forms will be built with React Hook Form in a future step.
        </p>
      </div>
    </div>
  )
}
