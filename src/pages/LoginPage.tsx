import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { loginSchema, type LoginFormData } from '@/features/auth/schemas/login'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { FormWrapper } from '@/components/common/FormWrapper'
import { SocialLoginButtons } from '@/features/social-auth/components/SocialLoginButtons'

export default function LoginPage() {
  const { t } = useTranslation()
  const { handleLogin, loading } = useAuth()

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })
  const { register, formState: { errors } } = form

  return (
    <div className="flex-1 flex flex-col justify-center py-5">

      <div className="mb-4">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t('auth.login')}
        </h1>
      </div>

      <FormWrapper form={form} onSubmit={handleLogin} className="space-y-3">
        <Input
          label={t('auth.email')}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email ? t(errors.email.message!) : undefined}
          className="h-9"
          {...register('email')}
        />

        <div className="space-y-1">
          <Input
            label={t('auth.password')}
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            error={errors.password ? t(errors.password.message!) : undefined}
            className="h-9"
            {...register('password')}
          />
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-primary-600 dark:text-primary-400"
            >
              {t('auth.forgotPassword')}?
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          fullWidth
          loading={loading}
          className="h-10 rounded-xl text-sm !mt-3"
        >
          {t('auth.signIn')}
        </Button>
      </FormWrapper>

      <div className="mt-3">
        <SocialLoginButtons />
      </div>

      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        {t('auth.noAccount')}{' '}
        <Link to="/register" className="font-semibold text-primary-600 dark:text-primary-400">
          {t('auth.signUp')}
        </Link>
      </p>
    </div>
  )
}
