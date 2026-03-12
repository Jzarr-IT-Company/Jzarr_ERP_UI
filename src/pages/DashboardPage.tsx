import dayjs from 'dayjs'
import {
  AlertTriangle,
  ArrowRight,
  BadgeDollarSign,
  CalendarClock,
  CheckCircle2,
  FileBarChart2,
  FileCheck2,
  FileText,
  FolderKanban,
  HandCoins,
  PieChart as PieChartIcon,
  ReceiptText,
  UserPlus,
  UsersRound,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { QuickActionCard } from '../components/dashboard/QuickActionCard'
import { SectionCard } from '../components/dashboard/SectionCard'
import { StatCard, type StatCardTone } from '../components/dashboard/StatCard'
import { selectAuthSession, useAuthStore } from '../modules/auth/store/useAuthStore'

const stats: Array<{
  title: string
  value: string
  note: string
  tone: StatCardTone
  icon: typeof UsersRound
}> = [
  {
    title: 'Total Clients',
    value: '128',
    note: '+14 this month',
    tone: 'brand',
    icon: UsersRound,
  },
  {
    title: 'Active Contracts',
    value: '42',
    note: '11 renewals due soon',
    tone: 'brand',
    icon: FolderKanban,
  },
  {
    title: 'Open Invoices',
    value: '31',
    note: 'PKR 1.4M outstanding',
    tone: 'info',
    icon: ReceiptText,
  },
  {
    title: 'Templates Ready',
    value: '36',
    note: '4 need approval',
    tone: 'brand',
    icon: FileCheck2,
  },
  {
    title: 'Collected This Month',
    value: 'PKR 8.6M',
    note: '+12% versus last cycle',
    tone: 'success',
    icon: HandCoins,
  },
  {
    title: 'Pending Follow-Ups',
    value: '18',
    note: 'Clients require response this week',
    tone: 'success',
    icon: CalendarClock,
  },
  {
    title: 'Reports Scheduled',
    value: '07',
    note: 'Leadership digest enabled',
    tone: 'info',
    icon: FileBarChart2,
  },
  {
    title: 'Critical Alerts',
    value: '05',
    note: '2 overdue collections need escalation',
    tone: 'danger',
    icon: AlertTriangle,
  },
]

const quickActions = [
  {
    title: 'New Client',
    description: 'Create a relationship profile and assign owner.',
    icon: UserPlus,
    tone: 'green' as const,
  },
  {
    title: 'New Contract',
    description: 'Prepare scope, value, and delivery checkpoints.',
    icon: FileText,
    tone: 'blue' as const,
  },
  {
    title: 'Record Payment',
    description: 'Update invoice collections and due balances.',
    icon: BadgeDollarSign,
    tone: 'lime' as const,
  },
  {
    title: 'Schedule Follow-Up',
    description: 'Create call, meeting, or renewal reminder.',
    icon: CalendarClock,
    tone: 'pink' as const,
  },
]

const monthlyRevenue = [
  { month: 'Oct', revenue: 2.4, target: 2.1 },
  { month: 'Nov', revenue: 2.8, target: 2.3 },
  { month: 'Dec', revenue: 3.1, target: 2.7 },
  { month: 'Jan', revenue: 3.6, target: 3.1 },
  { month: 'Feb', revenue: 4.2, target: 3.5 },
  { month: 'Mar', revenue: 4.8, target: 3.8 },
]

const contractMix = [
  { name: 'Active', value: 58, color: '#22c55e' },
  { name: 'Pending', value: 22, color: '#f6bf1d' },
  { name: 'Review', value: 12, color: '#198ae8' },
  { name: 'Overdue', value: 8, color: '#ff5a61' },
]

const activityByOwner = [
  { owner: 'Syed', activity: 16 },
  { owner: 'Areeba', activity: 14 },
  { owner: 'Maham', activity: 12 },
  { owner: 'Asad', activity: 10 },
  { owner: 'Hina', activity: 8 },
]

const alerts = [
  {
    label: 'Overdue Invoices',
    detail: '2 invoices crossed the reminder threshold.',
    count: '02',
  },
  {
    label: 'Renewals This Week',
    detail: '3 contracts need commercial follow-up.',
    count: '03',
  },
  {
    label: 'Unapproved Templates',
    detail: '4 templates are blocked in review.',
    count: '04',
  },
]

const pendingPayments = [
  'INV-3102 | Prime Civic Works | PKR 165,000 due on 16 Mar 2026',
  'INV-3107 | Atlas Retail Group | PKR 280,000 due on 18 Mar 2026',
  'INV-3110 | Kashan Medical Supply | PKR 90,000 due on 20 Mar 2026',
]

const meetings = [
  '09:30 AM | Renewal review with Blue Orbit Logistics',
  '01:30 PM | Contract kickoff with Atlas Retail Group',
  '03:00 PM | QBR prep for Nexa Food Industries',
]

const recentContracts = [
  ['CT-2105', 'Blue Orbit Logistics', 'Annual Retainer', 'PKR 1.2M', 'Active'],
  ['CT-2101', 'Atlas Retail Group', 'Campaign Project', 'PKR 860K', 'Pending'],
  ['CT-2094', 'Prime Civic Works', 'Consulting Scope', 'PKR 540K', 'Review'],
  ['CT-2088', 'Nexa Food Industries', 'Service Contract', 'PKR 980K', 'Active'],
]

const recentInvoices = [
  ['INV-3109', 'Blue Orbit Logistics', 'PKR 425,000', 'Paid', '20 Mar 2026'],
  ['INV-3107', 'Atlas Retail Group', 'PKR 280,000', 'Pending', '18 Mar 2026'],
  ['INV-3102', 'Prime Civic Works', 'PKR 165,000', 'Overdue', '16 Mar 2026'],
  ['INV-3099', 'Nexa Food Industries', 'PKR 540,000', 'Paid', '14 Mar 2026'],
]

function statusBadge(label: string) {
  const badgeClass =
    label === 'Active' || label === 'Paid'
      ? 'erp-badge erp-badge--active'
      : label === 'Pending'
        ? 'erp-badge erp-badge--warning'
        : label === 'Review'
          ? 'erp-badge erp-badge--info'
          : 'erp-badge erp-badge--danger'

  return <span className={badgeClass}>{label}</span>
}

export default function DashboardPage() {
  const [clock, setClock] = useState(dayjs())
  const session = useAuthStore(selectAuthSession)
  const user = session?.user

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(dayjs())
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="space-y-6">
      <section className="erp-panel erp-gradient-brand overflow-hidden border-transparent px-6 py-6 text-white">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-white/75">
              Welcome Back
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
              {user?.name || 'Jzarr Relationship Department'}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
              Keep client relationships, contracts, invoices, reports, and operational
              follow-ups in one clean working layer. This dashboard mirrors the reference ERP
              rhythm while staying ready for your actual business data.
            </p>
          </div>

          <div className="grid gap-3 rounded-[1.35rem] bg-white/10 p-4 backdrop-blur sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                Department
              </p>
              <p className="mt-1 text-sm font-bold">Business Relationship</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                Role
              </p>
              <p className="mt-1 text-sm font-bold">{user?.role || 'Super Admin'}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                Time
              </p>
              <p className="mt-1 text-xl font-extrabold">{clock.format('hh:mm:ss A')}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                Date
              </p>
              <p className="mt-1 text-sm font-bold">{clock.format('DD MMM YYYY')}</p>
            </div>
          </div>
        </div>
      </section>

      <SectionCard title="Quick Actions" tone="brand" icon={ArrowRight}>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <QuickActionCard key={action.title} {...action} />
          ))}
        </div>
      </SectionCard>

      <section className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      <section className="grid gap-6 2xl:grid-cols-[1.7fr_1fr]">
        <SectionCard title="Relationship Revenue Trend" tone="success" icon={FileBarChart2}>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenue} margin={{ left: 0, right: 8, top: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#198ae8" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#198ae8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="targetFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7a57d1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#7a57d1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#dbe4f0" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `${value}M`}
                />
                <Tooltip
                  formatter={(value) => [`PKR ${Number(value ?? 0).toFixed(1)}M`, '']}
                  contentStyle={{
                    borderRadius: 18,
                    border: '1px solid rgba(226,232,240,0.9)',
                    boxShadow: '0 16px 30px rgba(15, 23, 42, 0.08)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="target"
                  stroke="#7a57d1"
                  fill="url(#targetFill)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#198ae8"
                  fill="url(#revenueFill)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Contract Status Mix" tone="brand" icon={PieChartIcon}>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={contractMix}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={92}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {contractMix.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [`${Number(value ?? 0)}%`, 'Share']}
                    contentStyle={{
                      borderRadius: 18,
                      border: '1px solid rgba(226,232,240,0.9)',
                      boxShadow: '0 16px 30px rgba(15, 23, 42, 0.08)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              {contractMix.map((item) => (
                <div
                  key={item.name}
                  className="erp-soft-panel flex items-center justify-between rounded-[1.1rem] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-800">{item.name}</p>
                      <p className="text-xs text-slate-500">
                        Relationship contract lifecycle
                      </p>
                    </div>
                  </div>
                  <span className="text-lg font-extrabold text-slate-900">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_1fr_1fr]">
        <SectionCard title="Critical Alerts" tone="danger" icon={AlertTriangle}>
          <div className="space-y-3">
            {alerts.map((item) => (
              <div
                key={item.label}
                className="erp-soft-panel flex items-center justify-between rounded-[1.15rem] px-4 py-3"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.label}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
                </div>
                <span className="rounded-full bg-[var(--color-danger-500)] px-3 py-1 text-sm font-extrabold text-white">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Pending Payments" tone="warning" icon={BadgeDollarSign}>
          <div className="space-y-3">
            {pendingPayments.map((item) => (
              <div key={item} className="erp-soft-panel rounded-[1.1rem] px-4 py-3">
                <p className="text-sm font-semibold text-slate-800">{item}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Upcoming Meetings" tone="brand" icon={CalendarClock}>
          <div className="space-y-3">
            {meetings.map((item) => (
              <div key={item} className="erp-soft-panel rounded-[1.1rem] px-4 py-3">
                <p className="text-sm font-semibold text-slate-800">{item}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>

      <section className="grid gap-6 2xl:grid-cols-[1.25fr_1fr]">
        <SectionCard title="Relationship Activity by Owner" tone="warning" icon={UsersRound}>
          <div className="h-[310px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityByOwner} margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#dbe4f0" vertical={false} />
                <XAxis dataKey="owner" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 18,
                    border: '1px solid rgba(226,232,240,0.9)',
                    boxShadow: '0 16px 30px rgba(15, 23, 42, 0.08)',
                  }}
                />
                <Bar dataKey="activity" radius={[12, 12, 0, 0]} fill="#198ae8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Recent Activity" tone="danger" icon={CheckCircle2}>
          <div className="space-y-3">
            {[
              'Blue Orbit contract renewed and invoice issued.',
              'Atlas Retail client onboarding documents uploaded.',
              'Revenue by client report generated for leadership review.',
              'Template library updated with revised renewal clause.',
              'Invoice reminder sequence sent to two overdue accounts.',
            ].map((item) => (
              <div key={item} className="erp-soft-panel rounded-[1.1rem] px-4 py-3">
                <p className="text-sm font-semibold text-slate-800">{item}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {dayjs().subtract(2, 'hour').format('DD MMM YYYY | hh:mm A')}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>

      <section className="grid gap-6 2xl:grid-cols-2">
        <SectionCard title="Recent Contracts" tone="neutral" icon={FolderKanban}>
          <div className="erp-scrollbar overflow-x-auto">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Client</th>
                  <th>Type</th>
                  <th>Value</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentContracts.map((row) => (
                  <tr key={row[0]}>
                    <td className="font-bold text-slate-900">{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                    <td>{statusBadge(row[4])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard title="Recent Invoices" tone="neutral" icon={ReceiptText}>
          <div className="erp-scrollbar overflow-x-auto">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Client</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                {recentInvoices.map((row) => (
                  <tr key={row[0]}>
                    <td className="font-bold text-slate-900">{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{statusBadge(row[3])}</td>
                    <td>{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </section>
    </div>
  )
}
