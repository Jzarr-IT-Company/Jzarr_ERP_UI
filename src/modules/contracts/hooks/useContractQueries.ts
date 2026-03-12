import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { contractService } from '../services/contractService'
import type { ContractFormValues } from '../types'

export const contractKeys = {
  all: ['contracts'] as const,
  detail: (contractId: string) => ['contracts', contractId] as const,
}

export function useContractsQuery() {
  return useQuery({
    queryKey: contractKeys.all,
    queryFn: () => contractService.listContracts(),
  })
}

export function useContractQuery(contractId: string) {
  return useQuery({
    queryKey: contractKeys.detail(contractId),
    queryFn: () => contractService.getContractById(contractId),
    enabled: Boolean(contractId),
  })
}

export function useCreateContractMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: ContractFormValues) => contractService.createContract(values),
    onSuccess: async (contract) => {
      await queryClient.invalidateQueries({ queryKey: contractKeys.all })
      queryClient.setQueryData(contractKeys.detail(contract.id), contract)
    },
  })
}

export function useUpdateContractMutation(contractId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: ContractFormValues) =>
      contractService.updateContract(contractId, values),
    onSuccess: async (contract) => {
      await queryClient.invalidateQueries({ queryKey: contractKeys.all })
      queryClient.setQueryData(contractKeys.detail(contractId), contract)
    },
  })
}
