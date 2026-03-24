import { Card, CardContent } from "@/components/ui/card"
import { Droplet, CheckCircle2, Clock, Building2 } from "lucide-react"

const stats = [
  { label: "Total Donations", value: "8", icon: Droplet },
  { label: "Completed", value: "7", icon: CheckCircle2 },
  { label: "Pending", value: "1", icon: Clock },
  { label: "Hospitals", value: "4", icon: Building2 },
]

export function HistoryStats() {
  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <stat.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-foreground font-mono">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
