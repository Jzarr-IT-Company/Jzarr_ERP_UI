import dayjs from 'dayjs'

import { EmptyState } from '../../../components/shared/EmptyState'
import type { ContractActivity } from '../types'

type ContractActivityListProps = {
  activities: ContractActivity[]
}

export function ContractActivityList({
  activities,
}: ContractActivityListProps) {
  if (activities.length === 0) {
    return (
      <EmptyState
        title="No contract activity yet"
        description="Approval updates, milestone changes, and billing actions will appear here."
      />
    )
  }

  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <article
          key={activity.id}
          className="relative rounded-[1.2rem] border border-slate-200 bg-white px-4 py-4 shadow-[0_10px_22px_rgba(15,23,42,0.05)]"
        >
          <div className="absolute left-0 top-5 h-10 w-1 rounded-r-full bg-[var(--color-success-500)]" />
          <div className="pl-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-slate-900">{activity.title}</p>
              <p className="text-xs font-semibold text-slate-500">
                {dayjs(activity.happenedAt).format('DD MMM YYYY hh:mm A')}
              </p>
            </div>
            <p className="mt-2 text-sm leading-7 text-slate-600">{activity.description}</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              {activity.by}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
