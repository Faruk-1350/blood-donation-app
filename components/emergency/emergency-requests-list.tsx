"use client"

import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  Droplet,
  MapPin,
  Building2,
  Phone,
  Clock,
  AlertTriangle,
  Filter,
  RotateCcw,
  HeartPulse,
  Hand,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface BloodRequest {
  id: string
  patientName: string
  hospitalName: string
  bloodGroup: string
  unitsNeeded: number
  unitsFulfilled: number
  urgency: "normal" | "urgent" | "critical"
  city: string
  contactNumber: string
  postedAt: string
  status: "active" | "partially_fulfilled" | "fulfilled"
}

const requests: BloodRequest[] = [
  {
    id: "1",
    patientName: "Rahul Sharma",
    hospitalName: "City General Hospital",
    bloodGroup: "O-",
    unitsNeeded: 4,
    unitsFulfilled: 1,
    urgency: "critical",
    city: "New York",
    contactNumber: "+1 (555) 201-1234",
    postedAt: "12 min ago",
    status: "active",
  },
  {
    id: "2",
    patientName: "Maria Santos",
    hospitalName: "St. Mary's Medical Center",
    bloodGroup: "AB+",
    unitsNeeded: 2,
    unitsFulfilled: 0,
    urgency: "critical",
    city: "Los Angeles",
    contactNumber: "+1 (555) 302-5678",
    postedAt: "28 min ago",
    status: "active",
  },
  {
    id: "3",
    patientName: "David Kim",
    hospitalName: "Metro Health Hospital",
    bloodGroup: "A+",
    unitsNeeded: 3,
    unitsFulfilled: 2,
    urgency: "urgent",
    city: "Chicago",
    contactNumber: "+1 (555) 403-9012",
    postedAt: "1 hour ago",
    status: "partially_fulfilled",
  },
  {
    id: "4",
    patientName: "Emily Clark",
    hospitalName: "Sunrise Medical Center",
    bloodGroup: "B-",
    unitsNeeded: 2,
    unitsFulfilled: 0,
    urgency: "urgent",
    city: "Houston",
    contactNumber: "+1 (555) 504-3456",
    postedAt: "2 hours ago",
    status: "active",
  },
  {
    id: "5",
    patientName: "James Wilson",
    hospitalName: "Community Hospital",
    bloodGroup: "O+",
    unitsNeeded: 5,
    unitsFulfilled: 3,
    urgency: "normal",
    city: "San Francisco",
    contactNumber: "+1 (555) 605-7890",
    postedAt: "3 hours ago",
    status: "partially_fulfilled",
  },
  {
    id: "6",
    patientName: "Sofia Rodriguez",
    hospitalName: "Downtown Medical",
    bloodGroup: "A-",
    unitsNeeded: 1,
    unitsFulfilled: 0,
    urgency: "critical",
    city: "New York",
    contactNumber: "+1 (555) 706-2345",
    postedAt: "45 min ago",
    status: "active",
  },
  {
    id: "7",
    patientName: "Michael Brown",
    hospitalName: "Valley Hospital",
    bloodGroup: "B+",
    unitsNeeded: 3,
    unitsFulfilled: 3,
    urgency: "normal",
    city: "Chicago",
    contactNumber: "+1 (555) 807-6789",
    postedAt: "5 hours ago",
    status: "fulfilled",
  },
  {
    id: "8",
    patientName: "Linda Martinez",
    hospitalName: "Memorial Hospital",
    bloodGroup: "AB-",
    unitsNeeded: 2,
    unitsFulfilled: 0,
    urgency: "urgent",
    city: "Los Angeles",
    contactNumber: "+1 (555) 908-0123",
    postedAt: "1.5 hours ago",
    status: "active",
  },
]

const bloodGroups = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
const cities = ["All", "New York", "Los Angeles", "Chicago", "Houston", "San Francisco"]
const urgencyOptions = ["All", "Critical", "Urgent", "Normal"]

