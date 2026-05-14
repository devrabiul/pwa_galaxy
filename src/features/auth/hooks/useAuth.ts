import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useNotificationStore } from '@/store/notificationStore'
import { authService } from '../services/authService'
import { getErrorMessage } from '@/utils/errorHandler'
import type { LoginCredentials, RegisterCredentials } from '@/types/auth.types'

export function useAuth() {
  const [loading, setLoading] = useState(false)
  const { login, logout: storeLogout, isAuthenticated, user } = useAuthStore()
  const notify = useNotificationStore((s) => s.notify)
  const navigate = useNavigate()

  const handleLogin = async (credentials: LoginCredentials) => {
    setLoading(true)
    try {
      const res = await authService.login(credentials)
      login(res.user, res.token, res.refreshToken)
      notify('success', `Welcome back, ${res.user.name}!`)
      navigate('/dashboard')
    } catch (err) {
      notify('error', getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (payload: RegisterCredentials) => {
    setLoading(true)
    try {
      const res = await authService.register(payload)
      login(res.user, res.token, res.refreshToken)
      notify('success', `Account created! Welcome, ${res.user.name}!`)
      navigate('/dashboard')
    } catch (err) {
      notify('error', getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    setLoading(true)
    try {
      await authService.logout()
    } finally {
      storeLogout()
      notify('info', 'You have been logged out')
      navigate('/login')
      setLoading(false)
    }
  }

  const handleForgotPassword = async (email: string): Promise<boolean> => {
    setLoading(true)
    try {
      const res = await authService.forgotPassword(email)
      notify('success', res.message)
      return true
    } catch (err) {
      notify('error', getErrorMessage(err))
      return false
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async (
    token: string,
    password: string
  ): Promise<boolean> => {
    setLoading(true)
    try {
      const res = await authService.resetPassword(token, password)
      notify('success', res.message)
      navigate('/login')
      return true
    } catch (err) {
      notify('error', getErrorMessage(err))
      return false
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    isAuthenticated,
    user,
    handleLogin,
    handleRegister,
    handleLogout,
    handleForgotPassword,
    handleResetPassword,
  }
}
