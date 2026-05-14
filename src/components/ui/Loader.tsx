import { cn } from '@/utils/cn'

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg'
  fullscreen?: boolean
  className?: string
}

const sizeClasses = {
  sm: 'w-4 h-4 border-2',
  md: 'w-8 h-8 border-3',
  lg: 'w-12 h-12 border-4',
}

export function Loader({ size = 'md', fullscreen = false, className }: LoaderProps) {
  const spinner = (
    <div
      className={cn(
        'rounded-full border-slate-200 border-t-primary-600 animate-spin',
        sizeClasses[size],
        className
      )}
    />
  )

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        {spinner}
      </div>
    )
  }

  return spinner
}
