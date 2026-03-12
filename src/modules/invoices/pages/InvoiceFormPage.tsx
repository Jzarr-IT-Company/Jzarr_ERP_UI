import dayjs from 'dayjs'
import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, CheckCircle2, Save } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'

import { SectionCard } from '../../../components/dashboard/SectionCard'
import { PageHeader } from '../../../components/shared/PageHeader'
import { useContractsQuery } from '../../contracts/hooks/useContractQueries'
import {
  invoicePaymentMethodOptions,
  invoicePriorityOptions,
  invoiceStatusOptions,
} from '../constants'
import {
  useCreateInvoiceMutation,
  useInvoiceQuery,
  useUpdateInvoiceMutation,
} from '../hooks/useInvoiceQueries'
import {
  invoiceFormSchema,
  type InvoiceFormSchema,
  type InvoiceFormSchemaInput,
} from '../validation'

const defaultValues: InvoiceFormSchemaInput = {
  contractId: '',
  status: 'Draft',
  paymentMethod: 'Bank Transfer',
  priority: 'Medium',
  issueDate: dayjs().format('YYYY-MM-DD'),
  dueDate: dayjs().add(10, 'day').format('YYYY-MM-DD'),
  totalAmount: 0,
  taxAmount: 0,
  paidAmount: 0,
  referenceNumber: '',
  notes: '',
  lineItems: '',
}

type InvoiceFormPageProps = {
  mode: 'create' | 'edit'
}

