import type { AuthUser } from './types'

export const superAdminCredentials = {
  email: 'superadmin@jzarr.com',
  password: 'Admin@123',
}

export const superAdminUser: AuthUser = {
  id: 'sa-1',
  name: 'Jzarr Super Admin',
  email: superAdminCredentials.email,
  role: 'Super Admin',
}
