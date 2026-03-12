export type ContractStatus =
  | 'Active'
  | 'Pending'
  | 'Review'
  | 'Draft'
  | 'Closed'

export type ContractBillingStatus = 'Paid' | 'Partial' | 'Unpaid'

export type ContractPriority = 'High' | 'Medium' | 'Low'

export type ContractType =
  | 'Annual Retainer'
  | 'Campaign Project'
  | 'Consulting Scope'
  | 'Service Contract'
  | 'Proposal Draft'

export type ContractMilestone = {
  id: string
  title: string
  dueDate: string
  status: 'Complete' | 'Pending' | 'At Risk'
  owner: string
}

export type ContractActivity = {
  id: string
  title: string
  description: string
  happenedAt: string
  by: string
}

export type Contract = {
  id: string
  code: string
  clientId: string
  clientName: string
  contractType: ContractType
  owner: string
  status: ContractStatus
  billingStatus: ContractBillingStatus
  priority: ContractPriority
  startDate: string
  endDate: string
  totalValue: number
  paidAmount: number
  description: string
  scopeSummary: string
  deliverables: string[]
  milestones: ContractMilestone[]
  activities: ContractActivity[]
}

export type ContractFormValues = {
  clientId: string
  contractType: ContractType
  owner: string
  status: ContractStatus
  billingStatus: ContractBillingStatus
  priority: ContractPriority
  startDate: string
  endDate: string
  totalValue: number
  paidAmount: number
  description: string
  scopeSummary: string
  deliverables: string
}
