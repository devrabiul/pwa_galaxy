import { useRef, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useFileUpload } from '@/features/upload/hooks/useFileUpload'
import { cn } from '@/utils/cn'

interface AvatarUploaderProps {
  currentAvatar?: string
  onUpload: (url: string) => void
  className?: string
}

export function AvatarUploader({ currentAvatar, onUpload, className }: AvatarUploaderProps) {
  const { t } = useTranslation()
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const { preview, uploading, progress, error, selectFile, upload, reset } = useFileUpload()

  const displaySrc = preview || currentAvatar

  const handleFile = useCallback(
    async (file: File) => {
      const valid = selectFile(file)
      if (!valid) return
      const url = await upload(file)
      if (url) onUpload(url)
    },
    [selectFile, upload, onUpload]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) handleFile(file)
    },
    [handleFile]
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = ''
  }

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'relative w-28 h-28 rounded-full cursor-pointer',
          'border-2 border-dashed transition-colors duration-200',
          'group overflow-hidden',
          isDragging
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-950'
            : 'border-slate-300 dark:border-slate-600 hover:border-primary-400'
        )}
      >
        {displaySrc ? (
          <img
            src={displaySrc}
            alt="Avatar"
            className="w-full h-full object-cover rounded-full"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-800">
            <svg className="w-10 h-10 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>

        {/* Upload progress ring */}
        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full">
            <div className="text-white text-xs font-bold">{progress}%</div>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="hidden"
        onChange={handleChange}
        disabled={uploading}
      />

      <div className="text-center">
        <p className="text-sm font-medium text-primary-600 dark:text-primary-400">
          {t('profile.changePhoto')}
        </p>
        <p className="text-xs text-slate-400 mt-0.5">JPG, PNG · max 2MB</p>
      </div>

      {error && <p className="text-xs text-red-500">{t(error)}</p>}

      {preview && !uploading && (
        <button
          onClick={(e) => { e.stopPropagation(); reset() }}
          className="text-xs text-slate-500 hover:text-red-500 transition-colors"
        >
          Remove
        </button>
      )}
    </div>
  )
}
