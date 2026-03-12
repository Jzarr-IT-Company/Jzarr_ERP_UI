import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, CheckCircle2, Save } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'

import { SectionCard } from '../../../components/dashboard/SectionCard'
import { PageHeader } from '../../../components/shared/PageHeader'
import {
  clientPriorityOptions,
  clientStatusOptions,
  relationshipOwners,
} from '../constants'
import {
  useClientQuery,
  useCreateClientMutation,
  useUpdateClientMutation,
} from '../hooks/useClientQueries'
import { clientFormSchema, type ClientFormSchema } from '../validation'

const defaultValues: ClientFormSchema = {
  companyName: '',
  primaryContact: '',
  designation: '',
  email: '',
  phone: '',
  alternatePhone: '',
  industry: '',
  owner: relationshipOwners[0],
  status: 'Draft',
  priority: 'Medium',
  city: '',
  country: 'Pakistan',
  address: '',
  notes: '',
}

type ClientFormPageProps = {
  mode: 'create' | 'edit'
}

export default function ClientFormPage({
  mode,
}: ClientFormPageProps) {
  const navigate = useNavigate()
  const { clientId = '' } = useParams()
  const isEditMode = mode === 'edit'
  const clientQuery = useClientQuery(clientId)
  const createMutation = useCreateClientMutation()
  const updateMutation = useUpdateClientMutation(clientId)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ClientFormSchema>({
    resolver: zodResolver(clientFormSchema),
    defaultValues,
  })

  useEffect(() => {
    if (!isEditMode || !clientQuery.data) {
      return
    }

    reset({
      companyName: clientQuery.data.companyName,
      primaryContact: clientQuery.data.primaryContact,
      designation: clientQuery.data.designation,
      email: clientQuery.data.email,
      phone: clientQuery.data.phone,
      alternatePhone: clientQuery.data.alternatePhone ?? '',
      industry: clientQuery.data.industry,
      owner: clientQuery.data.owner,
      status: clientQuery.data.status,
      priority: clientQuery.data.priority,
      city: clientQuery.data.city,
      country: clientQuery.data.country,
      address: clientQuery.data.address,
      notes: clientQuery.data.notes,
    })
  }, [clientQuery.data, isEditMode, reset])

  const onSubmit = async (values: ClientFormSchema) => {
    try {
      const savedClient = isEditMode
        ? await updateMutation.mutateAsync(values)
        : await createMutation.mutateAsync(values)

      toast.success(
        isEditMode ? 'Client updated successfully.' : 'Client created successfully.',
      )
      navigate(`/clients/${savedClient.id}`)
    } catch {
      toast.error('Unable to save the client right now.')
    }
  }

  if (isEditMode && clientQuery.isLoading) {
    return (
      <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-6 py-10 text-center text-sm font-semibold text-slate-500">
        Loading client record...
      </div>
    )
  }

  if (isEditMode && clientQuery.isError) {
    return (
      <div className="rounded-[1.25rem] border border-red-200 bg-red-50/80 px-6 py-10 text-center text-sm font-semibold text-red-600">
        Unable to load this client for editing.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isEditMode ? 'Edit Client' : 'New Client'}
        title={isEditMode ? 'Update Client Profile' : 'Create Client Profile'}
        description="This form is already structured for backend integration. Later it will submit to your Express validation and MySQL persistence layer with minimal frontend change."
        actions={
          <Link
            to={isEditMode ? `/clients/${clientId}` : '/clients'}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        }
      />

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 2xl:grid-cols-[1.65fr_1fr]">
        <SectionCard title="Client Information" tone="brand">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="erp-form-label" htmlFor="companyName">
                Company Name
              </label>
              <input id="companyName" className="erp-form-input" {...register('companyName')} />
              {errors.companyName ? <p className="erp-form-error">{errors.companyName.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="industry">
                Industry
              </label>
              <input id="industry" className="erp-form-input" {...register('industry')} />
              {errors.industry ? <p className="erp-form-error">{errors.industry.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="primaryContact">
                Primary Contact
              </label>
              <input id="primaryContact" className="erp-form-input" {...register('primaryContact')} />
              {errors.primaryContact ? <p className="erp-form-error">{errors.primaryContact.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="designation">
                Designation
              </label>
              <input id="designation" className="erp-form-input" {...register('designation')} />
              {errors.designation ? <p className="erp-form-error">{errors.designation.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="email">
                Email Address
              </label>
              <input id="email" type="email" className="erp-form-input" {...register('email')} />
              {errors.email ? <p className="erp-form-error">{errors.email.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="phone">
                Phone Number
              </label>
              <input id="phone" className="erp-form-input" {...register('phone')} />
              {errors.phone ? <p className="erp-form-error">{errors.phone.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="alternatePhone">
                Alternate Phone
              </label>
              <input id="alternatePhone" className="erp-form-input" {...register('alternatePhone')} />
            </div>

            <div>
              <label className="erp-form-label" htmlFor="owner">
                Relationship Owner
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
              <label className="erp-form-label" htmlFor="status">
                Account Status
              </label>
              <select id="status" className="erp-form-select" {...register('status')}>
                {clientStatusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="priority">
                Priority
              </label>
              <select id="priority" className="erp-form-select" {...register('priority')}>
                {clientPriorityOptions.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="erp-form-label" htmlFor="city">
                City
              </label>
              <input id="city" className="erp-form-input" {...register('city')} />
              {errors.city ? <p className="erp-form-error">{errors.city.message}</p> : null}
            </div>

            <div>
              <label className="erp-form-label" htmlFor="country">
                Country
              </label>
              <input id="country" className="erp-form-input" {...register('country')} />
              {errors.country ? <p className="erp-form-error">{errors.country.message}</p> : null}
            </div>

            <div className="md:col-span-2">
              <label className="erp-form-label" htmlFor="address">
                Address
              </label>
              <input id="address" className="erp-form-input" {...register('address')} />
              {errors.address ? <p className="erp-form-error">{errors.address.message}</p> : null}
            </div>

            <div className="md:col-span-2">
              <label className="erp-form-label" htmlFor="notes">
                Relationship Notes
              </label>
              <textarea id="notes" className="erp-form-textarea" {...register('notes')} />
              {errors.notes ? <p className="erp-form-error">{errors.notes.message}</p> : null}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Implementation Notes" tone="neutral">
          <div className="space-y-4">
            <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50/80 px-4 py-4">
              <p className="text-sm font-extrabold text-slate-900">API-ready form contract</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Form validation already runs through Zod. Later this payload can map directly to
                your Express request DTO and MySQL model layer.
              </p>
            </div>

            <div className="rounded-[1.2rem] border border-slate-200 bg-slate-50/80 px-4 py-4">
              <p className="text-sm font-extrabold text-slate-900">Next backend fields</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                When APIs are ready we can add client UUIDs, createdBy, updatedBy, attachments,
                notes history, and server-side validation messages without changing the form layout.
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
                ? 'Saving Client...'
                : isEditMode
                  ? 'Update Client'
                  : 'Create Client'}
            </button>
          </div>
        </SectionCard>
      </form>
    </div>
  )
}
