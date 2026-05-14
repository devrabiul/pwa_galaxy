export interface ProfileUpdatePayload {
  name: string
  bio?: string
  phone?: string
  avatar?: string
}

export interface UploadedFile {
  url: string
  name: string
  size: number
  type: string
}
