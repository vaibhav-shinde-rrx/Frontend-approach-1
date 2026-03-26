import { DEFAULT_POST_LOGIN_ROUTE } from "./api/login.contract"

const RETURN_TO_KEY = "cmms:return-to"

function isSafeInternalPath(path: string): boolean {
  return path.startsWith("/") && !path.startsWith("//") && !path.includes("://")
}

export function setReturnTo(pathname: string): void {
  if (!isSafeInternalPath(pathname)) return
  sessionStorage.setItem(RETURN_TO_KEY, pathname)
}

export function resolvePostLoginRoute(): string {
  const returnTo = sessionStorage.getItem(RETURN_TO_KEY)
  sessionStorage.removeItem(RETURN_TO_KEY)
  if (returnTo && isSafeInternalPath(returnTo)) return returnTo
  return DEFAULT_POST_LOGIN_ROUTE
}
