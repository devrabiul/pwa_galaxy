import type { ReactNode } from 'react'
import { ToastContainer } from '@/features/notification/components/ToastContainer'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import '@/features/i18n/i18n'

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ErrorBoundary>
      <ToastContainer />
      {children}
    </ErrorBoundary>
  )
}
