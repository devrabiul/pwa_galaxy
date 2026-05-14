import { useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate, useNavigation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useUiStore } from '@/store/uiStore'
import { useNotification } from '@/features/notification/hooks/useNotification'
import { NotificationPanel } from '@/features/notification/components/NotificationPanel'
import { cn } from '@/utils/cn'

interface RouteConfig { title: string; showBack: boolean }

const STATIC: Record<string, RouteConfig> = {
  '/dashboard':        { title: 'Home',              showBack: false },
  '/wallet':           { title: 'Wallet',            showBack: false },
  '/cart':             { title: 'Cart',              showBack: false },
  '/orders':           { title: 'Orders',            showBack: false },
  '/search':           { title: 'Search',            showBack: true  },
  '/notifications':    { title: 'Notifications',     showBack: true  },
  '/settings':         { title: 'Settings',          showBack: true  },
  '/profile':          { title: 'Account',           showBack: false },
  '/profile/edit':     { title: 'Edit Profile',      showBack: true  },
  '/change-password':  { title: 'Change Password',   showBack: true  },
  '/help':             { title: 'Help & Support',    showBack: true  },
  '/faq':              { title: 'FAQ',               showBack: true  },
  '/tickets':          { title: 'Support Tickets',   showBack: true  },
  '/about':            { title: 'About',             showBack: true  },
  '/contact':          { title: 'Contact',           showBack: true  },
  '/privacy':          { title: 'Privacy Policy',    showBack: true  },
  '/terms':            { title: 'Terms & Conditions',showBack: true  },
}

function resolveConfig(pathname: string): RouteConfig {
  if (STATIC[pathname]) return STATIC[pathname]
  if (pathname.startsWith('/tickets/')) return { title: 'Ticket Details', showBack: true }
  return { title: 'PWA Galaxy', showBack: true }
}

export function AppHeader() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const navigation = useNavigation()
  const { theme, toggleTheme } = useUiStore()
  const { unreadCount } = useNotification()
  const [notifOpen, setNotifOpen] = useState(false)
  const notifRef = useRef<HTMLDivElement>(null)

  const config = resolveConfig(pathname)
  const isNavigating = navigation.state !== 'idle'

  useEffect(() => {
    if (!notifOpen) return
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [notifOpen])

  useEffect(() => { setNotifOpen(false) }, [pathname])

  return (
    <header className="relative shrink-0 bg-white dark:bg-[#0c0c0e] border-b border-slate-100 dark:border-white/5 safe-top">
      {/* Route-transition bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 overflow-hidden">
        <div className={cn('h-full bg-primary-500 transition-all duration-500 ease-out', isNavigating ? 'w-4/5 opacity-100' : 'w-0 opacity-0')} />
      </div>

      <div className="h-14 flex items-center px-4 gap-2">
        {config.showBack ? (
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 -ml-1 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 active:scale-95 transition-all"
            aria-label="Go back"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        ) : (
          <div className="w-7 h-7 rounded-lg bg-primary-600 flex items-center justify-center shrink-0">
            <img src="/favicon.svg" alt="" className="w-4 h-4" />
          </div>
        )}

        <span className="flex-1 text-[15px] font-semibold text-slate-900 dark:text-white tracking-tight truncate">
          {config.title}
        </span>

        <div className="flex items-center gap-0.5">
          <button
            onClick={toggleTheme}
            aria-label={t('theme.toggle')}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 active:scale-95 transition-all"
          >
            {theme === 'dark' ? (
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            ) : (
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            )}
          </button>

          <div ref={notifRef}>
            <button
              onClick={() => setNotifOpen((o) => !o)}
              aria-label={t('notification.title')}
              className="relative w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 active:scale-95 transition-all"
            >
              <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-red-500" />
              )}
            </button>
          </div>
        </div>
      </div>

      {notifOpen && (
        <div className="absolute top-full left-3 right-3 z-50 mt-1.5">
          <NotificationPanel />
        </div>
      )}
    </header>
  )
}
