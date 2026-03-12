import dayjs from 'dayjs'
import { FileText } from 'lucide-react'

import { EmptyState } from '../../../components/shared/EmptyState'
import { StatusBadge } from '../../../components/shared/StatusBadge'
import type { ClientDocument } from '../types'

type ClientDocumentsListProps = {
  documents: ClientDocument[]
}

export function ClientDocumentsList({
  documents,
}: ClientDocumentsListProps) {
  if (documents.length === 0) {
    return (
      <EmptyState
        title="No documents yet"
        description="Client files will appear here after profile onboarding, contract uploads, or invoice attachment flows."
      />
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {documents.map((document) => (
        <article
          key={document.id}
          className="erp-soft-panel rounded-[1.2rem] px-4 py-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900">{document.name}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {document.type}
                </p>
              </div>
            </div>
            <StatusBadge label={document.status} />
          </div>
          <p className="mt-4 text-xs font-semibold text-slate-500">
            Uploaded on {dayjs(document.uploadedAt).format('DD MMM YYYY hh:mm A')}
          </p>
        </article>
      ))}
    </div>
  )
}