export default function InvoiceFormPage({
  mode,
}: InvoiceFormPageProps) {
  const navigate = useNavigate()
  const { invoiceId = '' } = useParams()
  const isEditMode = mode === 'edit'
  const invoiceQuery = useInvoiceQuery(invoiceId)
  const contractsQuery = useContractsQuery()
  const createMutation = useCreateInvoiceMutation()
  const updateMutation = useUpdateInvoiceMutation(invoiceId)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InvoiceFormSchemaInput, unknown, InvoiceFormSchema>({
    resolver: zodResolver(invoiceFormSchema),
    defaultValues,
  })

  useEffect(() => {
    if (!isEditMode || !invoiceQuery.data) {
      return
    }

    reset({
      contractId: invoiceQuery.data.contractId,
      status: invoiceQuery.data.status,
      paymentMethod: invoiceQuery.data.paymentMethod,
      priority: invoiceQuery.data.priority,
      issueDate: invoiceQuery.data.issueDate,
      dueDate: invoiceQuery.data.dueDate,
      totalAmount: invoiceQuery.data.totalAmount,
      taxAmount: invoiceQuery.data.taxAmount,
      paidAmount: invoiceQuery.data.paidAmount,
      referenceNumber: invoiceQuery.data.referenceNumber,
      notes: invoiceQuery.data.notes,
      lineItems: invoiceQuery.data.lineItems.map((item) => item.title).join('\n'),
    })
  }, [invoiceQuery.data, isEditMode, reset])

  const onSubmit = async (values: InvoiceFormSchema) => {
    try {
      const savedInvoice = isEditMode
        ? await updateMutation.mutateAsync(values)
        : await createMutation.mutateAsync(values)

      toast.success(
        isEditMode ? 'Invoice updated successfully.' : 'Invoice created successfully.',
      )
      navigate(`/invoices/${savedInvoice.id}`)
    } catch {
      toast.error('Unable to save the invoice right now.')
    }
  }

  if (isEditMode && invoiceQuery.isLoading) {
    return (
      <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-6 py-10 text-center text-sm font-semibold text-slate-500">
        Loading invoice record...
      </div>
    )
  }

  if (isEditMode && invoiceQuery.isError) {
    return (
      <div className="rounded-[1.25rem] border border-red-200 bg-red-50/80 px-6 py-10 text-center text-sm font-semibold text-red-600">
        Unable to load this invoice for editing.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isEditMode ? 'Edit Invoice' : 'New Invoice'}
        title={isEditMode ? 'Update Invoice Record' : 'Create Invoice Record'}
        description="This form is already shaped to match future invoice APIs and billing tables, while staying connected to existing contract records in the frontend."
        actions={
          <Link
            to={isEditMode ? `/invoices/${invoiceId}` : '/invoices'}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        }
      />

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 2xl:grid-cols-[1.7fr_1fr]">
        <SectionCard title="Invoice Information" tone="brand">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="erp-form-label" htmlFor="contractId">
                Linked Contract
              </label>
              <select id="contractId" className="erp-form-select" {...register('contractId')}>
                <option value="">Select a contract</option>
                {(contractsQuery.data ?? []).map((contract) => (
                  <option key={contract.id} value={contract.id}>
                    {contract.code} | {contract.clientName}
                  </option>
                ))}
              </select>
              {errors.contractId ? <p className="erp-form-error">{errors.contractId.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="referenceNumber">
                Reference Number
              </label>
              <input id="referenceNumber" className="erp-form-input" {...register('referenceNumber')} />
              {errors.referenceNumber ? <p className="erp-form-error">{errors.referenceNumber.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="status">
                Invoice Status
              </label>
              <select id="status" className="erp-form-select" {...register('status')}>
                {invoiceStatusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="paymentMethod">
                Payment Method
              </label>
              <select id="paymentMethod" className="erp-form-select" {...register('paymentMethod')}>
                {invoicePaymentMethodOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="priority">
                Priority
              </label>
              <select id="priority" className="erp-form-select" {...register('priority')}>
                {invoicePriorityOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="issueDate">
                Issue Date
              </label>
              <input id="issueDate" type="date" className="erp-form-input" {...register('issueDate')} />
              {errors.issueDate ? <p className="erp-form-error">{errors.issueDate.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="dueDate">
                Due Date
              </label>
              <input id="dueDate" type="date" className="erp-form-input" {...register('dueDate')} />
              {errors.dueDate ? <p className="erp-form-error">{errors.dueDate.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="totalAmount">
                Total Amount
              </label>
              <input id="totalAmount" type="number" className="erp-form-input" {...register('totalAmount')} />
              {errors.totalAmount ? <p className="erp-form-error">{errors.totalAmount.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="taxAmount">
                Tax Amount
              </label>
              <input id="taxAmount" type="number" className="erp-form-input" {...register('taxAmount')} />
              {errors.taxAmount ? <p className="erp-form-error">{errors.taxAmount.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="paidAmount">
                Paid Amount
              </label>
              <input id="paidAmount" type="number" className="erp-form-input" {...register('paidAmount')} />
              {errors.paidAmount ? <p className="erp-form-error">{errors.paidAmount.message}</p> : null}
            </div>

            <div className="md:col-span-2">
              <label className="erp-form-label" htmlFor="notes">
                Invoice Notes
              </label>
              <textarea id="notes" className="erp-form-textarea" {...register('notes')} />
              {errors.notes ? <p className="erp-form-error">{errors.notes.message}</p> : null}
            </div>

            <div className="md:col-span-2">
              <label className="erp-form-label" htmlFor="lineItems">
                Line Items
              </label>
              <textarea
                id="lineItems"
                className="erp-form-textarea"
                placeholder="Enter one line item per line"
                {...register('lineItems')}
              />
              {errors.lineItems ? <p className="erp-form-error">{errors.lineItems.message}</p> : null}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Implementation Notes" tone="neutral">
          <div className="space-y-4">
            <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50/80 px-4 py-4">
              <p className="text-sm font-extrabold text-slate-900">Backend-ready invoice shape</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                This form can later post to invoice master, invoice line items, and payment log
                tables in your Express/MySQL backend without changing page structure.
              </p>
            </div>

            <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50/80 px-4 py-4">
              <p className="text-sm font-extrabold text-slate-900">Next expansion points</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                We can later add PDF preview, tax templates, payment history entries, reminder logs,
                and approval states while preserving this invoice shell.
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
                ? 'Saving Invoice...'
                : isEditMode
                  ? 'Update Invoice'
                  : 'Create Invoice'}
            </button>
          </div>
        </SectionCard>
      </form>
    </div>
  )
}
