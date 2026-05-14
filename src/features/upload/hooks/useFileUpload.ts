import { useState, useCallback } from 'react'
import { uploadService, validateFile } from '../services/uploadService'
import { useNotificationStore } from '@/store/notificationStore'
import { getErrorMessage } from '@/utils/errorHandler'

interface UploadState {
  preview: string | null
  uploading: boolean
  progress: number
  url: string | null
  error: string | null
}

export function useFileUpload() {
  const notify = useNotificationStore((s) => s.notify)
  const [state, setState] = useState<UploadState>({
    preview: null,
    uploading: false,
    progress: 0,
    url: null,
    error: null,
  })

  const selectFile = useCallback((file: File) => {
    const error = validateFile(file)
    if (error) {
      setState((s) => ({ ...s, error }))
      return false
    }
    const reader = new FileReader()
    reader.onload = (e) => {
      setState((s) => ({ ...s, preview: e.target?.result as string, error: null }))
    }
    reader.readAsDataURL(file)
    return true
  }, [])

  const upload = useCallback(
    async (file: File): Promise<string | null> => {
      const error = validateFile(file)
      if (error) {
        setState((s) => ({ ...s, error }))
        return null
      }
      setState((s) => ({ ...s, uploading: true, progress: 0, error: null }))

      // Simulate progress
      const interval = setInterval(() => {
        setState((s) => ({
          ...s,
          progress: Math.min(s.progress + 20, 80),
        }))
      }, 150)

      try {
        const result = await uploadService.uploadAvatar(file)
        clearInterval(interval)
        setState((s) => ({ ...s, progress: 100, url: result.url, uploading: false }))
        notify('success', 'File uploaded successfully')
        return result.url
      } catch (err) {
        clearInterval(interval)
        const msg = getErrorMessage(err)
        setState((s) => ({ ...s, error: msg, uploading: false, progress: 0 }))
        notify('error', msg)
        return null
      }
    },
    [notify]
  )

  const reset = useCallback(() => {
    setState({ preview: null, uploading: false, progress: 0, url: null, error: null })
  }, [])

  return { ...state, selectFile, upload, reset }
}
