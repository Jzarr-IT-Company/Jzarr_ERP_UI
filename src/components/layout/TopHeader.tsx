import dayjs from 'dayjs'
import {
  Bell,
  CalendarDays,
  ChevronDown,
  PanelLeft,
  Search,
} from 'lucide-react'

import { selectAuthSession, useAuthStore } from '../../modules/auth/store/useAuthStore'

type TopHeaderProps = {
  title: string
  description: string
  onToggleSidebar: () => void
}

export function TopHeader({
  title,
  description,
  onToggleSidebar,
}: TopHeaderProps) {
  const session = useAuthStore(selectAuthSession)
  const user = session?.user
  const initials = user?.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <header className="sticky top-0 z-20 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="erp-panel flex items-center gap-4 border-white/80 px-4 py-3 backdrop-blur">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200"
        >
          <PanelLeft className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <p className="truncate text-[11px] font-bold uppercase tracking-[0.26em] text-sky-600">
            Jzarr Relationship Department ERP
          </p>
          <h1 className="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
            {title}
          </h1>
          <p className="hidden truncate text-sm text-slate-500 md:block">
            {description}
          </p>
        </div>

        <div className="ml-auto hidden flex-1 justify-end xl:flex">
          <label className="flex w-full max-w-md items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-inner shadow-white">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search client, contract, invoice or report..."
              className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600">
            {dayjs().format('ddd, DD MMM YYYY')}
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
            <CalendarDays className="h-5 w-5" />
          </div>
          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200"
          >
            <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-[var(--color-danger-500)] ring-2 ring-white" />
            <Bell className="h-5 w-5" />
          </button>
        </div>

        <button
          type="button"
          className="flex items-center gap-3 rounded-full bg-slate-100 px-3 py-2 text-left transition-colors hover:bg-slate-200"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-brand-600)] text-sm font-extrabold text-white">
            {initials || 'J'}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
              Logged In
            </p>
            <p className="text-sm font-extrabold text-slate-800">
              {user?.name || 'Jzarr Manager'}
            </p>
            <p className="text-xs font-semibold text-slate-500">
              {user?.role || 'Super Admin'}
            </p>
          </div>
          <ChevronDown className="hidden h-4 w-4 text-slate-500 sm:block" />
        </button>
      </div>
    </header>
  )
}
