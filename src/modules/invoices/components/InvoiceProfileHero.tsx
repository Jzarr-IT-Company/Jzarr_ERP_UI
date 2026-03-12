import dayjs from 'dayjs'
import { CircleDollarSign, FileStack, Landmark, Link2 } from 'lucide-react'
import { Link } from 'react-router-dom'

import { StatusBadge } from '../../../components/shared/StatusBadge'
import type { Invoice } from '../types'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

type InvoiceProfileHeroProps = {
  invoice: Invoice
}

export function InvoiceProfileHero({
  invoice,
}: InvoiceProfileHeroProps) {
  const outstanding = Math.max(invoice.totalAmount - invoice.paidAmount, 0)

  return (
    <section className="erp-panel erp-gradient-brand overflow-hidden border-transparent px-6 py-6 text-white">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/70">
            Invoice Detail
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h2 className="text-3xl font-extrabold tracking-tight">{invoice.code}</h2>
            <StatusBadge label={invoice.status} className="bg-white/16 text-white" />
            <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-white/85">
              {invoice.referenceNumber}
            </span>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/82">{invoice.notes}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-white/82">
            <Link
              to={`/clients/${invoice.clientId}`}
              className="rounded-full bg-white/12 px-3 py-1 font-bold transition-colors hover:bg-white/18"
            >
              Client: {invoice.clientName}
            </Link>
            <Link
              to={`/contracts/${invoice.contractId}`}
              className="rounded-full bg-white/12 px-3 py-1 font-bold transition-colors hover:bg-white/18"
            >
              Contract: {invoice.contractCode}
            </Link>
            <span className="rounded-full bg-white/12 px-3 py-1 font-bold">
              Method: {invoice.paymentMethod}
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:min-w-[430px]">
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <CircleDollarSign className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Total</p>
            </div>
            <p className="mt-3 text-base font-extrabold">{formatCurrency(invoice.totalAmount)}</p>
            <p className="mt-1 text-sm text-white/78">Tax {formatCurrency(invoice.taxAmount)}</p>
          </div>
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <Landmark className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Settlement</p>
            </div>
            <p className="mt-3 text-base font-extrabold">{formatCurrency(invoice.paidAmount)}</p>
            <p className="mt-1 text-sm text-white/78">
              Outstanding {formatCurrency(outstanding)}
            </p>
          </div>
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <Link2 className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Linked Contract</p>
            </div>
            <p className="mt-3 text-base font-extrabold">{invoice.contractCode}</p>
            <p className="mt-1 text-sm text-white/78">{invoice.clientName}</p>
          </div>
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <FileStack className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Dates</p>
            </div>
            <p className="mt-3 text-sm font-bold">
              {dayjs(invoice.issueDate).format('DD MMM YYYY')}
            </p>
            <p className="mt-1 text-sm text-white/78">
              Due {dayjs(invoice.dueDate).format('DD MMM YYYY')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
