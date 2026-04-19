import { SpinnerGap } from '@phosphor-icons/react'

export function Spinner({ size = 32, className = '' }) {
  return (
    <SpinnerGap
      size={size}
      className={`animate-spin text-[var(--color-primary)] ${className}`}
    />
  )
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <Spinner size={40} />
    </div>
  )
}

export function SkeletonCard() {
  return (
    <div className="glass-card p-6 hover:transform-none hover:shadow-[var(--shadow-md)] hover:border-[var(--glass-border)]">
      <div className="skeleton h-5 w-3/4 mb-3" />
      <div className="skeleton h-4 w-1/3 mb-4" />
      <div className="skeleton h-4 w-1/2 mb-6" />
      <div className="skeleton h-9 w-full rounded-[var(--radius-sm)]" />
    </div>
  )
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-4 rounded-[var(--radius-md)] bg-[var(--color-surface)]"
        >
          <div className="skeleton h-4 flex-1" />
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-4 w-20" />
          <div className="skeleton h-8 w-16 rounded-[var(--radius-sm)]" />
        </div>
      ))}
    </div>
  )
}
