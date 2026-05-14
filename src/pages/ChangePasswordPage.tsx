import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { changePasswordSchema, type ChangePasswordFormData } from '@/features/auth/schemas/changePassword'
import { useNotificationStore } from '@/store/notificationStore'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { FormWrapper } from '@/components/common/FormWrapper'

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default function ChangePasswordPage() {
  const { t } = useTranslation()
  const notify = useNotificationStore((s) => s.notify)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const form = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  })
  const { register, formState: { errors }, reset } = form

  const onSubmit = async (_data: ChangePasswordFormData) => {
    setLoading(true)
    await delay(700)
    setLoading(false)
    setDone(true)
    reset()
    notify('success', 'Password updated successfully')
  }

  return (
    <div className="px-4 pt-6 pb-8">
      {done && (
        <div className="flex items-center gap-3 mb-5 p-3.5 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl ring-1 ring-emerald-200 dark:ring-emerald-500/20">
          <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Password updated successfully.</p>
        </div>
      )}

      <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-3">
        Update password
      </p>

      <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 p-4">
        <FormWrapper form={form} onSubmit={onSubmit} className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter current password"
            error={errors.currentPassword ? t(errors.currentPassword.message!) : undefined}
            {...register('currentPassword')}
          />
          <Input
            label="New Password"
            type="password"
            autoComplete="new-password"
            placeholder="Min. 8 characters"
            error={errors.newPassword ? t(errors.newPassword.message!) : undefined}
            {...register('newPassword')}
          />
          <Input
            label="Confirm New Password"
            type="password"
            autoComplete="new-password"
            placeholder="Repeat new password"
            error={errors.confirmPassword ? t(errors.confirmPassword.message!) : undefined}
            {...register('confirmPassword')}
          />
          <Button type="submit" fullWidth loading={loading} className="h-12 rounded-xl text-[15px] mt-1">
            Update Password
          </Button>
        </FormWrapper>
      </div>

      <div className="mt-4 px-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-2">
          Requirements
        </p>
        {[
          'At least 8 characters',
          'Must differ from your current password',
          'Both new password fields must match',
        ].map((req) => (
          <div key={req} className="flex items-center gap-2 py-1">
            <svg className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <span className="text-xs text-slate-500 dark:text-slate-400">{req}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
