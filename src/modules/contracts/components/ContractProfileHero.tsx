import dayjs from 'dayjs'
import { CalendarRange, FolderKanban, HandCoins, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'

import { StatusBadge } from '../../../components/shared/StatusBadge'
import type { Contract } from '../types'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

type ContractProfileHeroProps = {
  contract: Contract
}

export function ContractProfileHero({
  contract,
}: ContractProfileHeroProps) {
  const outstanding = Math.max(contract.totalValue - contract.paidAmount, 0)

  return (
    <section className="erp-panel erp-gradient-brand overflow-hidden border-transparent px-6 py-6 text-white">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/70">
            Project / Contract Detail
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h2 className="text-3xl font-extrabold tracking-tight">{contract.code}</h2>
            <StatusBadge label={contract.status} className="bg-white/16 text-white" />
            <StatusBadge label={contract.billingStatus} className="bg-white/10 text-white" />
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/82">
            {contract.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-white/82">
            <span className="rounded-full bg-white/12 px-3 py-1 font-bold">
              {contract.contractType}
            </span>
            <span className="rounded-full bg-white/12 px-3 py-1 font-bold">
              Priority: {contract.priority}
            </span>
            <Link
              to={`/clients/${contract.clientId}`}
              className="rounded-full bg-white/12 px-3 py-1 font-bold transition-colors hover:bg-white/18"
            >
              Client: {contract.clientName}
            </Link>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:min-w-[430px]">
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <UserRound className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Owner</p>
            </div>
            <p className="mt-3 text-base font-extrabold">{contract.owner}</p>
            <p className="mt-1 text-sm text-white/78">{contract.clientName}</p>
          </div>
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <CalendarRange className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Timeline</p>
            </div>
            <p className="mt-3 text-sm font-bold">
              {dayjs(contract.startDate).format('DD MMM YYYY')}
            </p>
            <p className="mt-1 text-sm text-white/78">
              to {dayjs(contract.endDate).format('DD MMM YYYY')}
            </p>
          </div>
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <HandCoins className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Financials</p>
            </div>
            <p className="mt-3 text-sm font-bold">{formatCurrency(contract.totalValue)}</p>
            <p className="mt-1 text-sm text-white/78">
              Outstanding {formatCurrency(outstanding)}
            </p>
          </div>
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <FolderKanban className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Milestones</p>
            </div>
            <p className="mt-3 text-base font-extrabold">{contract.milestones.length}</p>
            <p className="mt-1 text-sm text-white/78">Tracked execution checkpoints</p>
          </div>
        </div>
      </div>
    </section>
  )
}
