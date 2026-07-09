import {
  HiOutlineChartBarSquare,
  HiOutlineFolderOpen,
  HiOutlineCog6Tooth,
  HiOutlineCheckCircle,
  HiOutlineClock,
} from 'react-icons/hi2'
import AreaChart from './AreaChart'
import { LogoMark } from '@/components/brand'

const stats = [
  { label: 'Velocity', value: '94%', trend: '+12%' },
  { label: 'Completed', value: '148', trend: '+18%' },
  { label: 'Active', value: '12', trend: '+2' },
]

const chartSeries = [22, 30, 26, 38, 34, 48, 44, 60, 55, 72, 68, 84]

const team = [
  { initials: 'JD', tone: 'bg-primary/15 text-primary' },
  { initials: 'AK', tone: 'bg-secondary/20 text-secondary' },
  { initials: 'ML', tone: 'bg-accent/40 text-primary' },
  { initials: 'RS', tone: 'bg-primary/10 text-primary' },
]

const tasks = [
  { label: 'Design system audit', progress: 92, tone: 'bg-primary' },
  { label: 'Sprint 14 planning', progress: 64, tone: 'bg-secondary' },
  { label: 'API integration', progress: 38, tone: 'bg-accent' },
]

const activity = [
  { icon: HiOutlineCheckCircle, text: 'Jane completed onboarding flow', time: '2m' },
  { icon: HiOutlineClock, text: 'AI prioritized 6 backlog items', time: '18m' },
]

function WindowChrome() {
  return (
    <div className="flex items-center gap-2 border-b border-border px-4 py-3">
      <div className="flex items-center gap-1.5">
        <span className="h-3 w-3 rounded-full bg-[#f87171]/70" />
        <span className="h-3 w-3 rounded-full bg-[#fbbf24]/70" />
        <span className="h-3 w-3 rounded-full bg-[#34d399]/70" />
      </div>
      <div className="mx-auto flex h-6 w-1/2 items-center justify-center rounded-md border border-border bg-background text-[10px] font-medium text-muted">
        app.novaflow.io
      </div>
    </div>
  )
}

function MiniSidebar() {
  const items = [
    { icon: HiOutlineChartBarSquare, active: true },
    { icon: HiOutlineFolderOpen, active: false },
    { icon: HiOutlineCog6Tooth, active: false },
  ]

  return (
    <aside className="hidden w-14 shrink-0 flex-col items-center gap-4 border-r border-border py-5 sm:flex">
      <LogoMark className="h-7 w-auto" title="NovaFlow" />
      <nav className="flex flex-col items-center gap-2">
        {items.map(({ icon: Icon, active }, index) => (
          <span
            key={index}
            className={
              'flex h-9 w-9 items-center justify-center rounded-lg ' +
              (active ? 'bg-primary/10 text-primary' : 'text-muted')
            }
          >
            <Icon className="h-5 w-5" />
          </span>
        ))}
      </nav>
    </aside>
  )
}

function StatCard({ label, value, trend }) {
  return (
    <div className="rounded-xl border border-border bg-background/60 p-3">
      <p className="text-[10px] font-medium uppercase tracking-wide text-muted">
        {label}
      </p>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="font-heading text-lg font-semibold text-text">
          {value}
        </span>
        <span className="text-[10px] font-medium text-primary">{trend}</span>
      </div>
    </div>
  )
}

function TaskRow({ label, progress, tone }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11px] font-medium text-text">{label}</span>
        <span className="text-[10px] text-muted">{progress}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-background">
        <div
          className={'h-full rounded-full ' + tone}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

/**
 * A realistic, self-contained product screenshot rendered entirely in the DOM.
 * Composed of small presentational blocks so it stays readable and reusable.
 */
export default function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-large">
      <WindowChrome />

      <div className="flex">
        <MiniSidebar />

        <div className="min-w-0 flex-1 p-4 sm:p-5">
          {/* Header row */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-muted">Welcome back, Jane</p>
              <h3 className="font-heading text-sm font-semibold text-text">
                Product overview
              </h3>
            </div>
            <div className="flex -space-x-2">
              {team.map((member) => (
                <span
                  key={member.initials}
                  className={
                    'flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface text-[10px] font-semibold ' +
                    member.tone
                  }
                >
                  {member.initials}
                </span>
              ))}
            </div>
          </div>

          {/* Stat cards */}
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          {/* Chart + side column */}
          <div className="mt-3 grid gap-3 lg:grid-cols-5">
            <div className="rounded-xl border border-border bg-background/40 p-3 lg:col-span-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-medium text-text">
                  Weekly velocity
                </span>
                <span className="text-[10px] font-medium text-primary">
                  +24% this week
                </span>
              </div>
              <AreaChart data={chartSeries} height={96} className="h-24 w-full" />
            </div>

            <div className="space-y-2.5 lg:col-span-2">
              {tasks.map((task) => (
                <TaskRow key={task.label} {...task} />
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="mt-3 space-y-2 rounded-xl border border-border bg-background/40 p-3">
            {activity.map(({ icon: Icon, text, time }) => (
              <div key={text} className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0 text-secondary" />
                <p className="min-w-0 flex-1 truncate text-[11px] text-text">
                  {text}
                </p>
                <span className="text-[10px] text-muted">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
