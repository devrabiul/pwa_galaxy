import { Outlet, Link } from 'react-router-dom'
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher'
import { useTheme } from '@/hooks/useTheme'

export function AuthLayout() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex flex-col flex-1 bg-white dark:bg-[#0c0c0e] overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-10 pb-2 shrink-0">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary-600 flex items-center justify-center">
            <img src="/favicon.svg" alt="" className="w-4 h-4" />
          </div>
          <span className="text-sm font-semibold text-slate-900 dark:text-white tracking-tight">
            PWA Galaxy
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 active:scale-95 transition-transform"
            aria-label="Toggle theme"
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

      {/* Page content — flex col so children can use flex-1 to fill height */}
      <div className="scroll-area flex-1 px-5 flex flex-col">
        <Outlet />
      </div>
    </div>
  )
}
