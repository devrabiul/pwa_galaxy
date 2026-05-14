import { useRef, useEffect, useId, useCallback } from 'react'
// intlTelInputWithUtils bundles phone-number utils synchronously — no async
// loadUtils needed, so getNumber() / setNumber() are always safe to call.
import intlTelInput from 'intl-tel-input/intlTelInputWithUtils'
import type { Iti, SomeOptions } from 'intl-tel-input'
import { cn } from '@/utils/cn'

export interface PhoneInputProps {
  value?: string
  onChange?: (phone: string) => void
  onBlur?: () => void
  label?: string
  error?: string
  initialCountry?: string
  disabled?: boolean
  className?: string
}

export function PhoneInput({
  value,
  onChange,
  onBlur,
  label,
  error,
  initialCountry = 'bd',
  disabled = false,
  className,
}: PhoneInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const itiRef  = useRef<Iti | null>(null)
  const id = useId()

  // ── Init ───────────────────────────────────────────────────────────────
  useEffect(() => {
    const el = inputRef.current
    if (!el) return

    const iti = intlTelInput(el, {
      initialCountry: initialCountry as SomeOptions['initialCountry'],
      separateDialCode: true,
      formatAsYouType: true,
      useFullscreenPopup: false,
      fixDropdownWidth: true,
      countrySearch: true,
      containerClass: 'phone-iti w-full',
      // No loadUtils needed — intlTelInputWithUtils bundles them
    })

    itiRef.current = iti
    if (value) iti.setNumber(value)

    // countrychange fires when the user picks a flag — input onChange
    // does not fire on its own because the <input> value did not change
    const onCountryChange = () => onChange?.(iti.getNumber())
    el.addEventListener('countrychange', onCountryChange)

    return () => {
      el.removeEventListener('countrychange', onCountryChange)
      iti.destroy()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // only on mount — initialCountry is intentionally read once

  // ── Sync external value (e.g. form.reset()) ────────────────────────────
  useEffect(() => {
    const iti = itiRef.current
    if (!iti || value === undefined) return
    if (iti.getNumber() !== value) iti.setNumber(value)
  }, [value])

  // ── Error class on the .iti wrapper ────────────────────────────────────
  useEffect(() => {
    const wrapper = inputRef.current?.closest<HTMLElement>('.phone-iti')
    if (!wrapper) return
    wrapper.classList.toggle('phone-iti--error', Boolean(error))
  }, [error])

  const handleChange = useCallback(() => {
    onChange?.(itiRef.current?.getNumber() ?? '')
  }, [onChange])

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          {label}
        </label>
      )}
      <input
        ref={inputRef}
        id={id}
        type="tel"
        disabled={disabled}
        onChange={handleChange}
        onBlur={onBlur}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
