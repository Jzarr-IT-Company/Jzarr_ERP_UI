import dayjs from 'dayjs'

import { contractService } from '../../contracts/services/contractService'
import { initialInvoices } from '../mockInvoices'
import type { Invoice, InvoiceFormValues } from '../types'

let invoicesStore = structuredClone(initialInvoices)

function delay(ms = 220) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function clone<T>(value: T): T {
  return structuredClone(value)
}

function makeInvoiceCode(index: number) {
  return `INV-${String(3110 + index).padStart(4, '0')}`
}

function normalizeLineItems(raw: string, totalAmount: number, taxAmount: number) {
  const items = raw
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
  const netAmount = Math.max(totalAmount - taxAmount, 0)
  const evenAmount = items.length > 0 ? Math.round(netAmount / items.length) : 0

  return items.map((title, index) => ({
    id: `line-${Date.now()}-${index}`,
    title,
    amount: evenAmount,
  }))
}

export const invoiceService = {
  async listInvoices() {
    await delay()
    return clone(invoicesStore).sort((a, b) => a.code.localeCompare(b.code)).reverse()
  },

  async getInvoiceById(invoiceId: string) {
    await delay()
    const invoice = invoicesStore.find((item) => item.id === invoiceId)

    if (!invoice) {
      throw new Error('Invoice not found')
    }

    return clone(invoice)
  },

  async createInvoice(values: InvoiceFormValues) {
    await delay()

    const contract = await contractService.getContractById(values.contractId)
    const nextId = String(Date.now())
    const newInvoice: Invoice = {
      id: nextId,
      code: makeInvoiceCode(invoicesStore.length + 1),
      clientId: contract.clientId,
      clientName: contract.clientName,
      contractId: contract.id,
      contractCode: contract.code,
      owner: contract.owner,
      status: values.status,
      paymentMethod: values.paymentMethod,
      priority: values.priority,
      issueDate: values.issueDate,
      dueDate: values.dueDate,
      totalAmount: values.totalAmount,
      taxAmount: values.taxAmount,
      paidAmount: values.paidAmount,
      referenceNumber: values.referenceNumber,
      notes: values.notes,
      lineItems: normalizeLineItems(values.lineItems, values.totalAmount, values.taxAmount),
      activities: [
        {
          id: `inv-act-${nextId}`,
          title: 'Invoice created',
          description: 'Frontend invoice record created and ready for backend synchronization.',
          happenedAt: new Date().toISOString(),
          by: contract.owner,
        },
      ],
    }

    invoicesStore = [newInvoice, ...invoicesStore]
    return clone(newInvoice)
  },

  async updateInvoice(invoiceId: string, values: InvoiceFormValues) {
    await delay()

    const invoiceIndex = invoicesStore.findIndex((item) => item.id === invoiceId)

    if (invoiceIndex === -1) {
      throw new Error('Invoice not found')
    }

    const contract = await contractService.getContractById(values.contractId)
    const current = invoicesStore[invoiceIndex]
    const updatedInvoice: Invoice = {
      ...current,
      clientId: contract.clientId,
      clientName: contract.clientName,
      contractId: contract.id,
      contractCode: contract.code,
      owner: contract.owner,
      status: values.status,
      paymentMethod: values.paymentMethod,
      priority: values.priority,
      issueDate: values.issueDate,
      dueDate: values.dueDate,
      totalAmount: values.totalAmount,
      taxAmount: values.taxAmount,
      paidAmount: values.paidAmount,
      referenceNumber: values.referenceNumber,
      notes: values.notes,
      lineItems: normalizeLineItems(values.lineItems, values.totalAmount, values.taxAmount),
      activities: [
        {
          id: `inv-update-${invoiceId}-${Date.now()}`,
          title: 'Invoice updated',
          description: `Invoice updated on ${dayjs().format('DD MMM YYYY hh:mm A')}.`,
          happenedAt: new Date().toISOString(),
          by: contract.owner,
        },
        ...current.activities,
      ],
    }

    invoicesStore = invoicesStore.map((item) =>
      item.id === invoiceId ? updatedInvoice : item,
    )
    return clone(updatedInvoice)
  },
}
