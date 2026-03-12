import type { LucideIcon } from 'lucide-react'
import {
  CalendarRange,
  FileBarChart2,
  FileStack,
  FolderKanban,
  LayoutDashboard,
  ReceiptText,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'

export type NavItem = {
  to: string
  label: string
  description: string
  icon: LucideIcon
}

export const navigation: NavItem[] = [
  {
    to: '/',
    label: 'Dashboard',
    description: 'Department pulse, revenue flow, and follow-up actions.',
    icon: LayoutDashboard,
  },
  {
    to: '/clients',
    label: 'Clients',
    description: 'Account ownership, onboarding, and relationship health.',
    icon: UsersRound,
  },
  {
    to: '/contracts',
    label: 'Projects / Contracts',
    description: 'Agreements, delivery checkpoints, and commitments.',
    icon: FolderKanban,
  },
  {
    to: '/reports',
    label: 'Reports',
    description: 'Operational, commercial, and department performance views.',
    icon: FileBarChart2,
  },
  {
    to: '/templates',
    label: 'Templates',
    description: 'Reusable contract, proposal, and communication templates.',
    icon: FileStack,
  },
  {
    to: '/invoices',
    label: 'Invoices',
    description: 'Billing cycles, payment collection, and due tracking.',
    icon: ReceiptText,
  },
  {
    to: '/calendar',
    label: 'Calendar',
    description: 'Meetings, follow-ups, renewals, and key deadlines.',
    icon: CalendarRange,
  },
  {
    to: '/roles',
    label: 'Manage Roles',
    description: 'Permissions, access control, and responsibility mapping.',
    icon: ShieldCheck,
  },
]

export function getCurrentNav(pathname: string) {
  return (
    navigation.find((item) =>
      item.to === '/' ? pathname === '/' : pathname.startsWith(item.to),
    ) ?? navigation[0]
  )
}
