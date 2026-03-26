import { cn } from "@/lib/utils"

const BARS = [
  { h: "h-3", tone: "bg-primary/40" },
  { h: "h-4", tone: "bg-primary/40" },
  { h: "h-5", tone: "bg-primary/40" },
  { h: "h-6", tone: "bg-primary/50" },
  { h: "h-7", tone: "bg-primary/50" },
  { h: "h-8", tone: "bg-primary/50" },
  { h: "h-9", tone: "bg-primary/60" },
  { h: "h-10", tone: "bg-primary/60" },
  { h: "h-9", tone: "bg-primary/60" },
  { h: "h-10", tone: "bg-success" },
  { h: "h-9", tone: "bg-success" },
  { h: "h-8", tone: "bg-success" },
  { h: "h-10", tone: "bg-success" },
  { h: "h-9", tone: "bg-success" },
  { h: "h-8", tone: "bg-success" },
  { h: "h-9", tone: "bg-success" },
] as const

export function AssetHealthTrend() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Asset Health Trend</p>
        <p className="text-xs font-medium text-success">Live</p>
      </div>
      <div className="flex h-12 items-end gap-1">
        {BARS.map((bar, index) => (
          <span
            key={`${index}-${bar.h}`}
            className={cn("w-full rounded-sm", bar.h, bar.tone)}
            aria-hidden
          />
        ))}
      </div>
    </div>
  )
}
