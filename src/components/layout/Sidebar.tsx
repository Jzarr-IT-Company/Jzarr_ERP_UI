import clsx from 'clsx'
import { ChevronRight, LogOut, Network } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { useAuthStore } from '../../modules/auth/store/useAuthStore'
import { navigation } from '../../data/navigation'

type SidebarProps = {
  isDesktopExpanded: boolean
  isMobileOpen: boolean
  closeMobileSidebar: () => void
}

export function Sidebar({
  isDesktopExpanded,
  isMobileOpen,
  closeMobileSidebar,
}: SidebarProps) {
  const navigate = useNavigate()
  const logout = useAuthStore((state) => state.logout)

  return (
    <>
      <div
        className={clsx(
          'fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm transition-opacity lg:hidden',
          isMobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={closeMobileSidebar}
      />
      <aside
        className={clsx(
          'erp-sidebar fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/70 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur transition-all duration-300',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          isDesktopExpanded ? 'lg:w-72' : 'lg:w-24',
        )}
      >
        <div className="px-4 pb-4 pt-5">
          <div
            className={clsx(
              'erp-panel flex items-center gap-3 rounded-[1.35rem] border-white/80 px-4 py-4 shadow-none',
              !isDesktopExpanded && 'lg:justify-center lg:px-0',
            )}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--gradient-brand)] text-white shadow-[0_12px_28px_rgba(109,132,242,0.35)]">
              <Network className="h-6 w-6" />
            </div>
            <div className={clsx('min-w-0', !isDesktopExpanded && 'lg:hidden')}>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-600">
                Jzarr ERP
              </p>
              <h2 className="mt-1 truncate text-sm font-extrabold text-slate-900">
                Relationship Dept.
              </h2>
            </div>
          </div>
        </div>

        <div className="erp-sidebar-scroll flex-1 overflow-y-auto px-3 pb-6">
          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.to}
                  end={item.to === '/'}
                  to={item.to}
                  title={item.label}
                  onClick={closeMobileSidebar}
                  className={({ isActive }) =>
                    clsx(
                      'group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-bold transition-all duration-200',
                      isActive
                        ? 'bg-[var(--color-brand-600)] text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)]'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                      !isDesktopExpanded && 'lg:justify-center lg:px-2',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={clsx(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-colors',
                          isActive ? 'bg-white/14 text-white' : 'bg-slate-100 text-slate-600',
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className={clsx('min-w-0 flex-1', !isDesktopExpanded && 'lg:hidden')}>
                        <span className="block truncate">{item.label}</span>
                        <span
                          className={clsx(
                            'mt-0.5 block truncate text-[11px] font-medium',
                            isActive ? 'text-white/75' : 'text-slate-400',
                          )}
                        >
                          {item.description}
                        </span>
                      </span>
                      <ChevronRight
                        className={clsx(
                          'h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5',
                          isActive ? 'text-white/80' : 'text-slate-400',
                          !isDesktopExpanded && 'lg:hidden',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="px-4 pb-5">
          <button
            type="button"
            onClick={() => {
              logout()
              closeMobileSidebar()
              toast.success('You have been logged out.')
              navigate('/login', { replace: true })
            }}
            className={clsx(
              'flex w-full items-center justify-center gap-3 rounded-2xl bg-[var(--color-danger-500)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_16px_32px_rgba(255,90,97,0.28)] transition-transform hover:-translate-y-0.5',
              isDesktopExpanded && 'lg:justify-start',
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span className={clsx(!isDesktopExpanded && 'lg:hidden')}>Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}
