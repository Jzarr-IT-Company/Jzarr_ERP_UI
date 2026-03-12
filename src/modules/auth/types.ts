export type AuthUserRole = 'Super Admin'

export type AuthUser = {
  id: string
  name: string
  email: string
  role: AuthUserRole
}

export type AuthSession = {
  user: AuthUser
  token: string
  loggedInAt: string
}

export type LoginCredentials = {
  email: string
  password: string
}
