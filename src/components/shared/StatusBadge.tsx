import clsx from 'clsx'

const variantMap: Record<string, string> = {
  active: 'erp-badge erp-badge--active',
  approved: 'erp-badge erp-badge--active',
  paid: 'erp-badge erp-badge--active',
  verified: 'erp-badge erp-badge--active',
  complete: 'erp-badge erp-badge--active',
  pending: 'erp-badge erp-badge--warning',
  partial: 'erp-badge erp-badge--warning',
  'at risk': 'erp-badge erp-badge--warning',
  overdue: 'erp-badge erp-badge--danger',
  unpaid: 'erp-badge erp-badge--danger',
  review: 'erp-badge erp-badge--info',
  scheduled: 'erp-badge erp-badge--info',
  draft: 'erp-badge erp-badge--draft',
  closed: 'erp-badge erp-badge--draft',
}

type StatusBadgeProps = {
  label: string
  className?: string
}

export function StatusBadge({
  label,
  className,
}: StatusBadgeProps) {
  const key = label.toLowerCase()

  return (
    <span className={clsx(variantMap[key] ?? 'erp-badge erp-badge--draft', className)}>
      {label}
    </span>
  )
}
