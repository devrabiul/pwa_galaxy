import type { AuthResponse, LoginCredentials, RegisterCredentials } from '@/types/auth.types'
import type { User } from '@/types/auth.types'
import type { ProfileUpdatePayload, UploadedFile } from '@/types/user.types'

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@demo.com',
    role: 'admin',
    bio: 'Platform administrator',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=admin',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Demo User',
    email: 'user@demo.com',
    role: 'user',
    bio: 'Regular user account',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=user',
    createdAt: '2024-03-15T00:00:00Z',
  },
]

let currentUser: User = MOCK_USERS[0]

export const mockApi = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay(600)
    const user = MOCK_USERS.find((u) => u.email === credentials.email)
    if (!user || credentials.password.length < 6) {
      throw new Error('Invalid email or password')
    }
    currentUser = user
    return {
      token: `mock-jwt-${user.id}-${Date.now()}`,
      refreshToken: `mock-refresh-${user.id}-${Date.now()}`,
      user,
    }
  },

  async register(payload: RegisterCredentials): Promise<AuthResponse> {
    await delay(700)
    const existing = MOCK_USERS.find((u) => u.email === payload.email)
    if (existing) throw new Error('Email already registered')
    const newUser: User = {
      id: String(Date.now()),
      name: payload.name,
      email: payload.email,
      role: 'user',
      avatar: `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(payload.email)}`,
      createdAt: new Date().toISOString(),
    }
    MOCK_USERS.push(newUser)
    currentUser = newUser
    return {
      token: `mock-jwt-${newUser.id}-${Date.now()}`,
      refreshToken: `mock-refresh-${newUser.id}-${Date.now()}`,
      user: newUser,
    }
  },

  async logout(): Promise<void> {
    await delay(200)
  },

  async getProfile(): Promise<User> {
    await delay(400)
    return { ...currentUser }
  },

  async updateProfile(payload: ProfileUpdatePayload): Promise<User> {
    await delay(500)
    currentUser = { ...currentUser, ...payload }
    return { ...currentUser }
  },

  async forgotPassword(email: string): Promise<{ message: string }> {
    await delay(600)
    const user = MOCK_USERS.find((u) => u.email === email)
    if (!user) throw new Error('No account found with this email')
    return { message: 'Reset link sent to your email' }
  },

  async resetPassword(_token: string, _password: string): Promise<{ message: string }> {
    await delay(600)
    return { message: 'Password reset successfully' }
  },

  async uploadFile(file: File): Promise<UploadedFile> {
    await delay(800)
    return {
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      type: file.type,
    }
  },
}
