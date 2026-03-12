import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, CheckCircle2, Save } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'

import { SectionCard } from '../../../components/dashboard/SectionCard'
import { PageHeader } from '../../../components/shared/PageHeader'
import { relationshipOwners } from '../../clients/constants'
import { useClientsQuery } from '../../clients/hooks/useClientQueries'
import {
  contractBillingStatusOptions,
  contractPriorityOptions,
  contractStatusOptions,
  contractTypeOptions,
} from '../constants'
import {
  useContractQuery,
  useCreateContractMutation,
  useUpdateContractMutation,
} from '../hooks/useContractQueries'
import {
  contractFormSchema,
  type ContractFormSchema,
  type ContractFormSchemaInput,
} from '../validation'

const defaultValues: ContractFormSchemaInput = {
  clientId: '',
  contractType: 'Proposal Draft',
  owner: relationshipOwners[0],
  status: 'Draft',
  billingStatus: 'Unpaid',
  priority: 'Medium',
  startDate: '',
  endDate: '',
  totalValue: 0,
  paidAmount: 0,
  description: '',
  scopeSummary: '',
  deliverables: '',
}

type ContractFormPageProps = {
  mode: 'create' | 'edit'
}

export default function ContractFormPage({
  mode,
}: ContractFormPageProps) {
  const navigate = useNavigate()
  const { contractId = '' } = useParams()
  const isEditMode = mode === 'edit'
  const contractQuery = useContractQuery(contractId)
  const clientsQuery = useClientsQuery()
  const createMutation = useCreateContractMutation()
  const updateMutation = useUpdateContractMutation(contractId)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContractFormSchemaInput, unknown, ContractFormSchema>({
    resolver: zodResolver(contractFormSchema),
    defaultValues,
  })

  useEffect(() => {
    if (!isEditMode || !contractQuery.data) {
      return
    }

    reset({
      clientId: contractQuery.data.clientId,
      contractType: contractQuery.data.contractType,
      owner: contractQuery.data.owner,
      status: contractQuery.data.status,
      billingStatus: contractQuery.data.billingStatus,
      priority: contractQuery.data.priority,
      startDate: contractQuery.data.startDate,
      endDate: contractQuery.data.endDate,
      totalValue: contractQuery.data.totalValue,
      paidAmount: contractQuery.data.paidAmount,
      description: contractQuery.data.description,
      scopeSummary: contractQuery.data.scopeSummary,
      deliverables: contractQuery.data.deliverables.join('\n'),
    })
  }, [contractQuery.data, isEditMode, reset])

  const onSubmit = async (values: ContractFormSchema) => {
    try {
      const savedContract = isEditMode
        ? await updateMutation.mutateAsync(values)
        : await createMutation.mutateAsync(values)

      toast.success(
        isEditMode ? 'Contract updated successfully.' : 'Contract created successfully.',
      )
      navigate(`/contracts/${savedContract.id}`)
    } catch {
      toast.error('Unable to save the contract right now.')
    }
  }

  if (isEditMode && contractQuery.isLoading) {
    return (
      <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-6 py-10 text-center text-sm font-semibold text-slate-500">
        Loading contract record...
      </div>
    )
  }

  if (isEditMode && contractQuery.isError) {
    return (
      <div className="rounded-[1.25rem] border border-red-200 bg-red-50/80 px-6 py-10 text-center text-sm font-semibold text-red-600">
        Unable to load this contract for editing.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isEditMode ? 'Edit Contract' : 'New Contract'}
        title={isEditMode ? 'Update Contract Record' : 'Create Contract Record'}
        description="This form is already shaped around a clean DTO boundary. Later it can post to your Express controllers and MySQL persistence layer without redesigning the UI."
        actions={
          <Link
            to={isEditMode ? `/contracts/${contractId}` : '/contracts'}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        }
      />

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 2xl:grid-cols-[1.7fr_1fr]">
        <SectionCard title="Contract Information" tone="brand">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="erp-form-label" htmlFor="clientId">
                Client
              </label>
              <select id="clientId" className="erp-form-select" {...register('clientId')}>
                <option value="">Select a client</option>
                {(clientsQuery.data ?? []).map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.companyName}
                  </option>
                ))}
              </select>
              {errors.clientId ? <p className="erp-form-error">{errors.clientId.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="contractType">
                Contract Type
              </label>
              <select id="contractType" className="erp-form-select" {...register('contractType')}>
                {contractTypeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="owner">
                Owner
              </label>
              <select id="owner" className="erp-form-select" {...register('owner')}>
                {relationshipOwners.map((owner) => (
                  <option key={owner} value={owner}>
                    {owner}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="priority">
                Priority
              </label>
              <select id="priority" className="erp-form-select" {...register('priority')}>
                {contractPriorityOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="status">
                Contract Status
              </label>
              <select id="status" className="erp-form-select" {...register('status')}>
                {contractStatusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="billingStatus">
                Billing Status
              </label>
              <select id="billingStatus" className="erp-form-select" {...register('billingStatus')}>
                {contractBillingStatusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="startDate">
                Start Date
              </label>
              <input id="startDate" type="date" className="erp-form-input" {...register('startDate')} />
              {errors.startDate ? <p className="erp-form-error">{errors.startDate.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="endDate">
                End Date
              </label>
              <input id="endDate" type="date" className="erp-form-input" {...register('endDate')} />
              {errors.endDate ? <p className="erp-form-error">{errors.endDate.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="totalValue">
                Total Value
              </label>
              <input id="totalValue" type="number" className="erp-form-input" {...register('totalValue')} />
              {errors.totalValue ? <p className="erp-form-error">{errors.totalValue.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="paidAmount">
                Paid Amount
              </label>
              <input id="paidAmount" type="number" className="erp-form-input" {...register('paidAmount')} />
              {errors.paidAmount ? <p className="erp-form-error">{errors.paidAmount.message}</p> : null}
            </div>

            <div className="md:col-span-2">
              <label className="erp-form-label" htmlFor="description">
                Contract Description
              </label>
              <textarea id="description" className="erp-form-textarea" {...register('description')} />
              {errors.description ? <p className="erp-form-error">{errors.description.message}</p> : null}
            </div>

            <div className="md:col-span-2">
              <label className="erp-form-label" htmlFor="scopeSummary">
                Scope Summary
              </label>
              <textarea id="scopeSummary" className="erp-form-textarea" {...register('scopeSummary')} />
              {errors.scopeSummary ? <p className="erp-form-error">{errors.scopeSummary.message}</p> : null}
            </div>

            <div className="md:col-span-2">
              <label className="erp-form-label" htmlFor="deliverables">
                Deliverables
              </label>
              <textarea
                id="deliverables"
                className="erp-form-textarea"
                placeholder="Enter one deliverable per line"
                {...register('deliverables')}
              />
              {errors.deliverables ? <p className="erp-form-error">{errors.deliverables.message}</p> : null}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Implementation Notes" tone="neutral">
          <div className="space-y-4">
            <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50/80 px-4 py-4">
              <p className="text-sm font-extrabold text-slate-900">Planned backend mapping</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                This form can map directly to contract master data, milestone records, and billing
                relations in your future Node/Express + MySQL design.
              </p>
            </div>

            <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50/80 px-4 py-4">
              <p className="text-sm font-extrabold text-slate-900">Next expansion points</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Later we can split this into tabs for milestones, clauses, invoices, attachments,
                approval history, and linked templates without changing the page shell.
              </p>
            </div>

            <div className="erp-divider" />

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-brand-600)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? <CheckCircle2 className="h-4 w-4" /> : <Save className="h-4 w-4" />}
              {isSubmitting
                ? 'Saving Contract...'
                : isEditMode
                  ? 'Update Contract'
                  : 'Create Contract'}
            </button>
          </div>
        </SectionCard>
      </form>
    </div>
  )
}
