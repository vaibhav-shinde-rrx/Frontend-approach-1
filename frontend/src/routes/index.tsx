import { Link } from '@tanstack/react-router'

export function PlaceholderPublicPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">CMMS Portal</h1>
      <p className="mt-2 text-base text-muted-foreground">Public entry route for unauthenticated users.</p>
      <div className="mt-4 flex gap-4">
        <Link to="/usermanagement/login" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          Go to User Management login
        </Link>
        <Link to="/protected" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          Go to protected stub
        </Link>
      </div>
    </div>
  )
}
