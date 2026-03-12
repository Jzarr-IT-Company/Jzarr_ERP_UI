import dayjs from 'dayjs'
import { Building2, Mail, MapPin, UserRound } from 'lucide-react'

import { StatusBadge } from '../../../components/shared/StatusBadge'
import type { Client } from '../types'

type ClientProfileHeroProps = {
  client: Client
}

export function ClientProfileHero({
  client,
}: ClientProfileHeroProps) {
  return (
    <section className="erp-panel erp-gradient-brand overflow-hidden border-transparent px-6 py-6 text-white">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/70">
            Client Profile
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h2 className="text-3xl font-extrabold tracking-tight">
              {client.companyName}
            </h2>
            <StatusBadge label={client.status} className="bg-white/16 text-white" />
            <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-white/85">
              {client.code}
            </span>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/82">{client.notes}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:min-w-[420px]">
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <UserRound className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Primary Contact</p>
            </div>
            <p className="mt-3 text-base font-extrabold">{client.primaryContact}</p>
            <p className="mt-1 text-sm text-white/78">{client.designation}</p>
          </div>
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <Building2 className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Relationship Owner</p>
            </div>
            <p className="mt-3 text-base font-extrabold">{client.owner}</p>
            <p className="mt-1 text-sm text-white/78">{client.industry}</p>
          </div>
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <Mail className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Contact Info</p>
            </div>
            <p className="mt-3 text-sm font-bold">{client.email}</p>
            <p className="mt-1 text-sm text-white/78">{client.phone}</p>
          </div>
          <div className="rounded-[1.2rem] bg-white/10 px-4 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-white/72">
              <MapPin className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Last Contact</p>
            </div>
            <p className="mt-3 text-sm font-bold">
              {dayjs(client.lastContact).format('DD MMM YYYY')}
            </p>
            <p className="mt-1 text-sm text-white/78">
              {dayjs(client.lastContact).format('hh:mm A')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
