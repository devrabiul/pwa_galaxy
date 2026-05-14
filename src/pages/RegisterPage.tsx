import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { registerSchema, type RegisterFormData } from '@/features/auth/schemas/register'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { FormWrapper } from '@/components/common/FormWrapper'
import { SocialLoginButtons } from '@/features/social-auth/components/SocialLoginButtons'

export default function RegisterPage() {
  const { t } = useTranslation()
  const { handleRegister, loading } = useAuth()

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  })
  const { register, formState: { errors } } = form

  return (
    <div className="flex-1 flex flex-col justify-center py-5">

      <div className="mb-4">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t('auth.register')}
        </h1>
      </div>

      <FormWrapper form={form} onSubmit={handleRegister} className="space-y-3">
        <Input
          label={t('auth.name')}
          type="text"
          autoComplete="name"
          placeholder="John Doe"
          error={errors.name ? t(errors.name.message!) : undefined}
          className="h-9"
          {...register('name')}
        />
        <Input
          label={t('auth.email')}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email ? t(errors.email.message!) : undefined}
          className="h-9"
          {...register('email')}
        />
        <Input
          label={t('auth.password')}
          type="password"
          autoComplete="new-password"
          placeholder="Min. 8 characters"
          error={errors.password ? t(errors.password.message!) : undefined}
          className="h-9"
          {...register('password')}
        />
        <Input
          label={t('auth.confirmPassword')}
          type="password"
          autoComplete="new-password"
          placeholder="Repeat password"
          error={errors.confirmPassword ? t(errors.confirmPassword.message!) : undefined}
          className="h-9"
          {...register('confirmPassword')}
        />

        <Button
          type="submit"
          fullWidth
          loading={loading}
          className="h-10 rounded-xl text-sm !mt-3"
        >
          {t('auth.signUp')}
        </Button>
      </FormWrapper>

      <div className="mt-3">
        <SocialLoginButtons />
      </div>

      <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
        {t('auth.hasAccount')}{' '}
        <Link to="/login" className="font-semibold text-primary-600 dark:text-primary-400">
          {t('auth.signIn')}
        </Link>
      </p>
    </div>
  )
}
