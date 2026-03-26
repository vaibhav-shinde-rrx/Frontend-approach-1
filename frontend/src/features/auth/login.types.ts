export type AuthTokenType = "bearer" | "Bearer"

export interface LoginRequestDto {
  email: string
  password: string
}

export interface LoginResponseDto {
  access_token: string
  token_type: AuthTokenType
  expires_in: number
  refresh_token?: string
}

export interface AuthErrorDto {
  errorCode: string
  message: string
  details?: Record<string, unknown>
}

export type LoginStatus = "idle" | "submitting" | "success" | "error"

export interface LoginFormValues {
  email: string
  password: string
}

export interface LoginViewState {
  status: LoginStatus
  apiError: string | null
  failedAttempts: number
  lockoutUntil: number | null
}
