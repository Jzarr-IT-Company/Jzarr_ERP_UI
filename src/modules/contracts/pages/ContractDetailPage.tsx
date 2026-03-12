import dayjs from 'dayjs'
import {
  ArrowLeft,
  CalendarRange,
  CircleDollarSign,
  FileStack,
  FolderKanban,
  Handshake,
  PencilLine,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { SectionCard } from '../../../components/dashboard/SectionCard'
import { PageHeader } from '../../../components/shared/PageHeader'
import { StatusBadge } from '../../../components/shared/StatusBadge'
import { ContractActivityList } from '../components/ContractActivityList'
import { ContractMilestonesList } from '../components/ContractMilestonesList'
import { ContractProfileHero } from '../components/ContractProfileHero'
import { useContractQuery } from '../hooks/useContractQueries'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function ContractDetailPage() {
  const { contractId = '' } = useParams()
  const contractQuery = useContractQuery(contractId)

  if (contractQuery.isLoading) {
    return (
      <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-6 py-10 text-center text-sm font-semibold text-slate-500">
        Loading contract detail...
      </div>
    )
  }

  if (contractQuery.isError || !contractQuery.data) {
    return (
      <div className="rounded-[1.25rem] border border-red-200 bg-red-50/80 px-6 py-10 text-center text-sm font-semibold text-red-600">
        Unable to load the requested contract record.
      </div>
    )
  }

  const contract = contractQuery.data
  const outstanding = Math.max(contract.totalValue - contract.paidAmount, 0)

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Contract Detail"
        title={`${contract.code} | ${contract.clientName}`}
        description="This detail screen is already ready for later backend linkage to approvals, invoices, milestones, templates, attachments, and audit trails."
        actions={
          <>
            <Link
              to="/contracts"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Contracts
            </Link>
            <Link
              to={`/contracts/${contract.id}/edit`}
              className="flex items-center gap-2 rounded-full bg-[var(--color-brand-600)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)] transition-transform hover:-translate-y-0.5"
            >
              <PencilLine className="h-4 w-4" />
              Edit Contract
            </Link>
          </>
        }
      />

      <ContractProfileHero contract={contract} />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-sky-500/10 to-blue-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Contract Value</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(contract.totalValue)}
          </p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-emerald-500/10 to-teal-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Paid Amount</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(contract.paidAmount)}
          </p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-rose-500/10 to-red-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Outstanding</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(outstanding)}
          </p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-amber-400/12 to-orange-400/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Milestones</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {contract.milestones.length}
          </p>
        </article>
      </section>

      <div className="grid gap-6 2xl:grid-cols-[1.05fr_1fr]">
        <SectionCard title="Contract Overview" tone="brand" icon={FolderKanban}>
          <dl className="erp-description-list md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-6">
            <div>
              <dt>Contract ID</dt>
              <dd>{contract.code}</dd>
            </div>
            <div>
              <dt>Client</dt>
              <dd>
                <Link to={`/clients/${contract.clientId}`} className="text-sky-700 hover:underline">
                  {contract.clientName}
                </Link>
              </dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{contract.contractType}</dd>
            </div>
            <div>
              <dt>Owner</dt>
              <dd>{contract.owner}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd><StatusBadge label={contract.status} /></dd>
            </div>
            <div>
              <dt>Billing Status</dt>
              <dd><StatusBadge label={contract.billingStatus} /></dd>
            </div>
            <div>
              <dt>Start Date</dt>
              <dd>{dayjs(contract.startDate).format('DD MMM YYYY')}</dd>
            </div>
            <div>
              <dt>End Date</dt>
              <dd>{dayjs(contract.endDate).format('DD MMM YYYY')}</dd>
            </div>
            <div className="md:col-span-2">
              <dt>Description</dt>
              <dd>{contract.description}</dd>
            </div>
            <div className="md:col-span-2">
              <dt>Scope Summary</dt>
              <dd>{contract.scopeSummary}</dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard title="Commercial Snapshot" tone="success" icon={CircleDollarSign}>
          <div className="space-y-4">
            <div className="erp-soft-panel rounded-[1.15rem] px-4 py-4">
              <div className="flex items-center gap-3">
                <Handshake className="h-4 w-4 text-emerald-700" />
                <p className="text-sm font-bold text-slate-900">Client Relationship</p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Linked to <span className="font-bold text-slate-900">{contract.clientName}</span> and currently managed by{' '}
                <span className="font-bold text-slate-900">{contract.owner}</span>.
              </p>
            </div>
            <div className="erp-soft-panel rounded-[1.15rem] px-4 py-4">
              <div className="flex items-center gap-3">
                <CalendarRange className="h-4 w-4 text-emerald-700" />
                <p className="text-sm font-bold text-slate-900">Timeline</p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Active from {dayjs(contract.startDate).format('DD MMM YYYY')} until{' '}
                {dayjs(contract.endDate).format('DD MMM YYYY')}.
              </p>
            </div>
            <div className="erp-soft-panel rounded-[1.15rem] px-4 py-4">
              <div className="flex items-center gap-3">
                <FileStack className="h-4 w-4 text-emerald-700" />
                <p className="text-sm font-bold text-slate-900">Deliverables</p>
              </div>
              <div className="mt-3 space-y-2">
                {contract.deliverables.map((deliverable) => (
                  <div
                    key={deliverable}
                    className="rounded-xl bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700"
                  >
                    {deliverable}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1fr_1fr]">
        <SectionCard title="Milestones" tone="warning" icon={FolderKanban}>
          <ContractMilestonesList milestones={contract.milestones} />
        </SectionCard>

        <SectionCard title="Activity Timeline" tone="danger" icon={Handshake}>
          <ContractActivityList activities={contract.activities} />
        </SectionCard>
      </div>
    </div>
  )
}
