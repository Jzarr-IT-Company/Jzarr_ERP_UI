import clsx from 'clsx'
import type { LucideIcon } from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'

type QuickActionTone = 'green' | 'blue' | 'lime' | 'pink'

const toneClasses: Record<
  QuickActionTone,
  {
    button: string
    orb: string
  }
> = {
  green: {
    button: 'bg-[#37c980] text-white shadow-[0_14px_30px_rgba(55,201,128,0.28)]',
    orb: 'bg-white/20 text-white',
  },
  blue: {
    button: 'bg-[#1687ef] text-white shadow-[0_14px_30px_rgba(22,135,239,0.28)]',
    orb: 'bg-white/20 text-white',
  },
  lime: {
    button: 'bg-[#7ce91d] text-slate-900 shadow-[0_14px_30px_rgba(124,233,29,0.28)]',
    orb: 'bg-white/40 text-slate-900',
  },
  pink: {
    button: 'bg-[#ff4f72] text-white shadow-[0_14px_30px_rgba(255,79,114,0.28)]',
    orb: 'bg-white/20 text-white',
  },
}

type QuickActionCardProps = {
  title: string
  description: string
  icon: LucideIcon
  tone: QuickActionTone
}

export function QuickActionCard({
  title,
  description,
  icon: Icon,
  tone,
}: QuickActionCardProps) {
  const styles = toneClasses[tone]

  return (
    <button
      type="button"
      className={clsx(
        'group flex w-full items-center gap-4 rounded-[1.25rem] px-4 py-4 text-left transition-transform duration-300 hover:-translate-y-0.5',
        styles.button,
      )}
    >
      <div
        className={clsx(
          'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl',
          styles.orb,
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-extrabold">{title}</p>
        <p className="mt-1 text-xs opacity-85">{description}</p>
      </div>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  )
}
