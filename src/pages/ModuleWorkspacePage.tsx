import clsx from 'clsx'
import { ArrowRight, Download, Funnel, Search } from 'lucide-react'

import { SectionCard } from '../components/dashboard/SectionCard'
import type { WorkspacePageConfig, WorkspaceTone } from '../data/workspaces'

const toneStyles: Record<
  WorkspaceTone,
  {
    card: string
    icon: string
    hint: string
  }
> = {
  brand: {
    card: 'from-sky-500/10 to-blue-500/5 border-sky-200',
    icon: 'bg-sky-100 text-sky-700',
    hint: 'text-sky-700',
  },
  success: {
    card: 'from-emerald-500/10 to-teal-500/5 border-emerald-200',
    icon: 'bg-emerald-100 text-emerald-700',
    hint: 'text-emerald-700',
  },
  warning: {
    card: 'from-amber-400/12 to-orange-400/5 border-amber-200',
    icon: 'bg-amber-100 text-amber-700',
    hint: 'text-amber-700',
  },
  danger: {
    card: 'from-rose-500/10 to-red-500/5 border-rose-200',
    icon: 'bg-rose-100 text-rose-700',
    hint: 'text-rose-700',
  },
}

const statusClasses: Record<string, string> = {
  Active: 'erp-badge erp-badge--active',
  Approved: 'erp-badge erp-badge--active',
  Paid: 'erp-badge erp-badge--active',
  Pending: 'erp-badge erp-badge--warning',
  Overdue: 'erp-badge erp-badge--danger',
  Review: 'erp-badge erp-badge--info',
  Draft: 'erp-badge erp-badge--draft',
  Scheduled: 'erp-badge erp-badge--info',
}

type ModuleWorkspacePageProps = {
  config: WorkspacePageConfig
}

function renderCell(value: string, column: string) {
  if (column.toLowerCase().includes('status') && statusClasses[value]) {
    return <span className={statusClasses[value]}>{value}</span>
  }

  return value
}

export default function ModuleWorkspacePage({
  config,
}: ModuleWorkspacePageProps) {
  return (
    <div className="space-y-6">
      <section className="erp-panel overflow-hidden border-white/80 p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-600">
              {config.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              {config.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">{config.description}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              {config.secondaryAction}
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full bg-[var(--color-brand-600)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)] transition-transform hover:-translate-y-0.5"
            >
              <ArrowRight className="h-4 w-4" />
              {config.primaryAction}
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {config.summaryCards.map((card) => {
            const Icon = card.icon
            const styles = toneStyles[card.tone]

            return (
              <article
                key={card.label}
                className={clsx(
                  'rounded-[1.35rem] border bg-gradient-to-br p-5 shadow-[0_12px_24px_rgba(15,23,42,0.05)]',
                  styles.card,
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={clsx(
                      'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl',
                      styles.icon,
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-700">{card.label}</p>
                    <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
                      {card.value}
                    </p>
                    <p className={clsx('mt-3 text-xs font-semibold', styles.hint)}>
                      {card.hint}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <div className="grid gap-6 2xl:grid-cols-[1.7fr_1fr]">
        <SectionCard title={config.tableTitle} tone="brand">
          <div className="space-y-4">
            <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/90 p-4">
              <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
                <label className="flex flex-1 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-inner shadow-slate-100">
                  <Search className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder={`Search inside ${config.title.toLowerCase()}...`}
                    className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                </label>

                <div className="flex flex-wrap gap-2">
                  {config.filters.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition-colors hover:border-sky-200 hover:text-sky-700"
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white"
                >
                  <Funnel className="h-4 w-4" />
                  Advanced Filter
                </button>
              </div>
            </div>

            <div className="erp-scrollbar overflow-x-auto">
              <table className="erp-table">
                <thead>
                  <tr>
                    {config.columns.map((column) => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {config.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${config.columns[index]}`}
                          className={index === 0 ? 'font-bold text-slate-900' : undefined}
                        >
                          {renderCell(cell, config.columns[index])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Execution Notes" tone="neutral">
          <div className="space-y-4">
            {config.highlights.map((highlight) => (
              <div
                key={highlight}
                className="erp-soft-panel rounded-[1.15rem] border border-slate-200 px-4 py-4"
              >
                <p className="text-sm font-semibold leading-7 text-slate-700">
                  {highlight}
                </p>
              </div>
            ))}

            <div className="rounded-[1.2rem] border border-dashed border-sky-200 bg-sky-50/70 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-700">
                Build Intent
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                This page is already styled as the final ERP workspace shell. The next phase is
                replacing preview rows with real forms, detail pages, API integration, and
                role-based actions.
              </p>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
