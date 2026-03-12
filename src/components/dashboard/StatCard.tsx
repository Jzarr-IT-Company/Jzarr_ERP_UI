import clsx from 'clsx'
import type { LucideIcon } from 'lucide-react'

export type StatCardTone = 'brand' | 'success' | 'info' | 'warning' | 'danger'

const toneClasses: Record<
  StatCardTone,
  {
    container: string
    orb: string
    note: string
  }
> = {
  brand: {
    container: 'erp-gradient-brand text-white',
    orb: 'bg-white/15 text-white',
    note: 'text-white/80',
  },
  success: {
    container: 'erp-gradient-success text-white',
    orb: 'bg-white/15 text-white',
    note: 'text-white/80',
  },
  info: {
    container: 'erp-gradient-info text-white',
    orb: 'bg-white/15 text-white',
    note: 'text-white/80',
  },
  warning: {
    container: 'erp-gradient-warning text-slate-900',
    orb: 'bg-white/45 text-slate-900',
    note: 'text-slate-700',
  },
  danger: {
    container: 'erp-gradient-danger text-white',
    orb: 'bg-white/15 text-white',
    note: 'text-white/80',
  },
}

type StatCardProps = {
  title: string
  value: string
  note: string
  tone: StatCardTone
  icon: LucideIcon
}

export function StatCard({
  title,
  value,
  note,
  tone,
  icon: Icon,
}: StatCardProps) {
  const styles = toneClasses[tone]

  return (
    <article
      className={clsx(
        'erp-panel relative overflow-hidden border-transparent p-5',
        styles.container,
      )}
    >
      <div className="absolute right-0 top-0 h-24 w-24 -translate-y-6 translate-x-5 rounded-full bg-white/10 blur-2xl" />
      <div className="relative flex items-center gap-4">
        <div
          className={clsx(
            'erp-kpi-orb flex h-16 w-16 shrink-0 items-center justify-center rounded-full',
            styles.orb,
          )}
        >
          <Icon className="h-8 w-8" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{title}</p>
          <p className="mt-2 text-[2rem] font-extrabold leading-none">{value}</p>
          <p className={clsx('mt-3 text-xs font-medium', styles.note)}>{note}</p>
        </div>
      </div>
    </article>
  )
}
