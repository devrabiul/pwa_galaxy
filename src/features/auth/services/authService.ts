import { mockApi } from '@/services/mockApi'
import type { LoginCredentials, RegisterCredentials } from '@/types/auth.types'

export const authService = {
  login: (credentials: LoginCredentials) => mockApi.login(credentials),
  register: (payload: RegisterCredentials) => mockApi.register(payload),
  logout: () => mockApi.logout(),
  forgotPassword: (email: string) => mockApi.forgotPassword(email),
  resetPassword: (token: string, password: string) => mockApi.resetPassword(token, password),
  getProfile: () => mockApi.getProfile(),
}
