import { createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router'
import { PlaceholderPublicPage } from './routes/index'
import { ProtectedStubPage } from './routes/protected'
import { DevUiTokensPage } from './routes/dev-ui-tokens'
import { UserManagementLoginRoute } from './routes/usermanagement/login'
import { PlatformHubPage } from './routes/platform'

const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-background text-foreground">
      <Outlet />
    </div>
  ),
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: PlaceholderPublicPage,
})

const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/protected',
  component: ProtectedStubPage,
})

const userManagementLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/usermanagement/login',
  component: UserManagementLoginRoute,
})

const platformRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/platform',
  component: PlatformHubPage,
})

const devUiRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/__dev/ui-tokens',
  component: DevUiTokensPage,
})

const baseChildren = [indexRoute, protectedRoute, userManagementLoginRoute, platformRoute]
const routeTree = rootRoute.addChildren(
  import.meta.env.DEV ? [...baseChildren, devUiRoute] : baseChildren,
)

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
