export type ClientStatus = 'Active' | 'Pending' | 'Review' | 'Draft'

export type ClientPriority = 'High' | 'Medium' | 'Low'

export type ClientDocument = {
  id: string
  name: string
  type: 'Profile' | 'NDA' | 'Contract' | 'Tax' | 'Invoice'
  status: 'Verified' | 'Pending' | 'Draft'
  uploadedAt: string
}

export type ClientTimelineEvent = {
  id: string
  title: string
  description: string
  happenedAt: string
  by: string
}

export type Client = {
  id: string
  code: string
  companyName: string
  primaryContact: string
  designation: string
  email: string
  phone: string
  alternatePhone?: string
  industry: string
  owner: string
  status: ClientStatus
  priority: ClientPriority
  city: string
  country: string
  address: string
  lastContact: string
  totalContracts: number
  totalInvoices: number
  outstandingBalance: number
  notes: string
  documents: ClientDocument[]
  timeline: ClientTimelineEvent[]
}

export type ClientFormValues = {
  companyName: string
  primaryContact: string
  designation: string
  email: string
  phone: string
  alternatePhone?: string
  industry: string
  owner: string
  status: ClientStatus
  priority: ClientPriority
  city: string
  country: string
  address: string
  notes: string
}
