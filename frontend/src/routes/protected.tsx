import { Link } from '@tanstack/react-router'
import { useEffect } from "react"
import { useNavigate } from "@tanstack/react-router"
import { setReturnTo } from "@/features/auth/redirect"

export function ProtectedStubPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const token = sessionStorage.getItem("cmms:access-token")
    if (!token) {
      setReturnTo("/protected")
      void navigate({ to: "/usermanagement/login" })
    }
  }, [navigate])

  return (
    <div className="p-8">
      <p className="text-lg font-medium text-foreground">Protected area – authentication in Phase 3</p>
      <Link
        to="/"
        className="mt-4 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        Back to home
      </Link>
    </div>
  )
}
