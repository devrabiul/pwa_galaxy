import { mockApi } from '@/services/mockApi'

const ALLOWED_TYPES = ['image/jpeg', 'image/png']
const MAX_SIZE_BYTES = 2 * 1024 * 1024 // 2 MB

export function validateFile(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) return 'validation.invalidFileType'
  if (file.size > MAX_SIZE_BYTES) return 'validation.maxFileSize'
  return null
}

export const uploadService = {
  uploadAvatar: (file: File) => mockApi.uploadFile(file),
}
