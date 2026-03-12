import dayjs from 'dayjs'
import {
  ArrowLeft,
  CalendarRange,
  CircleDollarSign,
  FileStack,
  Landmark,
  Link2,
  PencilLine,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { SectionCard } from '../../../components/dashboard/SectionCard'
import { PageHeader } from '../../../components/shared/PageHeader'
import { StatusBadge } from '../../../components/shared/StatusBadge'
import { InvoiceActivityList } from '../components/InvoiceActivityList'
import { InvoiceLineItemsList } from '../components/InvoiceLineItemsList'
import { InvoiceProfileHero } from '../components/InvoiceProfileHero'
import { useInvoiceQuery } from '../hooks/useInvoiceQueries'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function InvoiceDetailPage() {
  const { invoiceId = '' } = useParams()
  const invoiceQuery = useInvoiceQuery(invoiceId)

  if (invoiceQuery.isLoading) {
    return (
      <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-6 py-10 text-center text-sm font-semibold text-slate-500">
        Loading invoice detail...
      </div>
    )
  }

  if (invoiceQuery.isError || !invoiceQuery.data) {
    return (
      <div className="rounded-[1.25rem] border border-red-200 bg-red-50/80 px-6 py-10 text-center text-sm font-semibold text-red-600">
        Unable to load the requested invoice record.
      </div>
    )
  }

  const invoice = invoiceQuery.data
  const outstanding = Math.max(invoice.totalAmount - invoice.paidAmount, 0)

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Invoice Detail"
        title={`${invoice.code} | ${invoice.clientName}`}
        description="This invoice detail view is ready for later backend linkage to PDF generation, reminder logs, payment history, tax rules, and invoice export flows."
        actions={
          <>
            <Link
              to="/invoices"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Invoices
            </Link>
            <Link
              to={`/invoices/${invoice.id}/edit`}
              className="flex items-center gap-2 rounded-full bg-[var(--color-brand-600)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)] transition-transform hover:-translate-y-0.5"
            >
              <PencilLine className="h-4 w-4" />
              Edit Invoice
            </Link>
          </>
        }
      />

      <InvoiceProfileHero invoice={invoice} />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-sky-500/10 to-blue-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Invoice Total</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(invoice.totalAmount)}
          </p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-emerald-500/10 to-teal-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Paid Amount</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(invoice.paidAmount)}
          </p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-rose-500/10 to-red-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Outstanding</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(outstanding)}
          </p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-amber-400/12 to-orange-400/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Line Items</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {invoice.lineItems.length}
          </p>
        </article>
      </section>

      <div className="grid gap-6 2xl:grid-cols-[1.05fr_1fr]">
        <SectionCard title="Invoice Overview" tone="brand" icon={CircleDollarSign}>
          <dl className="erp-description-list md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-6">
            <div>
              <dt>Invoice Code</dt>
              <dd>{invoice.code}</dd>
            </div>
            <div>
              <dt>Reference Number</dt>
              <dd>{invoice.referenceNumber}</dd>
            </div>
            <div>
              <dt>Client</dt>
              <dd>
                <Link to={`/clients/${invoice.clientId}`} className="text-sky-700 hover:underline">
                  {invoice.clientName}
                </Link>
              </dd>
            </div>
            <div>
              <dt>Contract</dt>
              <dd>
                <Link to={`/contracts/${invoice.contractId}`} className="text-sky-700 hover:underline">
                  {invoice.contractCode}
                </Link>
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd><StatusBadge label={invoice.status} /></dd>
            </div>
            <div>
              <dt>Payment Method</dt>
              <dd>{invoice.paymentMethod}</dd>
            </div>
            <div>
              <dt>Issue Date</dt>
              <dd>{dayjs(invoice.issueDate).format('DD MMM YYYY')}</dd>
            </div>
            <div>
              <dt>Due Date</dt>
              <dd>{dayjs(invoice.dueDate).format('DD MMM YYYY')}</dd>
            </div>
            <div>
              <dt>Tax Amount</dt>
              <dd>{formatCurrency(invoice.taxAmount)}</dd>
            </div>
            <div>
              <dt>Priority</dt>
              <dd>{invoice.priority}</dd>
            </div>
            <div className="md:col-span-2">
              <dt>Notes</dt>
              <dd>{invoice.notes}</dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard title="Billing Snapshot" tone="success" icon={Landmark}>
          <div className="space-y-4">
            <div className="erp-soft-panel rounded-[1.15rem] px-4 py-4">
              <div className="flex items-center gap-3">
                <Link2 className="h-4 w-4 text-emerald-700" />
                <p className="text-sm font-bold text-slate-900">Linked Contract</p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                This invoice is linked with <span className="font-bold text-slate-900">{invoice.contractCode}</span> for{' '}
                <span className="font-bold text-slate-900">{invoice.clientName}</span>.
              </p>
            </div>
            <div className="erp-soft-panel rounded-[1.15rem] px-4 py-4">
              <div className="flex items-center gap-3">
                <CalendarRange className="h-4 w-4 text-emerald-700" />
                <p className="text-sm font-bold text-slate-900">Timeline</p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Issued on {dayjs(invoice.issueDate).format('DD MMM YYYY')} and due on{' '}
                {dayjs(invoice.dueDate).format('DD MMM YYYY')}.
              </p>
            </div>
            <div className="erp-soft-panel rounded-[1.15rem] px-4 py-4">
              <div className="flex items-center gap-3">
                <FileStack className="h-4 w-4 text-emerald-700" />
                <p className="text-sm font-bold text-slate-900">Owner</p>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Managed by <span className="font-bold text-slate-900">{invoice.owner}</span> with payment method set to{' '}
                <span className="font-bold text-slate-900">{invoice.paymentMethod}</span>.
              </p>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1fr_1fr]">
        <SectionCard title="Invoice Line Items" tone="warning" icon={FileStack}>
          <InvoiceLineItemsList items={invoice.lineItems} />
        </SectionCard>

        <SectionCard title="Invoice Activity" tone="danger" icon={Landmark}>
          <InvoiceActivityList activities={invoice.activities} />
        </SectionCard>
      </div>
    </div>
  )
}
