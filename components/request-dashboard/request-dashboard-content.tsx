"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  HeartPulse,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  Activity,
  Droplet,
  Building2,
  MapPin,
  ArrowRight,
  Users,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const overviewStats = [
  {
    label: "Total Active Requests",
    value: 24,
    change: "+3 today",
    icon: HeartPulse,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    accent: false,
  },
  {
    label: "Critical Requests",
    value: 7,
    change: "Needs immediate action",
    icon: AlertTriangle,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    accent: true,
  },
  {
    label: "Fulfilled Today",
    value: 12,
    change: "+4 from yesterday",
    icon: CheckCircle2,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    accent: false,
  },
  {
    label: "Avg. Response Time",
    value: "2.4h",
    change: "15% faster this week",
    icon: Clock,
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600 dark:text-amber-400",
    accent: false,
  },
]

const recentlyFulfilled = [
  {
    id: "F1",
    patientName: "Michael Brown",
    hospital: "Valley Hospital",
    bloodGroup: "B+",
    units: 3,
    city: "Chicago",
    fulfilledAt: "15 min ago",
    donors: 2,
  },
  {
    id: "F2",
    patientName: "Anna Taylor",
    hospital: "University Medical",
    bloodGroup: "A+",
    units: 2,
    city: "New York",
    fulfilledAt: "1 hour ago",
    donors: 1,
  },
  {
    id: "F3",
    patientName: "Robert Lee",
    hospital: "Children's Hospital",
    bloodGroup: "O-",
    units: 4,
    city: "Houston",
    fulfilledAt: "2 hours ago",
    donors: 3,
  },
  {
    id: "F4",
    patientName: "Jessica Moore",
    hospital: "Regional Medical Center",
    bloodGroup: "AB+",
    units: 1,
    city: "San Francisco",
    fulfilledAt: "3 hours ago",
    donors: 1,
  },
  {
    id: "F5",
    patientName: "Kevin Patel",
    hospital: "Memorial Hospital",
    bloodGroup: "A-",
    units: 2,
    city: "Los Angeles",
    fulfilledAt: "4 hours ago",
    donors: 2,
  },
]

const bloodGroupDemand = [
  { group: "O-", requests: 18, available: 12, demand: "high" },
  { group: "O+", requests: 14, available: 22, demand: "normal" },
  { group: "A+", requests: 11, available: 15, demand: "normal" },
  { group: "A-", requests: 8, available: 5, demand: "high" },
  { group: "B+", requests: 9, available: 10, demand: "normal" },
  { group: "B-", requests: 6, available: 3, demand: "high" },
  { group: "AB+", requests: 5, available: 8, demand: "low" },
  { group: "AB-", requests: 3, available: 2, demand: "normal" },
]

const activeCriticalRequests = [
  {
    id: "C1",
    patientName: "Rahul Sharma",
    hospital: "City General Hospital",
    bloodGroup: "O-",
    units: 4,
    city: "New York",
    postedAt: "12 min ago",
    respondedDonors: 1,
  },
  {
    id: "C2",
    patientName: "Maria Santos",
    hospital: "St. Mary's Medical Center",
    bloodGroup: "AB+",
    units: 2,
    city: "Los Angeles",
    postedAt: "28 min ago",
    respondedDonors: 0,
  },
  {
    id: "C3",
    patientName: "Sofia Rodriguez",
    hospital: "Downtown Medical",
    bloodGroup: "A-",
    units: 1,
    city: "New York",
    postedAt: "45 min ago",
    respondedDonors: 0,
  },
]

export function RequestDashboardContent() {
  return (
    <div className="flex flex-col gap-6">
      {/* Overview Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewStats.map((stat) => (
          <Card
            key={stat.label}
            className={cn(
              "group relative overflow-hidden border-border transition-all hover:shadow-md",
              stat.accent && "border-primary/30 shadow-sm shadow-primary/5"
            )}
          >
            {stat.accent && (
              <div className="absolute left-0 top-0 h-full w-1 bg-primary" />
            )}
            <CardContent className="flex flex-col gap-3 p-5">
              <div className="flex items-center justify-between">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", stat.iconBg)}>
                  <stat.icon className={cn("h-5 w-5", stat.iconColor)} />
                </div>
                {stat.accent && (
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
                  </span>
                )}
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-foreground font-mono">
                  {stat.value}
                </p>
                <p className="text-sm font-medium text-foreground">{stat.label}</p>
                <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3" />
                  {stat.change}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Critical Requests Panel */}
        <div className="lg:col-span-3">
          <Card className="border-primary/20 shadow-sm shadow-primary/5">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-primary" />
                <CardTitle className="text-base font-semibold">Critical Requests</CardTitle>
                <Badge variant="outline" className="border-primary/30 bg-primary/5 text-xs text-primary">
                  {activeCriticalRequests.length} active
                </Badge>
              </div>
              <Button variant="ghost" size="sm" asChild className="gap-1 text-xs text-primary">
                <Link href="/emergency">
                  View All
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 pt-0">
              {activeCriticalRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex items-center gap-4 rounded-lg border border-primary/15 bg-primary/[0.02] p-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                    <span className="text-sm font-bold text-primary font-mono">
                      {req.bloodGroup}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">{req.patientName}</p>
                      <Badge
                        variant="outline"
                        className="animate-pulse border-primary/40 bg-primary/10 text-[10px] font-semibold uppercase text-primary"
                      >
                        Critical
                      </Badge>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        {req.hospital}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {req.city}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {req.postedAt}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <p className="text-lg font-bold text-foreground font-mono">{req.units}</p>
                    <p className="text-[10px] text-muted-foreground">units needed</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" />
                      {req.respondedDonors} responded
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Blood Group Demand */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                <CardTitle className="text-base font-semibold">Blood Group Demand</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 pt-0">
              {bloodGroupDemand.map((bg) => {
                const percentage = Math.min(Math.round((bg.requests / (bg.requests + bg.available)) * 100), 100)
                return (
                  <div key={bg.group} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/5">
                      <span className="text-xs font-bold text-primary font-mono">{bg.group}</span>
                    </div>
                    <div className="flex-1">
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          {bg.requests} requests / {bg.available} available
                        </span>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10px]",
                            bg.demand === "high" && "border-primary/30 text-primary",
                            bg.demand === "normal" && "border-amber-500/30 text-amber-600 dark:text-amber-400",
                            bg.demand === "low" && "border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                          )}
                        >
                          {bg.demand}
                        </Badge>
                      </div>
                      <Progress
                        value={percentage}
                        className="h-1.5"
                      />
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recently Fulfilled */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <CardTitle className="text-base font-semibold">Recently Fulfilled Requests</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Hospital</TableHead>
                <TableHead>Blood Group</TableHead>
                <TableHead className="text-center">Units</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Donors</TableHead>
                <TableHead className="text-right">Fulfilled</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentlyFulfilled.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium text-foreground">
                    {item.patientName}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Building2 className="h-3 w-3 shrink-0" />
                      <span className="truncate">{item.hospital}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="border-primary/30 bg-primary/5 font-mono text-xs font-bold text-primary"
                    >
                      {item.bloodGroup}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center font-mono font-medium text-foreground">
                    {item.units}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {item.city}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-3 w-3" />
                      {item.donors}
                    </div>
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">
                    <div className="flex items-center justify-end gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                      {item.fulfilledAt}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
