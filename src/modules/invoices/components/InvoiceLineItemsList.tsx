import { ReceiptText } from 'lucide-react'

import { EmptyState } from '../../../components/shared/EmptyState'
import type { InvoiceLineItem } from '../types'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

type InvoiceLineItemsListProps = {
  items: InvoiceLineItem[]
}

export function InvoiceLineItemsList({
  items,
}: InvoiceLineItemsListProps) {
  if (items.length === 0) {
    return (
      <EmptyState
        title="No line items yet"
        description="Invoice items will appear here once billing records are attached."
      />
    )
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article key={item.id} className="erp-soft-panel rounded-[1.2rem] px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                <ReceiptText className="h-5 w-5" />
              </div>
              <p className="text-sm font-extrabold text-slate-900">{item.title}</p>
            </div>
            <p className="text-sm font-extrabold text-slate-900">
              {formatCurrency(item.amount)}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
