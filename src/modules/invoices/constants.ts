import type {
  InvoicePaymentMethod,
  InvoicePriority,
  InvoiceStatus,
} from './types'

export const invoiceStatusOptions: InvoiceStatus[] = [
  'Paid',
  'Partial',
  'Unpaid',
  'Overdue',
  'Draft',
]

export const invoicePaymentMethodOptions: InvoicePaymentMethod[] = [
  'Bank Transfer',
  'Cash',
  'Online',
]

export const invoicePriorityOptions: InvoicePriority[] = [
  'High',
  'Medium',
  'Low',
]
