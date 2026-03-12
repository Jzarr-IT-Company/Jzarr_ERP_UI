import { useDeferredValue, useMemo, useState } from 'react'
import { Download, Eye, PencilLine, Plus, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

import { SectionCard } from '../../../components/dashboard/SectionCard'
import { DataTable, type DataTableColumn } from '../../../components/shared/DataTable'
import { PageHeader } from '../../../components/shared/PageHeader'
import { StatusBadge } from '../../../components/shared/StatusBadge'
import { clientStatusOptions } from '../constants'
import { useClientsQuery } from '../hooks/useClientQueries'
import type { Client } from '../types'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function ClientsListPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | Client['status']>('All')
  const deferredSearch = useDeferredValue(search)
  const clientsQuery = useClientsQuery()

  const filteredClients = useMemo(() => {
    const source = clientsQuery.data ?? []
    const normalizedSearch = deferredSearch.trim().toLowerCase()

    return source.filter((client) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        client.companyName.toLowerCase().includes(normalizedSearch) ||
        client.primaryContact.toLowerCase().includes(normalizedSearch) ||
        client.code.toLowerCase().includes(normalizedSearch) ||
        client.owner.toLowerCase().includes(normalizedSearch)

      const matchesStatus =
        statusFilter === 'All' || client.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [clientsQuery.data, deferredSearch, statusFilter])

  const clientColumns: DataTableColumn<Client>[] = [
    {
      key: 'code',
      header: 'Client ID',
      cellClassName: 'font-bold text-slate-900',
      render: (client) => client.code,
    },
    {
      key: 'company',
      header: 'Company',
      render: (client) => (
        <div>
          <p className="font-bold text-slate-900">{client.companyName}</p>
          <p className="mt-1 text-xs font-medium text-slate-500">{client.industry}</p>
        </div>
      ),
    },
    {
      key: 'contact',
      header: 'Primary Contact',
      render: (client) => (
        <div>
          <p className="font-semibold text-slate-800">{client.primaryContact}</p>
          <p className="mt-1 text-xs text-slate-500">{client.email}</p>
        </div>
      ),
    },
    {
      key: 'owner',
      header: 'Owner',
      render: (client) => (
        <div>
          <p className="font-semibold text-slate-800">{client.owner}</p>
          <p className="mt-1 text-xs text-slate-500">{client.city}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (client) => <StatusBadge label={client.status} />,
    },
    {
      key: 'contracts',
      header: 'Contracts',
      render: (client) => String(client.totalContracts),
    },
    {
      key: 'balance',
      header: 'Outstanding',
      render: (client) => formatCurrency(client.outstandingBalance),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (client) => (
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/clients/${client.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-2 text-xs font-extrabold text-sky-700 transition-colors hover:bg-sky-100"
          >
            <Eye className="h-3.5 w-3.5" />
            View
          </Link>
          <Link
            to={`/clients/${client.id}/edit`}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-700 transition-colors hover:bg-emerald-100"
          >
            <PencilLine className="h-3.5 w-3.5" />
            Edit
          </Link>
        </div>
      ),
    },
  ]

  const summary = useMemo(() => {
    const allClients = clientsQuery.data ?? []

    return {
      total: allClients.length,
      active: allClients.filter((client) => client.status === 'Active').length,
      pending: allClients.filter((client) => client.status === 'Pending').length,
      outstanding: allClients.reduce(
        (sum, client) => sum + client.outstandingBalance,
        0,
      ),
    }
  }, [clientsQuery.data])

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Client Management"
        title="Clients Directory"
        description="This is the first fully implemented ERP module: list, search, filter, create, edit, and detail views are all structured to be swapped from mock service calls to Express APIs later."
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                toast.info('Client export will be connected once backend reporting endpoints are available.')
              }
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Export
            </button>
            <Link
              to="/clients/new"
              className="flex items-center gap-2 rounded-full bg-[var(--color-brand-600)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)] transition-transform hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" />
              Add Client
            </Link>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-sky-500/10 to-blue-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Total Clients</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{summary.total}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-emerald-500/10 to-teal-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Active Accounts</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{summary.active}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-amber-400/12 to-orange-400/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Pending Accounts</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{summary.pending}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-rose-500/10 to-red-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Outstanding Exposure</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(summary.outstanding)}
          </p>
        </article>
      </section>

      <SectionCard title="Client Register" tone="brand">
        <div className="space-y-4">
          <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/90 p-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-inner shadow-slate-100">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search company, owner, contact or client code..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </label>

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as 'All' | Client['status'])
                }
                className="erp-form-select max-w-[220px]"
              >
                <option value="All">All Statuses</option>
                {clientStatusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {clientsQuery.isLoading ? (
            <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-6 py-10 text-center text-sm font-semibold text-slate-500">
              Loading clients...
            </div>
          ) : null}

          {clientsQuery.isError ? (
            <div className="rounded-[1.25rem] border border-red-200 bg-red-50/80 px-6 py-10 text-center text-sm font-semibold text-red-600">
              Unable to load clients right now.
            </div>
          ) : null}

          {!clientsQuery.isLoading && !clientsQuery.isError ? (
            <DataTable
              columns={clientColumns}
              rows={filteredClients}
              getRowId={(client) => client.id}
              emptyTitle="No clients match the current filters"
              emptyDescription="Change the search term or status filter, or add a new client record."
            />
          ) : null}
        </div>
      </SectionCard>
    </div>
  )
}
