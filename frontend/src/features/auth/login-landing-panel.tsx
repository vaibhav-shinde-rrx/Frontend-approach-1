import { Activity, ShieldCheck } from "lucide-react"

import { AssetHealthTrend } from "@/components/shared/login/AssetHealthTrend"
import { Badge } from "@/components/ui/badge"
import { LoginMetricStrip } from "./login-metric-strip"

export function LoginLandingPanel() {
  return (
    <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-primary p-8 text-primary-foreground lg:flex">
      <div className="space-y-6">
        <Badge variant="secondary" className="w-fit">
          Real-time Industrial Monitoring
        </Badge>
        <div className="space-y-3">
          <h1 className="max-w-lg text-4xl font-bold leading-tight text-primary-foreground">
            Intelligent Asset
            <br />
            <span className="text-success">Monitoring & Control</span>
          </h1>
          <p className="max-w-lg text-base text-primary-foreground/80">
            Monitor, analyze, and optimize your industrial assets with AI-powered insights and real-time operations
            visibility.
          </p>
        </div>
        <LoginMetricStrip />
        <AssetHealthTrend />
      </div>
      <div className="flex items-center gap-6 text-sm text-primary-foreground/75">
        <p className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4" />
          Enterprise-grade Security
        </p>
        <p className="flex items-center gap-2">
          <Activity className="h-4 w-4" />
          AI-Powered Analytics
        </p>
      </div>
    </section>
  )
}
