import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Star, Zap, Heart, Shield } from "lucide-react"

const badges = [
  {
    icon: Award,
    label: "First Donor",
    description: "Completed first donation",
    earned: true,
  },
  {
    icon: Star,
    label: "Regular Donor",
    description: "5+ donations",
    earned: true,
  },
  {
    icon: Zap,
    label: "Streak Master",
    description: "4 consecutive donations",
    earned: true,
  },
  {
    icon: Heart,
    label: "Life Saver",
    description: "Saved 20+ lives",
    earned: true,
  },
  {
    icon: Shield,
    label: "Elite Donor",
    description: "10+ donations",
    earned: false,
  },
]

export function BadgesCard() {
  return (
    <Card className="border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Donation Badges</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-5 gap-2">
          {badges.map((badge) => (
            <div
              key={badge.label}
              className="group relative flex flex-col items-center gap-1"
              title={`${badge.label}: ${badge.description}`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                  badge.earned
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground/40"
                }`}
              >
                <badge.icon className="h-5 w-5" />
              </div>
              <span
                className={`text-[10px] text-center leading-tight ${
                  badge.earned ? "font-medium text-foreground" : "text-muted-foreground/50"
                }`}
              >
                {badge.label}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          4 of 5 badges earned
        </p>
      </CardContent>
    </Card>
  )
}
