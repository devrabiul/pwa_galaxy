import { Link } from 'react-router-dom'

const LINKS = [
  { label: 'Privacy Policy',     to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms'   },
  { label: 'Contact Us',         to: '/contact' },
  { label: 'Help & Support',     to: '/help'    },
]

const STACK = [
  { label: 'Framework',   value: 'React 19 + Vite 8'   },
  { label: 'Language',    value: 'TypeScript 6'         },
  { label: 'Styling',     value: 'Tailwind CSS v4'      },
  { label: 'State',       value: 'Zustand v5'           },
  { label: 'Auth',        value: 'JWT + Refresh token'  },
  { label: 'PWA',         value: 'Workbox + vite-pwa'   },
  { label: 'i18n',        value: 'react-i18next (5 langs)' },
  { label: 'Push',        value: 'Firebase FCM'         },
  { label: 'License',     value: 'MIT'                  },
]

export default function AboutPage() {
  return (
    <div className="px-4 pt-6 pb-8 space-y-5">

      {/* App identity */}
      <div className="flex flex-col items-center text-center py-4">
        <div className="w-16 h-16 rounded-2xl bg-primary-600 flex items-center justify-center mb-4 shadow-lg shadow-primary-200 dark:shadow-primary-900/30">
          <img src="/favicon.svg" alt="logo" className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">PWA Galaxy</h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Version 1.0.0 · Build react+vite</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed max-w-xs">
          A production-ready React PWA template with auth, i18n, push notifications, file upload, and offline support — built to ship.
        </p>
      </div>

      {/* Tech stack */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
          Tech stack
        </p>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
          {STACK.map((s) => (
            <div key={s.label} className="flex items-center px-4 py-2.5">
              <span className="flex-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</span>
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Links */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
          Legal & support
        </p>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="flex items-center gap-3 px-4 py-3.5 active:bg-slate-50 dark:active:bg-white/5 transition-colors"
            >
              <span className="flex-1 text-sm font-medium text-slate-800 dark:text-white">{l.label}</span>
              <svg className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-slate-300 dark:text-slate-700 pt-2">
        © {new Date().getFullYear()} PWA Galaxy · MIT License
      </p>
    </div>
  )
}
