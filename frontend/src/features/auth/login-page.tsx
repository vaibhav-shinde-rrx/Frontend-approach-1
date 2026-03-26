import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react"
import { type FormEvent, useState } from "react"
import { useNavigate } from "@tanstack/react-router"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { mapAuthErrorToUserMessage } from "./api/error-mapping.contract"
import { loginWithEmailPassword } from "./api/login.api"
import { LoginLandingPanel } from "./login-landing-panel"
import { useLoginFormState } from "./login-form.state"
import { resolvePostLoginRoute } from "./redirect"

export function LoginPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const { values, viewState, setField, markSubmitting, markSuccess, markFailure, resetError, isLockedOut, lockoutSecondsRemaining } =
    useLoginFormState()

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!values.email || !values.password) {
      markFailure("Email and password are required.")
      return
    }
    if (isLockedOut) return

    markSubmitting()
    try {
      const result = await loginWithEmailPassword(values)
      if (!result.ok) {
        markFailure(mapAuthErrorToUserMessage(result.status, result.data))
        return
      }

      sessionStorage.setItem("cmms:access-token", result.data.access_token)
      if (result.data.refresh_token) {
        sessionStorage.setItem("cmms:refresh-token", result.data.refresh_token)
      }
      markSuccess()
      await navigate({ to: resolvePostLoginRoute() })
    } catch {
      markFailure("Unable to sign in right now. Please try again.")
    }
  }

  const lockoutMessage = isLockedOut
    ? `Too many failed attempts. Try again in ${lockoutSecondsRemaining} seconds.`
    : viewState.apiError

  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-[2fr_1fr]">
      <LoginLandingPanel />

      <section className="flex min-h-screen items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-3xl font-bold tracking-tight">Welcome back</CardTitle>
            <p className="text-sm text-muted-foreground">Sign in to your Perceptiv account</p>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={onSubmit}>
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="pl-9"
                    placeholder="Enter your email"
                    value={values.email}
                    onChange={(event) => {
                      resetError()
                      setField("email", event.target.value)
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    className="pl-9 pr-9"
                    placeholder="Enter your password"
                    value={values.password}
                    onChange={(event) => {
                      resetError()
                      setField("password", event.target.value)
                    }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-1 top-0.5"
                    onClick={() => setShowPassword((value) => !value)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {lockoutMessage ? <p className="text-sm text-destructive">{lockoutMessage}</p> : null}

              <Button type="submit" className="w-full" disabled={viewState.status === "submitting" || isLockedOut}>
                {viewState.status === "submitting" ? "Signing in..." : "Sign In"}
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Need access?{" "}
              <a className="font-medium text-primary underline-offset-4 hover:underline" href="mailto:admin@perceptiv.local">
                Contact administrator
              </a>
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
