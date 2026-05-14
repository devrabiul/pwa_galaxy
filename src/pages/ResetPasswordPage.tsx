import { Link, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { resetPasswordSchema, type ResetPasswordFormData } from '@/features/auth/schemas/forgotPassword'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { FormWrapper } from '@/components/common/FormWrapper'

export default function ResetPasswordPage() {
  const { t } = useTranslation()
  const { handleResetPassword, loading } = useAuth()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? 'mock-token'

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  const { register, formState: { errors } } = form

  const onSubmit = async (data: ResetPasswordFormData) => {
    await handleResetPassword(token, data.password)
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-xl ring-1 ring-slate-200 dark:ring-slate-800">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t('auth.resetPassword')}</h1>
        <p className="mt-1 text-sm text-slate-500">Enter your new password below</p>
      </div>

      <FormWrapper form={form} onSubmit={onSubmit} className="space-y-4">
        <Input
          label={t('auth.newPassword')}
          type="password"
          autoComplete="new-password"
          placeholder="Min 8 characters"
          error={errors.password ? t(errors.password.message!) : undefined}
          {...register('password')}
        />
        <Input
          label={t('auth.confirmPassword')}
          type="password"
          autoComplete="new-password"
          placeholder="Repeat new password"
          error={errors.confirmPassword ? t(errors.confirmPassword.message!) : undefined}
          {...register('confirmPassword')}
        />
        <Button type="submit" fullWidth loading={loading}>
          {t('auth.resetPassword')}
        </Button>
      </FormWrapper>

      <p className="mt-6 text-center text-sm text-slate-500">
        <Link to="/login" className="text-primary-600 dark:text-primary-400 hover:underline">
          ← {t('auth.backToLogin')}
        </Link>
      </p>
    </div>
  )
}
