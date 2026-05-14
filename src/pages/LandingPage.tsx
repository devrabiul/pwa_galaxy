import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'
import { useTheme } from '@/hooks/useTheme'

const FEATURES = [
  { label: 'JWT auth with refresh token flow'       },
  { label: 'Role-based protected routes'             },
  { label: 'Firebase FCM push notifications'         },
  { label: 'Multi-language (EN, BN, AR, FR, HI)'    },
  { label: 'File upload with drag & drop'            },
  { label: 'Dark / light mode — persisted'           },
  { label: 'PWA — installable, offline-ready'        },
  { label: 'Zustand state · Axios API layer'         },
]

export default function LandingPage() {
  const { t } = useTranslation()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex flex-col flex-1 bg-white dark:bg-[#0c0c0e] scroll-area">

      {/* ── Top bar ──────────────────────────────── */}
      <div className="flex items-center justify-between px-5 pt-10 pb-2 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary-600 flex items-center justify-center">
            <img src="/favicon.svg" alt="" className="w-4 h-4" />
          </div>
          <span className="text-sm font-semibold text-slate-900 dark:text-white tracking-tight">
            PWA Galaxy
          </span>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 active:scale-95 transition-transform"
          >
            {theme === 'dark' ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Hero ─────────────────────────────────── */}
      <div className="px-5 pt-10 pb-8">
        <span className="inline-block px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 text-[11px] font-semibold uppercase tracking-widest mb-5">
          Open source · v1.0
        </span>
        <h1 className="text-[32px] font-bold text-slate-900 dark:text-white leading-[1.15] tracking-tight mb-4">
          Production-ready<br />
          <span className="text-primary-600 dark:text-primary-400">React PWA</span> template
        </h1>
        <p className="text-[15px] text-slate-500 dark:text-slate-400 leading-relaxed">
          Auth, i18n, push notifications, file upload, and PWA support — all wired up and ready to ship.
        </p>
      </div>

      {/* ── CTAs ─────────────────────────────────── */}
      <div className="px-5 space-y-3">
        {isAuthenticated ? (
          <Link
            to="/dashboard"
            className="flex items-center justify-center h-13 w-full rounded-2xl bg-primary-600 text-white text-[15px] font-semibold active:scale-95 transition-transform"
          >
            Go to Dashboard
          </Link>
        ) : (
          <>
            <Link
              to="/register"
              className="flex items-center justify-center h-13 w-full rounded-2xl bg-primary-600 text-white text-[15px] font-semibold shadow-sm active:scale-95 transition-transform"
            >
              {t('landing.getStarted')}
            </Link>
            <Link
              to="/login"
              className="flex items-center justify-center h-13 w-full rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-white text-[15px] font-semibold active:scale-95 transition-transform"
            >
              {t('auth.login')}
            </Link>
          </>
        )}
        <p className="text-center text-xs text-slate-400 dark:text-slate-600 pt-1">
          Demo — <strong className="font-medium text-slate-500 dark:text-slate-500">admin@demo.com</strong> · any password
        </p>
      </div>

      {/* ── Features list ────────────────────────── */}
      <div className="px-5 pt-10 pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-4">
          {t('landing.features')}
        </p>
        <div className="space-y-0 divide-y divide-slate-50 dark:divide-white/5 -mx-5">
          {FEATURES.map((f) => (
            <div key={f.label} className="flex items-center gap-3 px-5 py-3">
              <svg className="w-4 h-4 text-primary-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              <span className="text-sm text-slate-700 dark:text-slate-300">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto px-5 pb-8 text-center">
        <p className="text-xs text-slate-300 dark:text-slate-700">
          © {new Date().getFullYear()} PWA Galaxy — MIT License
        </p>
      </div>
    </div>
  )
}
