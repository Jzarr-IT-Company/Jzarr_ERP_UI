import { z } from 'zod'

import {
  contractBillingStatusOptions,
  contractPriorityOptions,
  contractStatusOptions,
  contractTypeOptions,
} from './constants'

export const contractFormSchema = z
  .object({
    clientId: z.string().min(1, 'Client is required'),
    contractType: z.enum(contractTypeOptions),
    owner: z.string().min(2, 'Owner is required'),
    status: z.enum(contractStatusOptions),
    billingStatus: z.enum(contractBillingStatusOptions),
    priority: z.enum(contractPriorityOptions),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    totalValue: z.coerce.number().min(1, 'Total value is required'),
    paidAmount: z.coerce.number().min(0, 'Paid amount cannot be negative'),
    description: z.string().min(12, 'Description is required'),
    scopeSummary: z.string().min(12, 'Scope summary is required'),
    deliverables: z.string().min(5, 'Add at least one deliverable'),
  })
  .refine((values) => values.endDate >= values.startDate, {
    message: 'End date must be after start date',
    path: ['endDate'],
  })
  .refine((values) => values.paidAmount <= values.totalValue, {
    message: 'Paid amount cannot exceed total value',
    path: ['paidAmount'],
  })

export type ContractFormSchemaInput = z.input<typeof contractFormSchema>
export type ContractFormSchema = z.output<typeof contractFormSchema>
