export type InvoiceStatus = 'Paid' | 'Partial' | 'Unpaid' | 'Overdue' | 'Draft'

export type InvoicePaymentMethod = 'Bank Transfer' | 'Cash' | 'Online'

export type InvoicePriority = 'High' | 'Medium' | 'Low'

export type InvoiceLineItem = {
  id: string
  title: string
  amount: number
}

export type InvoiceActivity = {
  id: string
  title: string
  description: string
  happenedAt: string
  by: string
}

export type Invoice = {
  id: string
  code: string
  clientId: string
  clientName: string
  contractId: string
  contractCode: string
  owner: string
  status: InvoiceStatus
  paymentMethod: InvoicePaymentMethod
  priority: InvoicePriority
  issueDate: string
  dueDate: string
  totalAmount: number
  taxAmount: number
  paidAmount: number
  referenceNumber: string
  notes: string
  lineItems: InvoiceLineItem[]
  activities: InvoiceActivity[]
}

export type InvoiceFormValues = {
  contractId: string
  status: InvoiceStatus
  paymentMethod: InvoicePaymentMethod
  priority: InvoicePriority
  issueDate: string
  dueDate: string
  totalAmount: number
  taxAmount: number
  paidAmount: number
  referenceNumber: string
  notes: string
  lineItems: string
}
