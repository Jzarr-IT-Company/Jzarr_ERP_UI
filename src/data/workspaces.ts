import type { LucideIcon } from 'lucide-react'
import {
  BadgeDollarSign,
  CalendarClock,
  FileBarChart2,
  FileCheck2,
  FileSpreadsheet,
  FileStack,
  FolderKanban,
  ReceiptText,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'

export type WorkspaceTone = 'brand' | 'success' | 'warning' | 'danger'

export type WorkspaceSummaryCard = {
  label: string
  value: string
  hint: string
  tone: WorkspaceTone
  icon: LucideIcon
}

export type WorkspacePageConfig = {
  path: string
  eyebrow: string
  title: string
  description: string
  primaryAction: string
  secondaryAction: string
  filters: string[]
  summaryCards: WorkspaceSummaryCard[]
  highlights: string[]
  tableTitle: string
  columns: string[]
  rows: string[][]
}

export const workspacePages: WorkspacePageConfig[] = [
  {
    path: 'clients',
    eyebrow: 'Client Relationship Hub',
    title: 'Client Management',
    description:
      'Track every client account from onboarding to long-term retention, with quick visibility into ownership, KYC, contract volume, and service priorities.',
    primaryAction: 'Add Client',
    secondaryAction: 'Export Clients',
    filters: ['Active Accounts', 'Pending KYC', 'High Value', 'Needs Follow-Up'],
    summaryCards: [
      {
        label: 'Managed Clients',
        value: '128',
        hint: '14 new records in the last 30 days',
        tone: 'brand',
        icon: UsersRound,
      },
      {
        label: 'VIP Accounts',
        value: '19',
        hint: '7 accounts above target revenue tier',
        tone: 'success',
        icon: BadgeDollarSign,
      },
      {
        label: 'Pending KYC',
        value: '09',
        hint: 'Documents need review before activation',
        tone: 'warning',
        icon: FileCheck2,
      },
    ],
    highlights: [
      'Standardize client onboarding with required document checks and ownership assignment.',
      'Show account status, active contracts, and unpaid balances from one table view.',
      'Keep client profile pages ready for timeline, files, notes, and invoice history.',
    ],
    tableTitle: 'All Clients',
    columns: ['Client ID', 'Company', 'Owner', 'Industry', 'Status', 'Last Contact'],
    rows: [
      ['CL-1042', 'Blue Orbit Logistics', 'Syed Haseeb', 'Logistics', 'Active', '12 Mar 2026'],
      ['CL-1038', 'Atlas Retail Group', 'Areeba Khalid', 'Retail', 'Pending', '11 Mar 2026'],
      ['CL-1027', 'Prime Civic Works', 'Asad Javed', 'Construction', 'Review', '10 Mar 2026'],
      ['CL-1016', 'Nexa Food Industries', 'Maham Tariq', 'Manufacturing', 'Active', '09 Mar 2026'],
      ['CL-1012', 'Kashan Medical Supply', 'Hina Waqar', 'Healthcare', 'Draft', '08 Mar 2026'],
    ],
  },
  {
    path: 'contracts',
    eyebrow: 'Delivery & Commitments',
    title: 'Projects / Contracts',
    description:
      'Manage relationship-driven projects and contract lifecycles, from proposal intake to signed agreement, invoicing milestones, and renewal checkpoints.',
    primaryAction: 'Create Contract',
    secondaryAction: 'Download Register',
    filters: ['Active', 'Due This Week', 'Pending Approval', 'Renewals'],
    summaryCards: [
      {
        label: 'Open Contracts',
        value: '42',
        hint: '8 are approaching delivery checkpoints',
        tone: 'brand',
        icon: FolderKanban,
      },
      {
        label: 'Renewals Due',
        value: '11',
        hint: 'Need follow-up before expiry window closes',
        tone: 'warning',
        icon: CalendarClock,
      },
      {
        label: 'Signed This Month',
        value: '17',
        hint: 'Strong commercial close rate this cycle',
        tone: 'success',
        icon: FileCheck2,
      },
    ],
    highlights: [
      'Support contract list, detail view, creation form, approval state, and linked client record.',
      'Keep status badges visible for active, draft, pending approval, and closed agreements.',
      'Prepare this workspace for template selection, invoice linkage, and PDF export.',
    ],
    tableTitle: 'Contract Register',
    columns: ['Contract ID', 'Client', 'Type', 'Owner', 'Status', 'Renewal Date'],
    rows: [
      ['CT-2105', 'Blue Orbit Logistics', 'Annual Retainer', 'Syed Haseeb', 'Active', '25 Mar 2026'],
      ['CT-2101', 'Atlas Retail Group', 'Campaign Project', 'Areeba Khalid', 'Pending', '21 Mar 2026'],
      ['CT-2094', 'Prime Civic Works', 'Consulting Scope', 'Asad Javed', 'Review', '19 Mar 2026'],
      ['CT-2088', 'Nexa Food Industries', 'Service Contract', 'Maham Tariq', 'Active', '17 Mar 2026'],
      ['CT-2081', 'Kashan Medical Supply', 'Proposal Draft', 'Hina Waqar', 'Draft', '15 Mar 2026'],
    ],
  },
  {
    path: 'reports',
    eyebrow: 'Performance Intelligence',
    title: 'Reports Workspace',
    description:
      'Generate relationship, invoicing, contract, and activity reports with date-range filters and stakeholder-friendly snapshots for management review.',
    primaryAction: 'Generate Report',
    secondaryAction: 'Schedule Export',
    filters: ['Monthly', 'Quarterly', 'Client Wise', 'Revenue Wise'],
    summaryCards: [
      {
        label: 'Saved Reports',
        value: '24',
        hint: 'Reusable department views for leadership',
        tone: 'brand',
        icon: FileBarChart2,
      },
      {
        label: 'Auto Schedules',
        value: '07',
        hint: 'Email digests running on weekly cadence',
        tone: 'success',
        icon: CalendarClock,
      },
      {
        label: 'Needs Review',
        value: '05',
        hint: 'Definitions need validation before rollout',
        tone: 'warning',
        icon: FileSpreadsheet,
      },
    ],
    highlights: [
      'Reports should summarize client value, contract status, invoice collections, and follow-up volume.',
      'Support export-friendly tables and charts with clean filtering by period and owner.',
      'Keep design consistent with dashboard cards so the reporting area feels native.',
    ],
    tableTitle: 'Recent Report Runs',
    columns: ['Report', 'Requested By', 'Range', 'Format', 'Status', 'Generated'],
    rows: [
      ['Revenue by Client', 'Areeba Khalid', 'Mar 2026', 'PDF', 'Approved', '12 Mar 2026'],
      ['Contract Renewal Risk', 'Syed Haseeb', 'Q1 2026', 'XLSX', 'Pending', '11 Mar 2026'],
      ['Relationship Activity', 'Maham Tariq', 'Last 30 Days', 'PDF', 'Approved', '10 Mar 2026'],
      ['Invoice Aging', 'Asad Javed', 'Mar 2026', 'CSV', 'Review', '09 Mar 2026'],
      ['Role Access Audit', 'Hina Waqar', 'Q1 2026', 'PDF', 'Draft', '08 Mar 2026'],
    ],
  },
  {
    path: 'templates',
    eyebrow: 'Reusable Content Layer',
    title: 'Template Library',
    description:
      'Maintain standardized templates for contracts, invoices, client communication, reminders, and relationship-led operational documents.',
    primaryAction: 'Create Template',
    secondaryAction: 'Import Library',
    filters: ['Contracts', 'Invoices', 'Emails', 'Approved'],
    summaryCards: [
      {
        label: 'Active Templates',
        value: '36',
        hint: 'Ready for commercial and support teams',
        tone: 'brand',
        icon: FileCheck2,
      },
      {
        label: 'Recently Updated',
        value: '08',
        hint: 'Refreshed copy and clause variants this month',
        tone: 'success',
        icon: FileStack,
      },
      {
        label: 'Awaiting Approval',
        value: '04',
        hint: 'Legal and management sign-off pending',
        tone: 'warning',
        icon: FileSpreadsheet,
      },
    ],
    highlights: [
      'Keep templates versioned so updated wording does not break older issued documents.',
      'Prepare sections for reusable clauses, placeholders, and print/export-friendly previews.',
      'This area should later support template categories and approval workflow.',
    ],
    tableTitle: 'Template Inventory',
    columns: ['Template', 'Category', 'Version', 'Owner', 'Status', 'Updated'],
    rows: [
      ['Master Service Agreement', 'Contracts', 'v3.2', 'Legal Team', 'Approved', '12 Mar 2026'],
      ['Welcome Email Pack', 'Emails', 'v2.1', 'Relationship Ops', 'Active', '11 Mar 2026'],
      ['Invoice Reminder Sequence', 'Invoices', 'v1.8', 'Finance', 'Review', '10 Mar 2026'],
      ['Renewal Notice Draft', 'Contracts', 'v1.4', 'Relationship Ops', 'Pending', '09 Mar 2026'],
      ['Client Feedback Request', 'Emails', 'v1.2', 'Success Team', 'Draft', '08 Mar 2026'],
    ],
  },
  {
    path: 'invoices',
    eyebrow: 'Collections & Billing',
    title: 'Invoice Management',
    description:
      'Track invoice creation, due dates, payment state, and contract linkage so the department can see outstanding exposure and collection momentum at a glance.',
    primaryAction: 'Create Invoice',
    secondaryAction: 'Download Aging',
    filters: ['Paid', 'Overdue', 'This Month', 'Linked to Contract'],
    summaryCards: [
      {
        label: 'Open Invoices',
        value: '31',
        hint: 'Current billing pipeline under collection',
        tone: 'brand',
        icon: ReceiptText,
      },
      {
        label: 'Collected This Month',
        value: 'PKR 8.6M',
        hint: 'Improved cash conversion against prior cycle',
        tone: 'success',
        icon: BadgeDollarSign,
      },
      {
        label: 'Overdue Amount',
        value: 'PKR 1.4M',
        hint: 'Requires relationship-led recovery plan',
        tone: 'danger',
        icon: FileSpreadsheet,
      },
    ],
    highlights: [
      'Invoice rows should expose contract, client, issue date, due date, amount, and status quickly.',
      'Leave room for PDF download, payment logs, reminders, and partial payment records.',
      'The final UI should align closely with the reference billing lists you shared.',
    ],
    tableTitle: 'Invoice Queue',
    columns: ['Invoice', 'Client', 'Contract', 'Amount', 'Status', 'Due Date'],
    rows: [
      ['INV-3109', 'Blue Orbit Logistics', 'CT-2105', 'PKR 425,000', 'Paid', '20 Mar 2026'],
      ['INV-3107', 'Atlas Retail Group', 'CT-2101', 'PKR 280,000', 'Pending', '18 Mar 2026'],
      ['INV-3102', 'Prime Civic Works', 'CT-2094', 'PKR 165,000', 'Overdue', '16 Mar 2026'],
      ['INV-3099', 'Nexa Food Industries', 'CT-2088', 'PKR 540,000', 'Paid', '14 Mar 2026'],
      ['INV-3093', 'Kashan Medical Supply', 'CT-2081', 'PKR 120,000', 'Draft', '13 Mar 2026'],
    ],
  },
  {
    path: 'calendar',
    eyebrow: 'Meetings & Follow-Ups',
    title: 'Relationship Calendar',
    description:
      'Coordinate meetings, contract renewals, invoice due dates, onboarding calls, and client follow-ups from one schedule-oriented workspace.',
    primaryAction: 'Schedule Event',
    secondaryAction: 'Sync Calendar',
    filters: ['Meetings', 'Renewals', 'Due Dates', 'Team Events'],
    summaryCards: [
      {
        label: 'Today Events',
        value: '12',
        hint: 'Cross-team visibility for live commitments',
        tone: 'brand',
        icon: CalendarClock,
      },
      {
        label: 'Renewal Calls',
        value: '05',
        hint: 'Clients need contract continuation touchpoints',
        tone: 'warning',
        icon: FileCheck2,
      },
      {
        label: 'Completed This Week',
        value: '27',
        hint: 'Healthy execution rhythm from relationship team',
        tone: 'success',
        icon: UsersRound,
      },
    ],
    highlights: [
      'This module should later support month, week, and list views with event color coding.',
      'Use it for reminders tied to contracts, invoices, and key client follow-up moments.',
      'The dashboard will surface a smaller calendar preview from this full workspace.',
    ],
    tableTitle: 'Upcoming Schedule',
    columns: ['Event', 'Client', 'Owner', 'Time', 'Status', 'Channel'],
    rows: [
      ['Renewal Review Call', 'Blue Orbit Logistics', 'Syed Haseeb', '09:30 AM', 'Scheduled', 'Zoom'],
      ['Invoice Recovery Follow-Up', 'Prime Civic Works', 'Asad Javed', '11:00 AM', 'Pending', 'Phone'],
      ['Kickoff Alignment', 'Atlas Retail Group', 'Areeba Khalid', '01:30 PM', 'Scheduled', 'In Person'],
      ['QBR Prep', 'Nexa Food Industries', 'Maham Tariq', '03:00 PM', 'Active', 'Teams'],
      ['Template Approval Review', 'Internal', 'Hina Waqar', '04:30 PM', 'Draft', 'Office'],
    ],
  },
  {
    path: 'roles',
    eyebrow: 'Access & Permissions',
    title: 'Role Management',
    description:
      'Define role-based access for relationship managers, finance, operations, and leadership so the ERP navigation and actions stay permission-aware.',
    primaryAction: 'Create Role',
    secondaryAction: 'Permission Matrix',
    filters: ['Admins', 'Managers', 'Finance', 'Read Only'],
    summaryCards: [
      {
        label: 'Configured Roles',
        value: '08',
        hint: 'Mapped to department responsibilities',
        tone: 'brand',
        icon: ShieldCheck,
      },
      {
        label: 'Active Users',
        value: '42',
        hint: 'Current team members with platform access',
        tone: 'success',
        icon: UsersRound,
      },
      {
        label: 'Review Needed',
        value: '03',
        hint: 'Permission overlaps need clean-up',
        tone: 'warning',
        icon: FileCheck2,
      },
    ],
    highlights: [
      'Role configuration should control sidebar visibility, page access, and action-level permissions.',
      'Keep role details ready for user assignment, audit logging, and permission grouping.',
      'This workspace will be important before backend auth is connected.',
    ],
    tableTitle: 'Role Directory',
    columns: ['Role', 'Users', 'Primary Scope', 'Updated By', 'Status', 'Updated'],
    rows: [
      ['Super Admin', '03', 'Full ERP Access', 'Hina Waqar', 'Approved', '12 Mar 2026'],
      ['Relationship Manager', '11', 'Clients + Contracts', 'Syed Haseeb', 'Active', '11 Mar 2026'],
      ['Finance Controller', '05', 'Invoices + Reports', 'Areeba Khalid', 'Active', '10 Mar 2026'],
      ['Coordinator', '09', 'Calendar + Follow-Up', 'Maham Tariq', 'Review', '09 Mar 2026'],
      ['Read Only Executive', '14', 'Dashboard + Reports', 'Asad Javed', 'Draft', '08 Mar 2026'],
    ],
  },
]
