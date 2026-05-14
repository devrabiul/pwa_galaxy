import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types/auth.types'
import { storage } from '@/utils/storage'

interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (user: User, token: string, refreshToken: string) => void
  logout: () => void
  setUser: (user: User) => void
  setToken: (token: string) => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,

      login: (user, token, refreshToken) => {
        storage.set('token', token)
        storage.set('refreshToken', refreshToken)
        set({ user, token, refreshToken, isAuthenticated: true })
      },

      logout: () => {
        storage.remove('token')
        storage.remove('refreshToken')
        set({ user: null, token: null, refreshToken: null, isAuthenticated: false })
      },

      setUser: (user) => set({ user }),

      setToken: (token) => {
        storage.set('token', token)
        set({ token })
      },

      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'pwa-galaxy-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
