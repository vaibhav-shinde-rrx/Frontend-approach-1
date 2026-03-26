import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const METRICS = [
  { label: "Pressure", value: "42.7 PSI", status: "bg-success" },
  { label: "Temperature", value: "187F", status: "bg-success" },
  { label: "Vibration", value: "0.12 mm/s", status: "bg-warning" },
  { label: "Sensors", value: "231 Online", status: "bg-success" },
] as const

export function LoginMetricStrip() {
  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
      {METRICS.map((metric) => (
        <Card key={metric.label} className="bg-card/10 ring-border">
          <CardContent className="flex items-center justify-between p-2">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{metric.label}</p>
              <p className="text-sm font-semibold text-foreground">{metric.value}</p>
            </div>
            <span className={cn("h-2 w-2 rounded-full", metric.status)} aria-hidden />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
