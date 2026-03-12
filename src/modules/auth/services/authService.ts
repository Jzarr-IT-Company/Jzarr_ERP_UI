import { superAdminCredentials, superAdminUser } from '../constants'
import type { AuthSession, LoginCredentials } from '../types'

function delay(ms = 260) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    await delay()

    const isValid =
      credentials.email.trim().toLowerCase() === superAdminCredentials.email &&
      credentials.password === superAdminCredentials.password

    if (!isValid) {
      throw new Error('Invalid email or password')
    }

    return {
      user: superAdminUser,
      token: 'mock-super-admin-token',
      loggedInAt: new Date().toISOString(),
    }
  },
}
