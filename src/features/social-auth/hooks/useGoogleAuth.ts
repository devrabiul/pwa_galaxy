import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useNotificationStore } from '@/store/notificationStore'
import type { User } from '@/types/auth.types'

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function useGoogleAuth() {
  const [loading, setLoading] = useState(false)
  const { login } = useAuthStore()
  const notify = useNotificationStore((s) => s.notify)
  const navigate = useNavigate()

  const signInWithGoogle = async () => {
    setLoading(true)
    try {
      // TODO: Replace with real Google OAuth via Firebase Auth or your OAuth provider
      await delay(1000)
      const mockUser: User = {
        id: 'google-' + Date.now(),
        name: 'Google User',
        email: 'google.user@gmail.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=google',
      }
      login(mockUser, `google-mock-token-${Date.now()}`, `google-refresh-${Date.now()}`)
      notify('success', `Welcome, ${mockUser.name}!`)
      navigate('/dashboard')
    } catch {
      notify('error', 'Google sign-in failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return { loading, signInWithGoogle }
}
