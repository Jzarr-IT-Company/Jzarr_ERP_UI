import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { invoiceService } from '../services/invoiceService'
import type { InvoiceFormValues } from '../types'

export const invoiceKeys = {
  all: ['invoices'] as const,
  detail: (invoiceId: string) => ['invoices', invoiceId] as const,
}

export function useInvoicesQuery() {
  return useQuery({
    queryKey: invoiceKeys.all,
    queryFn: () => invoiceService.listInvoices(),
  })
}

export function useInvoiceQuery(invoiceId: string) {
  return useQuery({
    queryKey: invoiceKeys.detail(invoiceId),
    queryFn: () => invoiceService.getInvoiceById(invoiceId),
    enabled: Boolean(invoiceId),
  })
}

export function useCreateInvoiceMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: InvoiceFormValues) => invoiceService.createInvoice(values),
    onSuccess: async (invoice) => {
      await queryClient.invalidateQueries({ queryKey: invoiceKeys.all })
      queryClient.setQueryData(invoiceKeys.detail(invoice.id), invoice)
    },
  })
}

export function useUpdateInvoiceMutation(invoiceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: InvoiceFormValues) =>
      invoiceService.updateInvoice(invoiceId, values),
    onSuccess: async (invoice) => {
      await queryClient.invalidateQueries({ queryKey: invoiceKeys.all })
      queryClient.setQueryData(invoiceKeys.detail(invoiceId), invoice)
    },
  })
}
