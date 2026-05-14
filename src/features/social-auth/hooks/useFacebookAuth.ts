import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useNotificationStore } from '@/store/notificationStore'
import type { User } from '@/types/auth.types'

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function useFacebookAuth() {
  const [loading, setLoading] = useState(false)
  const { login } = useAuthStore()
  const notify = useNotificationStore((s) => s.notify)
  const navigate = useNavigate()

  const signInWithFacebook = async () => {
    setLoading(true)
    try {
      // TODO: Replace with real Facebook OAuth via Firebase Auth or your OAuth provider
      await delay(1000)
      const mockUser: User = {
        id: 'fb-' + Date.now(),
        name: 'Facebook User',
        email: 'fb.user@facebook.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=facebook',
      }
      login(mockUser, `fb-mock-token-${Date.now()}`, `fb-refresh-${Date.now()}`)
      notify('success', `Welcome, ${mockUser.name}!`)
      navigate('/dashboard')
    } catch {
      notify('error', 'Facebook sign-in failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return { loading, signInWithFacebook }
}
