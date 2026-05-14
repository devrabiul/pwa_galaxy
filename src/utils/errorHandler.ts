import axios from 'axios'
import type { ApiError } from '@/types/api.types'

export function normalizeError(err: unknown): ApiError {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as Record<string, unknown> | undefined
    return {
      message:
        (data?.message as string) ||
        (data?.error as string) ||
        err.message ||
        'An unexpected error occurred',
      code: (data?.code as string) || undefined,
      status: err.response?.status,
    }
  }
  if (err instanceof Error) {
    return { message: err.message }
  }
  return { message: 'An unexpected error occurred' }
}

export function getErrorMessage(err: unknown): string {
  return normalizeError(err).message
}
