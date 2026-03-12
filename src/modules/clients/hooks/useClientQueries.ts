import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'

import { clientService } from '../services/clientService'
import type { ClientFormValues } from '../types'

export const clientKeys = {
  all: ['clients'] as const,
  detail: (clientId: string) => ['clients', clientId] as const,
}

export function useClientsQuery() {
  return useQuery({
    queryKey: clientKeys.all,
    queryFn: () => clientService.listClients(),
  })
}

export function useClientQuery(clientId: string) {
  return useQuery({
    queryKey: clientKeys.detail(clientId),
    queryFn: () => clientService.getClientById(clientId),
    enabled: Boolean(clientId),
  })
}

export function useCreateClientMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: ClientFormValues) => clientService.createClient(values),
    onSuccess: async (client) => {
      await queryClient.invalidateQueries({ queryKey: clientKeys.all })
      queryClient.setQueryData(clientKeys.detail(client.id), client)
    },
  })
}

export function useUpdateClientMutation(clientId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: ClientFormValues) =>
      clientService.updateClient(clientId, values),
    onSuccess: async (client) => {
      await queryClient.invalidateQueries({ queryKey: clientKeys.all })
      queryClient.setQueryData(clientKeys.detail(clientId), client)
    },
  })
}
