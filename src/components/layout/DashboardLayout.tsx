import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AppHeader } from './AppHeader'
import { BottomNav } from './BottomNav'
import { OfflineBanner } from '@/components/common/OfflineBanner'

export function DashboardLayout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <AppHeader />
      <OfflineBanner />
      <main ref={mainRef} className="scroll-area flex-1">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
