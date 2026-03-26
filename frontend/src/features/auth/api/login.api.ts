import type { AuthErrorDto, LoginRequestDto, LoginResponseDto } from "../login.types"
import { LOGIN_ENDPOINT, type LoginApiResult } from "./login.contract"

function toErrorDto(status: number, payload: unknown): AuthErrorDto {
  if (payload && typeof payload === "object") {
    const obj = payload as Record<string, unknown>
    if (typeof obj.errorCode === "string" && typeof obj.message === "string") {
      return {
        errorCode: obj.errorCode,
        message: obj.message,
        details: typeof obj.details === "object" ? (obj.details as Record<string, unknown>) : undefined,
      }
    }
  }

  return {
    errorCode: status === 403 ? "AUTH_FORBIDDEN" : "AUTH_INVALID_CREDENTIALS",
    message: status === 403 ? "Access is currently unavailable for this account context." : "Invalid email or password.",
  }
}

export async function loginWithEmailPassword(payload: LoginRequestDto): Promise<LoginApiResult> {
  const response = await fetch(LOGIN_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  const data = (await response.json().catch(() => ({}))) as unknown

  if (response.ok) {
    return {
      ok: true,
      status: 200,
      data: data as LoginResponseDto,
    }
  }

  return {
    ok: false,
    status: response.status,
    data: toErrorDto(response.status, data),
  }
}
