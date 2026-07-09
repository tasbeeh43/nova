import {
  Sparkles,
  Lock,
  MessageSquare,
  ShieldCheck,
  Bell,
  FileText,
} from 'lucide-react'
import { AreaChart } from '@/components/hero'

/**
 * Realistic mini UI previews shown inside each feature card.
 * Each is a small, self-contained presentational block using only the
 * NovaFlow palette and Lucide icons — no placeholder boxes.
 */

export function TaskAutomationPreview() {
  const tasks = [
    { label: 'Design system audit', tag: 'High', tone: 'bg-primary/10 text-primary' },
    { label: 'Fix onboarding bug', tag: 'Med', tone: 'bg-secondary/15 text-secondary' },
    { label: 'Update API docs', tag: 'Low', tone: 'bg-accent/40 text-primary' },
  ]

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-[10px] font-medium text-primary">
        <Sparkles className="h-3.5 w-3.5" />
        AI reprioritized 3 tasks
      </div>
      {tasks.map((task) => (
        <div
          key={task.label}
          className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2"
        >
          <span className="flex items-center gap-2 text-[11px] font-medium text-text">
            <span className="h-3.5 w-3.5 rounded-[4px] border-2 border-accent" />
            {task.label}
          </span>
          <span
            className={'rounded-full px-2 py-0.5 text-[9px] font-semibold ' + task.tone}
          >
            {task.tag}
          </span>
        </div>
      ))}
    </div>
  )
}

export function CollaborationPreview() {
  const comments = [
    { initials: 'AK', tone: 'bg-secondary/20 text-secondary', text: 'Shipping the new flow!' },
    { initials: 'ML', tone: 'bg-accent/40 text-primary', text: '@jane can you review?' },
  ]

  return (
    <div className="space-y-2">
      {comments.map((comment) => (
        <div key={comment.initials} className="flex items-start gap-2">
          <span
            className={
              'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ' +
              comment.tone
            }
          >
            {comment.initials}
          </span>
          <div className="flex items-center gap-1.5 rounded-lg rounded-tl-none border border-border bg-surface px-2.5 py-1.5 text-[11px] text-text">
            <MessageSquare className="h-3 w-3 text-muted" />
            {comment.text}
          </div>
        </div>
      ))}
      <div className="flex items-center -space-x-1.5 pl-8 pt-0.5">
        {['bg-primary/15', 'bg-secondary/20', 'bg-accent/40'].map((tone, i) => (
          <span
            key={i}
            className={'h-5 w-5 rounded-full border-2 border-surface ' + tone}
          />
        ))}
        <span className="pl-3 text-[10px] text-muted">3 online</span>
      </div>
    </div>
  )
}

export function AnalyticsPreview() {
  return (
    <div className="rounded-lg border border-border bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-medium text-muted">Revenue</span>
        <span className="text-[10px] font-semibold text-primary">+32%</span>
      </div>
      <p className="mt-0.5 font-heading text-lg font-semibold text-text">$48.2k</p>
      <AreaChart
        data={[12, 18, 15, 26, 22, 34, 30, 42]}
        height={44}
        className="mt-1 h-11 w-full"
      />
    </div>
  )
}

export function WorkflowPreview() {
  const nodes = [
    { label: 'Trigger', tone: 'bg-primary/10 text-primary border-primary/20' },
    { label: 'AI Sort', tone: 'bg-secondary/15 text-secondary border-secondary/20' },
    { label: 'Notify', tone: 'bg-accent/40 text-primary border-accent' },
  ]

  return (
    <div className="flex items-center gap-1.5">
      {nodes.map((node, index) => (
        <div key={node.label} className="flex items-center gap-1.5">
          <span
            className={
              'rounded-lg border px-2.5 py-1.5 text-[10px] font-semibold ' + node.tone
            }
          >
            {node.label}
          </span>
          {index < nodes.length - 1 && (
            <span className="h-px w-4 bg-border" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  )
}

export function StoragePreview() {
  const files = [
    { name: 'brand-assets.zip', size: '24 MB' },
    { name: 'roadmap-2026.pdf', size: '1.2 MB' },
  ]

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-[10px] font-medium text-secondary">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" />
        Encrypted &middot; Synced
      </div>
      {files.map((file) => (
        <div
          key={file.name}
          className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2"
        >
          <span className="flex items-center gap-2 text-[11px] font-medium text-text">
            <span className="flex h-5 w-5 items-center justify-center rounded-[5px] bg-primary/10 text-primary">
              <Lock className="h-3 w-3" />
            </span>
            {file.name}
          </span>
          <span className="text-[10px] text-muted">{file.size}</span>
        </div>
      ))}
    </div>
  )
}

export function NotificationsPreview() {
  const toasts = [
    { title: 'New comment', body: 'Alex mentioned you', tone: 'bg-primary/10 text-primary' },
    { title: 'Deploy passed', body: 'Sprint 14 · 2m ago', tone: 'bg-secondary/15 text-secondary' },
  ]

  return (
    <div className="space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.title}
          className="flex items-center gap-2.5 rounded-lg border border-border bg-surface px-3 py-2 shadow-soft"
        >
          <span
            className={'flex h-6 w-6 items-center justify-center rounded-full ' + toast.tone}
          >
            <Bell className="h-3 w-3" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-text">{toast.title}</p>
            <p className="truncate text-[10px] text-muted">{toast.body}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
