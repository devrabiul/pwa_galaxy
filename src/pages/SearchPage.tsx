import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { cn } from '@/utils/cn'

const QUICK_LINKS = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    desc: 'Overview & stats',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
      </svg>
    ),
    accent: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400',
  },
  {
    to: '/profile',
    label: 'My Profile',
    desc: 'Account & settings',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    accent: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400',
  },
  {
    to: '/notifications',
    label: 'Notifications',
    desc: 'Alerts & updates',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
      </svg>
    ),
    accent: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  },
  {
    to: '/settings',
    label: 'Settings',
    desc: 'Preferences & theme',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    accent: 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-400',
  },
]

const INITIAL_RECENT = ['Dashboard analytics', 'Profile settings', 'Push notifications']

export default function SearchPage() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [recent, setRecent] = useState(INITIAL_RECENT)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  const filtered = QUICK_LINKS.filter(
    (l) =>
      query.length > 0 &&
      (l.label.toLowerCase().includes(query.toLowerCase()) ||
        l.desc.toLowerCase().includes(query.toLowerCase()))
  )

  const removeRecent = (item: string) =>
    setRecent((prev) => prev.filter((r) => r !== item))

  return (
    <div className="px-4 pt-4 pb-6 space-y-5">
      {/* Search input */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </span>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('common.search') + '…'}
          className="w-full h-11 pl-9 pr-4 rounded-xl border border-slate-200 dark:border-white/8 bg-white dark:bg-white/[0.03] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Live results */}
      {query.length > 0 && (
        <section>
          {filtered.length > 0 ? (
            <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
              {filtered.map((item) => (
                <Link key={item.to} to={item.to} className="flex items-center gap-3 px-4 py-3.5 active:bg-slate-50 dark:active:bg-white/5">
                  <span className={cn('w-8 h-8 rounded-xl flex items-center justify-center shrink-0', item.accent)}>
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-white">{item.label}</p>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </div>
                  <svg className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 ml-auto" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 dark:text-slate-600 text-center py-8">
              No results for "<span className="font-medium">{query}</span>"
            </p>
          )}
        </section>
      )}

      {/* Recent searches */}
      {query.length === 0 && recent.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">
              Recent
            </p>
            <button
              onClick={() => setRecent([])}
              className="text-xs text-slate-400 dark:text-slate-600 font-medium"
            >
              Clear all
            </button>
          </div>
          <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 divide-y divide-slate-50 dark:divide-white/5 overflow-hidden">
            {recent.map((item) => (
              <div key={item} className="flex items-center gap-3 px-4 py-3">
                <svg className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span
                  className="flex-1 text-sm text-slate-700 dark:text-slate-300 cursor-pointer"
                  onClick={() => setQuery(item)}
                >
                  {item}
                </span>
                <button
                  onClick={() => removeRecent(item)}
                  className="text-slate-300 dark:text-slate-700 hover:text-slate-500"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quick access */}
      {query.length === 0 && (
        <section>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
            Quick access
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center gap-2.5 p-3.5 bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 active:scale-95 transition-transform"
              >
                <span className={cn('w-8 h-8 rounded-xl flex items-center justify-center shrink-0', item.accent)}>
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{item.label}</p>
                  <p className="text-[11px] text-slate-400 truncate">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
