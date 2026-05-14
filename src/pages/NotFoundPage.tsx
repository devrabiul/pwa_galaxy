import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function NotFoundPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="flex flex-col flex-1 items-center justify-center px-6 bg-white dark:bg-[#0c0c0e] safe-top safe-bottom">
      <p className="text-[80px] font-black text-slate-100 dark:text-white/5 leading-none select-none mb-8">
        404
      </p>
      <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
        {t('error.notFound')}
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-10 max-w-xs">
        {t('error.notFoundMessage')}
      </p>

      <div className="w-full max-w-xs space-y-2.5">
        <Link
          to="/"
          className="flex items-center justify-center h-12 w-full rounded-xl bg-primary-600 text-white text-[15px] font-semibold active:scale-95 transition-transform"
        >
          {t('error.goHome')}
        </Link>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center h-12 w-full rounded-xl bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 text-[15px] font-semibold active:scale-95 transition-transform"
        >
          Go back
        </button>
      </div>
    </div>
  )
}
