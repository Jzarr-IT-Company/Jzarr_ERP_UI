import dayjs from 'dayjs'
import { Flag } from 'lucide-react'

import { EmptyState } from '../../../components/shared/EmptyState'
import { StatusBadge } from '../../../components/shared/StatusBadge'
import type { ContractMilestone } from '../types'

type ContractMilestonesListProps = {
  milestones: ContractMilestone[]
}

export function ContractMilestonesList({
  milestones,
}: ContractMilestonesListProps) {
  if (milestones.length === 0) {
    return (
      <EmptyState
        title="No milestones defined yet"
        description="Milestones will appear here once the contract workflow is connected to backend planning data."
      />
    )
  }

  return (
    <div className="space-y-4">
      {milestones.map((milestone) => (
        <article
          key={milestone.id}
          className="erp-soft-panel rounded-[1.2rem] px-4 py-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                <Flag className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900">{milestone.title}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Owner: {milestone.owner}
                </p>
              </div>
            </div>
            <StatusBadge label={milestone.status} />
          </div>
          <p className="mt-4 text-xs font-semibold text-slate-500">
            Due on {dayjs(milestone.dueDate).format('DD MMM YYYY')}
          </p>
        </article>
      ))}
    </div>
  )
}
