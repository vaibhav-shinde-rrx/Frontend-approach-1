import type { AuthErrorDto } from "../login.types"

export function mapAuthErrorToUserMessage(status: number, payload: AuthErrorDto): string {
  if (status === 403) {
    return "Access is currently unavailable for your tenant context."
  }

  if (payload.errorCode === "AUTH_INVALID_CREDENTIALS") {
    return "Invalid email or password."
  }

  return "Unable to sign in right now. Please try again."
}
