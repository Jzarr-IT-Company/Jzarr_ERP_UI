import dayjs from 'dayjs'
import {
  ArrowLeft,
  Building2,
  FileStack,
  MapPin,
  PencilLine,
  Phone,
  ReceiptText,
  UserRound,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { SectionCard } from '../../../components/dashboard/SectionCard'
import { PageHeader } from '../../../components/shared/PageHeader'
import { StatusBadge } from '../../../components/shared/StatusBadge'
import { ClientDocumentsList } from '../components/ClientDocumentsList'
import { ClientProfileHero } from '../components/ClientProfileHero'
import { ClientTimelineList } from '../components/ClientTimelineList'
import { useClientQuery } from '../hooks/useClientQueries'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function ClientDetailPage() {
  const { clientId = '' } = useParams()
  const clientQuery = useClientQuery(clientId)

  if (clientQuery.isLoading) {
    return (
      <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-6 py-10 text-center text-sm font-semibold text-slate-500">
        Loading client profile...
      </div>
    )
  }

  if (clientQuery.isError || !clientQuery.data) {
    return (
      <div className="rounded-[1.25rem] border border-red-200 bg-red-50/80 px-6 py-10 text-center text-sm font-semibold text-red-600">
        Unable to load the requested client profile.
      </div>
    )
  }

  const client = clientQuery.data

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Client Detail"
        title={client.companyName}
        description="This detail view is already shaped for later tabs, attachments, invoice history, note threads, and contract linkage from the backend."
        actions={
          <>
            <Link
              to="/clients"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Clients
            </Link>
            <Link
              to={`/clients/${client.id}/edit`}
              className="flex items-center gap-2 rounded-full bg-[var(--color-brand-600)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)] transition-transform hover:-translate-y-0.5"
            >
              <PencilLine className="h-4 w-4" />
              Edit Client
            </Link>
          </>
        }
      />

      <ClientProfileHero client={client} />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-sky-500/10 to-blue-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Active Contracts</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{client.totalContracts}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-emerald-500/10 to-teal-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Invoices</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{client.totalInvoices}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-rose-500/10 to-red-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Outstanding Balance</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(client.outstandingBalance)}
          </p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-amber-400/12 to-orange-400/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Priority</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{client.priority}</p>
        </article>
      </section>

      <div className="grid gap-6 2xl:grid-cols-[1.1fr_1fr]">
        <SectionCard title="Company Information" tone="brand" icon={Building2}>
          <dl className="erp-description-list md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-6">
            <div>
              <dt>Client ID</dt>
              <dd>{client.code}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd><StatusBadge label={client.status} /></dd>
            </div>
            <div>
              <dt>Primary Contact</dt>
              <dd>{client.primaryContact}</dd>
            </div>
            <div>
              <dt>Designation</dt>
              <dd>{client.designation}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{client.email}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{client.phone}</dd>
            </div>
            <div>
              <dt>Alternate Phone</dt>
              <dd>{client.alternatePhone || 'Not provided'}</dd>
            </div>
            <div>
              <dt>Owner</dt>
              <dd>{client.owner}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{client.industry}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{client.city}, {client.country}</dd>
            </div>
            <div className="md:col-span-2">
              <dt>Address</dt>
              <dd>{client.address}</dd>
            </div>
            <div className="md:col-span-2">
              <dt>Last Contact</dt>
              <dd>{dayjs(client.lastContact).format('DD MMM YYYY hh:mm A')}</dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard title="Relationship Snapshot" tone="success" icon={UserRound}>
          <div className="space-y-4">
            <div className="erp-soft-panel rounded-[1.15rem] px-4 py-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-sky-700" />
                <p className="text-sm font-bold text-slate-900">
                  {client.city}, {client.country}
                </p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">{client.address}</p>
            </div>

            <div className="erp-soft-panel rounded-[1.15rem] px-4 py-4">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-sky-700" />
                <p className="text-sm font-bold text-slate-900">Communication</p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Primary number: {client.phone}
              </p>
              <p className="mt-1 text-sm leading-7 text-slate-600">
                Alternate number: {client.alternatePhone || 'Not provided'}
              </p>
            </div>

            <div className="erp-soft-panel rounded-[1.15rem] px-4 py-4">
              <div className="flex items-center gap-3">
                <ReceiptText className="h-4 w-4 text-sky-700" />
                <p className="text-sm font-bold text-slate-900">Commercial Exposure</p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Total outstanding amount is {formatCurrency(client.outstandingBalance)} across{' '}
                {client.totalInvoices} invoice records and {client.totalContracts} active or historic contracts.
              </p>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1.05fr_1fr]">
        <SectionCard title="Uploaded Documents" tone="success" icon={FileStack}>
          <ClientDocumentsList documents={client.documents} />
        </SectionCard>

        <SectionCard title="Relationship Timeline" tone="danger" icon={UserRound}>
          <ClientTimelineList items={client.timeline} />
        </SectionCard>
      </div>
    </div>
  )
}
