import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { getCurrentNav } from '../../data/navigation'
import { Sidebar } from './Sidebar'
import { TopHeader } from './TopHeader'

export function AppShell() {
  const location = useLocation()
  const currentNav = getCurrentNav(location.pathname)
  const [isDesktopExpanded, setIsDesktopExpanded] = useState(true)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const handleToggleSidebar = () => {
    if (window.innerWidth >= 1024) {
      setIsDesktopExpanded((value) => !value)
      return
    }

    setIsMobileOpen((value) => !value)
  }

  return (
    <div className="min-h-screen bg-[var(--color-app-bg)] text-slate-900">
      <Sidebar
        isDesktopExpanded={isDesktopExpanded}
        isMobileOpen={isMobileOpen}
        closeMobileSidebar={() => setIsMobileOpen(false)}
      />

      <div
        className={`relative min-h-screen transition-[padding-left] duration-300 ${
          isDesktopExpanded ? 'lg:pl-72' : 'lg:pl-24'
        }`}
      >
        <TopHeader
          title={currentNav.label}
          description={currentNav.description}
          onToggleSidebar={handleToggleSidebar}
        />

        <main className="relative px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <div className="erp-shell-backdrop pointer-events-none absolute inset-0 -z-10" />
          <Outlet />
        </main>
      </div>
    </div>
  )
}
