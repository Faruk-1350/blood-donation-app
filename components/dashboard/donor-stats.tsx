import { Card, CardContent } from "@/components/ui/card"
import { Droplet, Heart, CalendarCheck, TrendingUp } from "lucide-react"

const stats = [
  {
    label: "Total Donations",
    value: "8",
    icon: Droplet,
    description: "Lifetime donations",
  },
  {
    label: "Lives Saved",
    value: "24",
    icon: Heart,
    description: "Estimated impact",
  },
  {
    label: "Last Donation",
    value: "Jan 15",
    icon: CalendarCheck,
    description: "2 months ago",
  },
  {
    label: "Streak",
    value: "4",
    icon: TrendingUp,
    description: "Consecutive donations",
  },
]

export function DonorStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
