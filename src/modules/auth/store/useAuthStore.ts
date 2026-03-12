import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthSession } from '../types'

type AuthState = {
  session: AuthSession | null
  setSession: (session: AuthSession) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      setSession: (session) =>
        set({
          session: {
            ...session,
            token: `Bearer ${session.token}`, 
          },
        }),
      logout: () => set({ session: null }),
    }),
    {
      name: 'jzarr-auth-session',
    },
  ),
)

export function selectAuthSession(state: AuthState) {
  return state.session
}

export function selectIsAuthenticated(state: AuthState) {
  return Boolean(state.session)
}