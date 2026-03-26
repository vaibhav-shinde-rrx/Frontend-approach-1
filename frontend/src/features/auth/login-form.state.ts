import { useMemo, useState } from "react"
import type { LoginFormValues, LoginViewState } from "./login.types"

const LOCKOUT_MINUTES = 15
const MAX_ATTEMPTS = 5

export function useLoginFormState() {
  const [values, setValues] = useState<LoginFormValues>({ email: "", password: "" })
  const [viewState, setViewState] = useState<LoginViewState>({
    status: "idle",
    apiError: null,
    failedAttempts: 0,
    lockoutUntil: null,
  })

  const isLockedOut = useMemo(() => {
    if (!viewState.lockoutUntil) return false
    return Date.now() < viewState.lockoutUntil
  }, [viewState.lockoutUntil])

  const lockoutSecondsRemaining = useMemo(() => {
    if (!viewState.lockoutUntil) return 0
    return Math.max(0, Math.ceil((viewState.lockoutUntil - Date.now()) / 1000))
  }, [viewState.lockoutUntil])

  const setField = (name: keyof LoginFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const markSubmitting = () => {
    setViewState((prev) => ({ ...prev, status: "submitting", apiError: null }))
  }

  const markSuccess = () => {
    setViewState((prev) => ({ ...prev, status: "success", apiError: null }))
  }

  const markFailure = (message: string) => {
    setViewState((prev) => {
      const nextAttempts = prev.failedAttempts + 1
      const lockoutUntil =
        nextAttempts >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MINUTES * 60 * 1000 : prev.lockoutUntil
      return {
        ...prev,
        status: "error",
        apiError: message,
        failedAttempts: nextAttempts,
        lockoutUntil,
      }
    })
  }

  const resetError = () => {
    setViewState((prev) => ({ ...prev, status: prev.status === "error" ? "idle" : prev.status, apiError: null }))
  }

  return {
    values,
    viewState,
    setField,
    markSubmitting,
    markSuccess,
    markFailure,
    resetError,
    isLockedOut,
    lockoutSecondsRemaining,
  }
}
