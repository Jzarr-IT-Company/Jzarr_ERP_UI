import dayjs from 'dayjs'

import { EmptyState } from '../../../components/shared/EmptyState'
import type { ClientTimelineEvent } from '../types'

type ClientTimelineListProps = {
  items: ClientTimelineEvent[]
}

export function ClientTimelineList({
  items,
}: ClientTimelineListProps) {
  if (items.length === 0) {
    return (
      <EmptyState
        title="No relationship activity yet"
        description="Notes, contract updates, reminders, and collection activity will appear here."
      />
    )
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article
          key={item.id}
          className="relative rounded-[1.2rem] border border-slate-200 bg-white px-4 py-4 shadow-[0_10px_22px_rgba(15,23,42,0.05)]"
        >
          <div className="absolute left-0 top-5 h-10 w-1 rounded-r-full bg-[var(--color-brand-600)]" />
          <div className="pl-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-slate-900">{item.title}</p>
              <p className="text-xs font-semibold text-slate-500">
                {dayjs(item.happenedAt).format('DD MMM YYYY hh:mm A')}
              </p>
            </div>
            <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
              {item.by}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
