import { useDeferredValue, useMemo, useState } from 'react'
import { Download, Eye, PencilLine, Plus, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

import { SectionCard } from '../../../components/dashboard/SectionCard'
import { DataTable, type DataTableColumn } from '../../../components/shared/DataTable'
import { PageHeader } from '../../../components/shared/PageHeader'
import { StatusBadge } from '../../../components/shared/StatusBadge'
import { invoiceStatusOptions } from '../constants'
import { useInvoicesQuery } from '../hooks/useInvoiceQueries'
import type { Invoice } from '../types'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function InvoicesListPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | Invoice['status']>('All')
  const deferredSearch = useDeferredValue(search)
  const invoicesQuery = useInvoicesQuery()

  const filteredInvoices = useMemo(() => {
    const source = invoicesQuery.data ?? []
    const normalizedSearch = deferredSearch.trim().toLowerCase()

    return source.filter((invoice) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        invoice.code.toLowerCase().includes(normalizedSearch) ||
        invoice.clientName.toLowerCase().includes(normalizedSearch) ||
        invoice.contractCode.toLowerCase().includes(normalizedSearch) ||
        invoice.owner.toLowerCase().includes(normalizedSearch)

      const matchesStatus =
        statusFilter === 'All' || invoice.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [invoicesQuery.data, deferredSearch, statusFilter])

  const summary = useMemo(() => {
    const items = invoicesQuery.data ?? []
    const outstanding = items.reduce(
      (sum, item) => sum + Math.max(item.totalAmount - item.paidAmount, 0),
      0,
    )
    const collected = items.reduce((sum, item) => sum + item.paidAmount, 0)

    return {
      total: items.length,
      paid: items.filter((item) => item.status === 'Paid').length,
      overdue: items.filter((item) => item.status === 'Overdue').length,
      outstanding,
      collected,
    }
  }, [invoicesQuery.data])

  const columns: DataTableColumn<Invoice>[] = [
    {
      key: 'code',
      header: 'Invoice',
      cellClassName: 'font-bold text-slate-900',
      render: (invoice) => invoice.code,
    },
    {
      key: 'client',
      header: 'Client / Contract',
      render: (invoice) => (
        <div>
          <p className="font-bold text-slate-900">{invoice.clientName}</p>
          <p className="mt-1 text-xs text-slate-500">{invoice.contractCode}</p>
        </div>
      ),
    },
    {
      key: 'dates',
      header: 'Issue / Due',
      render: (invoice) => (
        <div>
          <p className="font-semibold text-slate-800">{invoice.issueDate}</p>
          <p className="mt-1 text-xs text-slate-500">Due {invoice.dueDate}</p>
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (invoice) => formatCurrency(invoice.totalAmount),
    },
    {
      key: 'paid',
      header: 'Paid',
      render: (invoice) => formatCurrency(invoice.paidAmount),
    },
    {
      key: 'status',
      header: 'Status',
      render: (invoice) => <StatusBadge label={invoice.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (invoice) => (
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/invoices/${invoice.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-2 text-xs font-extrabold text-sky-700 transition-colors hover:bg-sky-100"
          >
            <Eye className="h-3.5 w-3.5" />
            View
          </Link>
          <Link
            to={`/invoices/${invoice.id}/edit`}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-700 transition-colors hover:bg-emerald-100"
          >
            <PencilLine className="h-3.5 w-3.5" />
            Edit
          </Link>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Invoice Management"
        title="Billing Register"
        description="Invoices are now implemented as a real frontend module with contract linkage, create/edit/detail screens, and a clean data boundary for later backend billing endpoints."
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                toast.info('Invoice export will connect to backend reporting once APIs are ready.')
              }
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Export
            </button>
            <Link
              to="/invoices/new"
              className="flex items-center gap-2 rounded-full bg-[var(--color-brand-600)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)] transition-transform hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" />
              Create Invoice
            </Link>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-sky-500/10 to-blue-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Total Invoices</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{summary.total}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-emerald-500/10 to-teal-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Paid Invoices</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{summary.paid}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-amber-400/12 to-orange-400/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Overdue Invoices</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{summary.overdue}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-rose-500/10 to-red-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Outstanding Amount</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(summary.outstanding)}
          </p>
        </article>
      </section>

      <SectionCard title="Invoices List" tone="brand">
        <div className="space-y-4">
          <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/90 p-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-inner shadow-slate-100">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search invoice, client, contract, or owner..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </label>

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as 'All' | Invoice['status'])
                }
                className="erp-form-select max-w-[220px]"
              >
                <option value="All">All Statuses</option>
                {invoiceStatusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {invoicesQuery.isLoading ? (
            <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-6 py-10 text-center text-sm font-semibold text-slate-500">
              Loading invoices...
            </div>
          ) : null}

          {invoicesQuery.isError ? (
            <div className="rounded-[1.25rem] border border-red-200 bg-red-50/80 px-6 py-10 text-center text-sm font-semibold text-red-600">
              Unable to load invoice records right now.
            </div>
          ) : null}

          {!invoicesQuery.isLoading && !invoicesQuery.isError ? (
            <DataTable
              columns={columns}
              rows={filteredInvoices}
              getRowId={(invoice) => invoice.id}
              emptyTitle="No invoices match the current filters"
              emptyDescription="Adjust the search term or filter set, or create a new invoice record."
            />
          ) : null}
        </div>
      </SectionCard>
    </div>
  )
}
