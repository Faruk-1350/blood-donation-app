import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, Calendar } from "lucide-react"

export function EligibilityCard() {
  const nextDonationDate = "April 15, 2026"
  const daysUntilEligible = 0
  const isEligible = daysUntilEligible <= 0

  return (
    <Card className="border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">Eligibility Status</CardTitle>
          <Badge
            variant={isEligible ? "default" : "secondary"}
            className={isEligible ? "bg-green-600 text-green-50 hover:bg-green-600/90" : ""}
          >
            {isEligible ? "Eligible" : "Not Eligible"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {isEligible ? (
          <div className="flex items-start gap-3 rounded-lg bg-green-50 p-3 dark:bg-green-950/30">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
            <div>
              <p className="text-sm font-medium text-green-800 dark:text-green-300">
                You are eligible to donate!
              </p>
              <p className="mt-0.5 text-xs text-green-700/70 dark:text-green-400/70">
                Your last donation was more than 56 days ago.
              </p>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Recovery progress</span>
              <span className="font-medium text-foreground">75%</span>
            </div>
            <Progress value={75} className="h-2" />
          </div>
        )}

        <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">Next eligible date</p>
            <p className="text-sm font-medium text-foreground">{nextDonationDate}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
