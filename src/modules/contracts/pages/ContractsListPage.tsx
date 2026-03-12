import { useDeferredValue, useMemo, useState } from 'react'
import { Download, Eye, PencilLine, Plus, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

import { SectionCard } from '../../../components/dashboard/SectionCard'
import { DataTable, type DataTableColumn } from '../../../components/shared/DataTable'
import { PageHeader } from '../../../components/shared/PageHeader'
import { StatusBadge } from '../../../components/shared/StatusBadge'
import { contractStatusOptions } from '../constants'
import { useContractsQuery } from '../hooks/useContractQueries'
import type { Contract } from '../types'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function ContractsListPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | Contract['status']>('All')
  const deferredSearch = useDeferredValue(search)
  const contractsQuery = useContractsQuery()

  const filteredContracts = useMemo(() => {
    const source = contractsQuery.data ?? []
    const normalizedSearch = deferredSearch.trim().toLowerCase()

    return source.filter((contract) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        contract.code.toLowerCase().includes(normalizedSearch) ||
        contract.clientName.toLowerCase().includes(normalizedSearch) ||
        contract.owner.toLowerCase().includes(normalizedSearch) ||
        contract.contractType.toLowerCase().includes(normalizedSearch)

      const matchesStatus =
        statusFilter === 'All' || contract.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [contractsQuery.data, deferredSearch, statusFilter])

  const summary = useMemo(() => {
    const items = contractsQuery.data ?? []
    const outstanding = items.reduce(
      (sum, item) => sum + Math.max(item.totalValue - item.paidAmount, 0),
      0,
    )

    return {
      total: items.length,
      active: items.filter((item) => item.status === 'Active').length,
      pending: items.filter((item) => item.status === 'Pending').length,
      outstanding,
    }
  }, [contractsQuery.data])

  const columns: DataTableColumn<Contract>[] = [
    {
      key: 'code',
      header: 'Contract ID',
      cellClassName: 'font-bold text-slate-900',
      render: (contract) => contract.code,
    },
    {
      key: 'client',
      header: 'Client',
      render: (contract) => (
        <div>
          <p className="font-bold text-slate-900">{contract.clientName}</p>
          <p className="mt-1 text-xs text-slate-500">{contract.contractType}</p>
        </div>
      ),
    },
    {
      key: 'owner',
      header: 'Owner',
      render: (contract) => contract.owner,
    },
    {
      key: 'status',
      header: 'Status',
      render: (contract) => <StatusBadge label={contract.status} />,
    },
    {
      key: 'billing',
      header: 'Billing',
      render: (contract) => <StatusBadge label={contract.billingStatus} />,
    },
    {
      key: 'dates',
      header: 'Timeline',
      render: (contract) => (
        <div>
          <p className="font-semibold text-slate-800">{contract.startDate}</p>
          <p className="mt-1 text-xs text-slate-500">to {contract.endDate}</p>
        </div>
      ),
    },
    {
      key: 'value',
      header: 'Contract Value',
      render: (contract) => formatCurrency(contract.totalValue),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (contract) => (
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/contracts/${contract.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-2 text-xs font-extrabold text-sky-700 transition-colors hover:bg-sky-100"
          >
            <Eye className="h-3.5 w-3.5" />
            View
          </Link>
          <Link
            to={`/contracts/${contract.id}/edit`}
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
        eyebrow="Projects / Contracts"
        title="Contract Register"
        description="This module now has the same real frontend depth as Clients: list, search, filters, create, edit, and detail screens backed by an API-ready service layer."
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                toast.info('Contract export will connect to backend reporting once APIs are ready.')
              }
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Export
            </button>
            <Link
              to="/contracts/new"
              className="flex items-center gap-2 rounded-full bg-[var(--color-brand-600)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)] transition-transform hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" />
              Create Contract
            </Link>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-sky-500/10 to-blue-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Total Contracts</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{summary.total}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-emerald-500/10 to-teal-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Active Contracts</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{summary.active}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-amber-400/12 to-orange-400/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Pending Approval</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{summary.pending}</p>
        </article>
        <article className="erp-soft-panel rounded-[1.25rem] bg-gradient-to-br from-rose-500/10 to-red-500/5 px-5 py-5">
          <p className="text-sm font-bold text-slate-600">Outstanding Exposure</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {formatCurrency(summary.outstanding)}
          </p>
        </article>
      </section>

      <SectionCard title="Projects / Contracts List" tone="brand">
        <div className="space-y-4">
          <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/90 p-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-inner shadow-slate-100">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search contract, client, owner, or type..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </label>

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as 'All' | Contract['status'])
                }
                className="erp-form-select max-w-[220px]"
              >
                <option value="All">All Statuses</option>
                {contractStatusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {contractsQuery.isLoading ? (
            <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-6 py-10 text-center text-sm font-semibold text-slate-500">
              Loading contracts...
            </div>
          ) : null}

          {contractsQuery.isError ? (
            <div className="rounded-[1.25rem] border border-red-200 bg-red-50/80 px-6 py-10 text-center text-sm font-semibold text-red-600">
              Unable to load contract records right now.
            </div>
          ) : null}

          {!contractsQuery.isLoading && !contractsQuery.isError ? (
            <DataTable
              columns={columns}
              rows={filteredContracts}
              getRowId={(contract) => contract.id}
              emptyTitle="No contracts match the current filters"
              emptyDescription="Adjust the search term or filter set, or create a new contract record."
            />
          ) : null}
        </div>
      </SectionCard>
    </div>
  )
}
