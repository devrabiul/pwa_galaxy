import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { forgotPasswordSchema, type ForgotPasswordFormData } from '@/features/auth/schemas/forgotPassword'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { FormWrapper } from '@/components/common/FormWrapper'

export default function ForgotPasswordPage() {
  const { t } = useTranslation()
  const { handleForgotPassword, loading } = useAuth()
  const [sent, setSent] = useState(false)

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })
  const { register, formState: { errors } } = form

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full text-center pt-10 pb-8">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mb-5">
          <svg className="w-7 h-7 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">Check your inbox</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-xs">
          We sent a password reset link. Check your email and follow the instructions.
        </p>
        <Link
          to="/login"
          className="flex items-center justify-center h-12 w-full max-w-xs rounded-xl bg-primary-600 text-white text-[15px] font-semibold active:scale-95 transition-transform"
        >
          {t('auth.backToLogin')}
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-full pt-6 pb-8">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t('auth.forgotPassword')}
        </h1>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          Enter your email and we'll send a reset link.
        </p>
      </div>

      <FormWrapper form={form} onSubmit={async (d) => { const ok = await handleForgotPassword(d.email); if (ok) setSent(true) }} className="space-y-4">
        <Input
          label={t('auth.email')}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email ? t(errors.email.message!) : undefined}
          {...register('email')}
        />
        <Button type="submit" fullWidth loading={loading} className="h-12 rounded-xl text-[15px]">
          {t('auth.sendResetLink')}
        </Button>
      </FormWrapper>

      <p className="mt-auto pt-8 text-center text-sm">
        <Link to="/login" className="font-semibold text-primary-600 dark:text-primary-400">
          ← {t('auth.backToLogin')}
        </Link>
      </p>
    </div>
  )
}