export function EmergencyRequestsList() {
  const [bloodFilter, setBloodFilter] = useState("All")
  const [cityFilter, setCityFilter] = useState("All")
  const [urgencyFilter, setUrgencyFilter] = useState("All")

  const filteredRequests = useMemo(() => {
    return requests
      .filter((req) => {
        const matchesBlood = bloodFilter === "All" || req.bloodGroup === bloodFilter
        const matchesCity = cityFilter === "All" || req.city === cityFilter
        const matchesUrgency =
          urgencyFilter === "All" || req.urgency === urgencyFilter.toLowerCase()
        return matchesBlood && matchesCity && matchesUrgency
      })
      .sort((a, b) => {
        const urgencyOrder = { critical: 0, urgent: 1, normal: 2 }
        return urgencyOrder[a.urgency] - urgencyOrder[b.urgency]
      })
  }, [bloodFilter, cityFilter, urgencyFilter])

  const activeCount = filteredRequests.filter((r) => r.status !== "fulfilled").length
  const criticalCount = filteredRequests.filter((r) => r.urgency === "critical").length

  function resetFilters() {
    setBloodFilter("All")
    setCityFilter("All")
    setUrgencyFilter("All")
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Quick stats bar */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <HeartPulse className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground font-mono">{activeCount}</p>
            <p className="text-xs text-muted-foreground">Active Requests</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border-2 border-primary/30 bg-primary/5 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15">
            <AlertTriangle className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold text-primary font-mono">{criticalCount}</p>
            <p className="text-xs text-muted-foreground">Critical Requests</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
            <Droplet className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground font-mono">
              {requests.filter((r) => r.status === "fulfilled").length}
            </p>
            <p className="text-xs text-muted-foreground">Recently Fulfilled</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-border">
        <CardContent className="p-4 md:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Filter className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Filter Requests</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-muted-foreground">Blood Group</Label>
              <Select value={bloodFilter} onValueChange={setBloodFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {bloodGroups.map((bg) => (
                    <SelectItem key={bg} value={bg}>
                      {bg === "All" ? "All Blood Groups" : bg}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-muted-foreground">City</Label>
              <Select value={cityFilter} onValueChange={setCityFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c === "All" ? "All Cities" : c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-muted-foreground">Urgency</Label>
              <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {urgencyOptions.map((u) => (
                    <SelectItem key={u} value={u}>
                      {u === "All" ? "All Levels" : u}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button variant="outline" onClick={resetFilters} className="w-full gap-1.5">
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {filteredRequests.length === 0 ? (
        <Card className="border-border">
          <CardContent className="flex flex-col items-center gap-3 py-16">
            <HeartPulse className="h-10 w-10 text-muted-foreground/40" />
            <p className="text-lg font-medium text-foreground">No matching requests</p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your filters to see more results
            </p>
            <Button variant="outline" onClick={resetFilters} className="mt-2 gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredRequests.map((req) => (
            <EmergencyRequestCard key={req.id} request={req} />
          ))}
        </div>
      )}
    </div>
  )
}

function UrgencyBadge({ urgency }: { urgency: "normal" | "urgent" | "critical" }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1 text-xs font-semibold uppercase tracking-wide",
        urgency === "critical" &&
          "border-primary/40 bg-primary/10 text-primary animate-pulse",
        urgency === "urgent" &&
          "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400",
        urgency === "normal" &&
          "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
      )}
    >
      {urgency === "critical" && <AlertTriangle className="h-3 w-3" />}
      {urgency}
    </Badge>
  )
}

function EmergencyRequestCard({ request }: { request: BloodRequest }) {
  const isFulfilled = request.status === "fulfilled"
  const progress = Math.round((request.unitsFulfilled / request.unitsNeeded) * 100)

  return (
    <Card
      className={cn(
        "group relative overflow-hidden border-border transition-all hover:shadow-md",
        request.urgency === "critical" && !isFulfilled &&
          "border-primary/40 shadow-sm shadow-primary/5",
        isFulfilled && "opacity-70"
      )}
    >
      {request.urgency === "critical" && !isFulfilled && (
        <div className="absolute left-0 top-0 h-full w-1 bg-primary" />
      )}
      {request.urgency === "urgent" && !isFulfilled && (
        <div className="absolute left-0 top-0 h-full w-1 bg-amber-500" />
      )}

      <CardContent className="flex flex-col gap-4 p-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground">{request.patientName}</h3>
              {isFulfilled && (
                <Badge variant="secondary" className="text-[10px]">Fulfilled</Badge>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Building2 className="h-3 w-3" />
              {request.hospitalName}
            </div>
          </div>
          <UrgencyBadge urgency={request.urgency} />
        </div>

        {/* Blood group and units */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/5">
              <span className="text-sm font-bold text-primary font-mono">
                {request.bloodGroup}
              </span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Blood Group</p>
              <p className="text-sm font-medium text-foreground">{request.bloodGroup}</p>
            </div>
          </div>
          <div className="h-8 w-px bg-border" />
          <div>
            <p className="text-xs text-muted-foreground">Units</p>
            <p className="text-sm font-medium text-foreground">
              {request.unitsFulfilled}/{request.unitsNeeded} fulfilled
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex flex-col gap-1.5">
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                progress === 100
                  ? "bg-emerald-500"
                  : request.urgency === "critical"
                    ? "bg-primary"
                    : "bg-amber-500"
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground">{progress}% fulfilled</p>
        </div>

        {/* Location and time */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {request.city}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {request.postedAt}
          </div>
        </div>

        {/* Actions */}
        {!isFulfilled && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            <Button size="sm" className="gap-1.5">
              <Hand className="h-3.5 w-3.5" />
              I Can Donate
            </Button>
            <Button size="sm" variant="outline" className="gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              Contact Hospital
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
