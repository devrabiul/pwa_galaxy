import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslation } from 'react-i18next'
import { profileSchema, type ProfileFormData } from '@/features/user/schemas/profile'
import { useUser } from '@/features/user/hooks/useUser'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { PhoneInput } from '@/components/ui/PhoneInput'
import { FormWrapper } from '@/components/common/FormWrapper'
import { AvatarUploader } from '@/components/common/AvatarUploader'

export default function ProfileUpdatePage() {
  const { t } = useTranslation()
  const { user, loading, updateProfile } = useUser()

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name:  user?.name  ?? '',
      bio:   user?.bio   ?? '',
      phone: user?.phone ?? '',
    },
  })

  useEffect(() => {
    if (user) {
      form.reset({
        name:  user.name,
        bio:   user.bio   ?? '',
        phone: user.phone ?? '',
      })
    }
  }, [user, form])

  const { register, control, formState: { errors } } = form

  const handleAvatarUpload = (url: string) => {
    updateProfile({
      name:   form.getValues('name'),
      bio:    form.getValues('bio'),
      avatar: url,
    })
  }

  return (
    <div className="pb-6">
      {/* Avatar */}
      <div className="flex justify-center py-8 border-b border-slate-100 dark:border-white/5">
        <AvatarUploader currentAvatar={user?.avatar} onUpload={handleAvatarUpload} />
      </div>

      {/* Form */}
      <div className="px-4 pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600 mb-3">
          Personal info
        </p>
        <div className="bg-white dark:bg-white/[0.03] rounded-2xl ring-1 ring-slate-100 dark:ring-white/5 p-4">
          <FormWrapper
            form={form}
            onSubmit={async (d) => { await updateProfile({ ...d, avatar: user?.avatar }) }}
            className="space-y-4"
          >
            <Input
              label={t('auth.name')}
              type="text"
              error={errors.name ? t(errors.name.message!) : undefined}
              {...register('name')}
            />

            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <PhoneInput
                  label="Phone number"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={errors.phone?.message}
                  initialCountry="bd"
                />
              )}
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t('profile.bio')}
              </label>
              <textarea
                rows={3}
                placeholder="Tell us about yourself…"
                className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 px-3 py-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                {...register('bio')}
              />
              {errors.bio && <p className="text-xs text-red-500">{errors.bio.message}</p>}
            </div>

            <Button
              type="submit"
              fullWidth
              loading={loading}
              className="h-12 rounded-xl text-[15px] mt-1"
            >
              {t('profile.saveChanges')}
            </Button>
          </FormWrapper>
        </div>
      </div>
    </div>
  )
}
