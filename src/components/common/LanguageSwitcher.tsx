import { useState, useRef, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/utils/cn'

interface Language {
  code: string
  name: string
  country: string
  countryCode: string
  direction: 'ltr' | 'rtl'
}

const LANGUAGES: Language[] = [
  { code: 'en', name: 'English',  country: 'United States', countryCode: 'us', direction: 'ltr' },
  { code: 'bn', name: 'বাংলা',    country: 'Bangladesh',    countryCode: 'bd', direction: 'ltr' },
  { code: 'ar', name: 'عربي',     country: 'Saudi Arabia',  countryCode: 'sa', direction: 'rtl' },
  { code: 'fr', name: 'Français', country: 'France',        countryCode: 'fr', direction: 'ltr' },
  { code: 'hi', name: 'हिंदी',    country: 'India',         countryCode: 'in', direction: 'ltr' },
]

function flagUrl(countryCode: string) {
  return `https://flagcdn.com/w20/${countryCode}.png`
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const currentLang =
    LANGUAGES.find((l) => i18n.language.startsWith(l.code)) ?? LANGUAGES[0]

  const changeLang = useCallback(
    (lang: Language) => {
      i18n.changeLanguage(lang.code)
      setOpen(false)
    },
    [i18n]
  )

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open])

  return (
    <div ref={ref} className={cn('relative', className)}>

      {/* ── Trigger ─────────────────────────────────────── */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          'flex items-center gap-1.5 h-8 pl-2 pr-2.5 rounded-full',
          'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
          'transition-all active:scale-95',
          open && 'bg-slate-200 dark:bg-slate-700'
        )}
      >
        <img
          src={flagUrl(currentLang.countryCode)}
          alt={currentLang.country}
          width={20}
          className="rounded-sm shrink-0"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        <span className="text-xs font-bold uppercase tracking-wide">
          {currentLang.code}
        </span>
        <svg
          className={cn('w-3 h-3 text-slate-400 transition-transform duration-200', open && 'rotate-180')}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* ── Dropdown panel ──────────────────────────────── */}
      {open && (
        /*
         * NO dir attribute here — the panel inherits the document direction
         * (rtl or ltr) from <html>. This lets `end-0` resolve correctly:
         *   LTR → inset-inline-end:0 = right:0  (opens leftward)
         *   RTL → inset-inline-end:0 = left:0   (opens rightward)
         * Background + shadow stay on this element so rounded corners render correctly.
         */
        <div
          role="listbox"
          className={cn(
            'absolute end-0 top-full mt-2 z-50',
            'w-52 bg-white dark:bg-slate-800',
            'rounded-2xl shadow-2xl overflow-hidden',
            'ring-1 ring-slate-200 dark:ring-slate-700'
          )}
        >
          {/*
           * dir="ltr" is on the CONTENT wrapper only, not the positioned container.
           * This forces a consistent flag→name→badge→checkmark layout regardless
           * of whether the app is in RTL mode.
           */}
          <div dir="ltr">
            <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-700">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Select language
              </p>
            </div>

            <div className="py-1">
              {LANGUAGES.map((lang) => {
                const isActive = i18n.language.startsWith(lang.code)
                return (
                  <button
                    key={lang.code}
                    role="option"
                    aria-selected={isActive}
                    onClick={() => changeLang(lang)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-2.5 text-left',
                      'transition-colors active:scale-[0.98]',
                      isActive
                        ? 'bg-primary-50 dark:bg-primary-950/60'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-700/60'
                    )}
                  >
                    <img
                      src={flagUrl(lang.countryCode)}
                      alt={lang.country}
                      width={24}
                      className="rounded-sm shadow-sm shrink-0 object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        'text-sm font-semibold leading-tight',
                        isActive
                          ? 'text-primary-600 dark:text-primary-400'
                          : 'text-slate-800 dark:text-white'
                      )}>
                        {lang.name}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                        {lang.country}
                      </p>
                    </div>

                    {lang.direction === 'rtl' && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 shrink-0">
                        RTL
                      </span>
                    )}

                    {isActive ? (
                      <svg className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="w-4 shrink-0" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
