import { z } from 'zod'

import { clientPriorityOptions, clientStatusOptions } from './constants'

export const clientFormSchema = z.object({
  companyName: z.string().min(3, 'Company name is required'),
  primaryContact: z.string().min(3, 'Primary contact is required'),
  designation: z.string().min(2, 'Designation is required'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(8, 'Phone number is required'),
  alternatePhone: z.string().optional(),
  industry: z.string().min(2, 'Industry is required'),
  owner: z.string().min(2, 'Owner is required'),
  status: z.enum(clientStatusOptions),
  priority: z.enum(clientPriorityOptions),
  city: z.string().min(2, 'City is required'),
  country: z.string().min(2, 'Country is required'),
  address: z.string().min(8, 'Address is required'),
  notes: z.string().min(10, 'Notes should provide relationship context'),
})

export type ClientFormSchema = z.infer<typeof clientFormSchema>
