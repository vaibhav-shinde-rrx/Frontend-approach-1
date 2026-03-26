import type { AuthErrorDto, LoginRequestDto, LoginResponseDto } from "../login.types"

export const LOGIN_ENDPOINT = "/api/v1/auth/login"
export const DEFAULT_POST_LOGIN_ROUTE = "/platform"

export const LOGIN_ERROR_CODE = {
  invalidCredentials: "AUTH_INVALID_CREDENTIALS",
  forbidden: "AUTH_FORBIDDEN",
} as const

export type LoginErrorCode = (typeof LOGIN_ERROR_CODE)[keyof typeof LOGIN_ERROR_CODE]

export type LoginApiResult =
  | {
      ok: true
      status: 200
      data: LoginResponseDto
    }
  | {
      ok: false
      status: number
      data: AuthErrorDto
    }

export function isLoginRequestDto(payload: unknown): payload is LoginRequestDto {
  if (!payload || typeof payload !== "object") return false
  const candidate = payload as Record<string, unknown>
  return typeof candidate.email === "string" && typeof candidate.password === "string"
}
