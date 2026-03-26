import { Link } from "@tanstack/react-router"

export function PlatformHubPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Platform Hub</h1>
      <p className="mt-2 text-base text-muted-foreground">Signed-in landing placeholder for module navigation.</p>
      <Link to="/protected" className="mt-4 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline">
        Go to protected stub
      </Link>
    </div>
  )
}
