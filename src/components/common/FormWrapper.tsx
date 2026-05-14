import type { ReactNode } from 'react'
import type { FieldValues, UseFormReturn } from 'react-hook-form'

interface FormWrapperProps<T extends FieldValues> {
  form: UseFormReturn<T>
  onSubmit: (data: T) => void | Promise<void>
  children: ReactNode
  className?: string
}

export function FormWrapper<T extends FieldValues>({
  form,
  onSubmit,
  children,
  className,
}: FormWrapperProps<T>) {
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate className={className}>
      {children}
    </form>
  )
}
