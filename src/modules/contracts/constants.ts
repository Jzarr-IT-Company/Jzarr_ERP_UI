import type {
  ContractBillingStatus,
  ContractPriority,
  ContractStatus,
  ContractType,
} from './types'

export const contractStatusOptions: ContractStatus[] = [
  'Active',
  'Pending',
  'Review',
  'Draft',
  'Closed',
]

export const contractBillingStatusOptions: ContractBillingStatus[] = [
  'Paid',
  'Partial',
  'Unpaid',
]

export const contractPriorityOptions: ContractPriority[] = [
  'High',
  'Medium',
  'Low',
]

export const contractTypeOptions: ContractType[] = [
  'Annual Retainer',
  'Campaign Project',
  'Consulting Scope',
  'Service Contract',
  'Proposal Draft',
]
