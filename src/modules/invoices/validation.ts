import { z } from 'zod'

import {
  invoicePaymentMethodOptions,
  invoicePriorityOptions,
  invoiceStatusOptions,
} from './constants'

export const invoiceFormSchema = z
  .object({
    contractId: z.string().min(1, 'Contract is required'),
    status: z.enum(invoiceStatusOptions),
    paymentMethod: z.enum(invoicePaymentMethodOptions),
    priority: z.enum(invoicePriorityOptions),
    issueDate: z.string().min(1, 'Issue date is required'),
    dueDate: z.string().min(1, 'Due date is required'),
    totalAmount: z.coerce.number().min(1, 'Total amount is required'),
    taxAmount: z.coerce.number().min(0, 'Tax amount cannot be negative'),
    paidAmount: z.coerce.number().min(0, 'Paid amount cannot be negative'),
    referenceNumber: z.string().min(2, 'Reference number is required'),
    notes: z.string().min(10, 'Notes should provide invoice context'),
    lineItems: z.string().min(5, 'Add at least one line item'),
  })
  .refine((values) => values.dueDate >= values.issueDate, {
    message: 'Due date must be after issue date',
    path: ['dueDate'],
  })
  .refine((values) => values.paidAmount <= values.totalAmount, {
    message: 'Paid amount cannot exceed total amount',
    path: ['paidAmount'],
  })

export type InvoiceFormSchemaInput = z.input<typeof invoiceFormSchema>
export type InvoiceFormSchema = z.output<typeof invoiceFormSchema>
