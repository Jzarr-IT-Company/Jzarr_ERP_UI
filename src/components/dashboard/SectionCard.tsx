import type { ReactNode } from 'react'

import clsx from 'clsx'
import type { LucideIcon } from 'lucide-react'

type SectionTone = 'brand' | 'success' | 'warning' | 'danger' | 'neutral'

const toneClasses: Record<SectionTone, string> = {
  brand: 'bg-[var(--color-brand-600)] text-white',
  success: 'bg-[var(--color-success-500)] text-white',
  warning: 'bg-[var(--color-warning-500)] text-slate-900',
  danger: 'bg-[var(--color-danger-500)] text-white',
  neutral: 'erp-gradient-table text-white',
}

type SectionCardProps = {
  title: string
  tone?: SectionTone
  icon?: LucideIcon
  action?: ReactNode
  children: ReactNode
}

export function SectionCard({
  title,
  tone = 'brand',
  icon: Icon,
  action,
  children,
}: SectionCardProps) {
  return (
    <section className="erp-panel overflow-hidden">
      <div
        className={clsx(
          'flex items-center justify-between gap-4 px-5 py-4',
          toneClasses[tone],
        )}
      >
        <div className="erp-section-title">
          {Icon ? <Icon className="h-4 w-4" /> : null}
          <h2 className="text-sm font-extrabold tracking-wide">{title}</h2>
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  )
}
