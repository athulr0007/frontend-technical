export interface User {
  id: string
  email: string
  name: string
}

export interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
  verifying: boolean
  error: string | null
}
