"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Search,
  MoreHorizontal,
  CheckCircle2,
  Ban,
  Trash2,
  Users,
  UserCheck,
  UserX,
  Clock,
} from "lucide-react"
import { cn } from "@/lib/utils"

type DonorStatus = "Active" | "Pending" | "Suspended"

interface Donor {
  id: string
  name: string
  bloodGroup: string
  city: string
  lastDonation: string
  status: DonorStatus
  phone: string
  email: string
  totalDonations: number
}

const initialDonors: Donor[] = [
  { id: "D-001", name: "John Smith", bloodGroup: "O+", city: "New York", lastDonation: "Jan 15, 2026", status: "Active", phone: "+1 234-567-8901", email: "john@email.com", totalDonations: 8 },
  { id: "D-002", name: "Maria Santos", bloodGroup: "A-", city: "Los Angeles", lastDonation: "Feb 10, 2026", status: "Active", phone: "+1 234-567-8902", email: "maria@email.com", totalDonations: 5 },
  { id: "D-003", name: "Robert Lee", bloodGroup: "B+", city: "Chicago", lastDonation: "Dec 05, 2025", status: "Pending", phone: "+1 234-567-8903", email: "robert@email.com", totalDonations: 0 },
  { id: "D-004", name: "Emily Chen", bloodGroup: "AB+", city: "Houston", lastDonation: "Nov 20, 2025", status: "Active", phone: "+1 234-567-8904", email: "emily@email.com", totalDonations: 12 },
  { id: "D-005", name: "James Okoro", bloodGroup: "O-", city: "San Francisco", lastDonation: "Mar 01, 2026", status: "Active", phone: "+1 234-567-8905", email: "james@email.com", totalDonations: 3 },
  { id: "D-006", name: "Sarah Kim", bloodGroup: "A+", city: "New York", lastDonation: "Oct 18, 2025", status: "Suspended", phone: "+1 234-567-8906", email: "sarah@email.com", totalDonations: 6 },
  { id: "D-007", name: "David Torres", bloodGroup: "B-", city: "Miami", lastDonation: "Jan 30, 2026", status: "Active", phone: "+1 234-567-8907", email: "david@email.com", totalDonations: 2 },
  { id: "D-008", name: "Anna Taylor", bloodGroup: "O+", city: "Dallas", lastDonation: "Sep 12, 2025", status: "Pending", phone: "+1 234-567-8908", email: "anna@email.com", totalDonations: 0 },
  { id: "D-009", name: "Kevin Patel", bloodGroup: "A+", city: "Boston", lastDonation: "Feb 28, 2026", status: "Active", phone: "+1 234-567-8909", email: "kevin@email.com", totalDonations: 15 },
  { id: "D-010", name: "Jessica Moore", bloodGroup: "AB-", city: "Seattle", lastDonation: "Dec 22, 2025", status: "Active", phone: "+1 234-567-8910", email: "jessica@email.com", totalDonations: 4 },
]

function getStatusStyle(status: DonorStatus) {
  switch (status) {
    case "Active":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"
    case "Pending":
      return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300"
    case "Suspended":
      return "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
  }
}

const summaryStats = [
  { label: "Total Donors", value: "2,847", icon: Users },
  { label: "Active", value: "2,341", icon: UserCheck },
  { label: "Pending Approval", value: "128", icon: Clock },
  { label: "Suspended", value: "378", icon: UserX },
]

export function DonorManagement() {
  const [donors, setDonors] = useState<Donor[]>(initialDonors)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [bloodFilter, setBloodFilter] = useState("all")
  const [dialogState, setDialogState] = useState<{
    open: boolean
    action: "approve" | "suspend" | "delete" | null
    donor: Donor | null
  }>({ open: false, action: null, donor: null })

  const filtered = donors.filter((d) => {
    const matchStatus = statusFilter === "all" || d.status === statusFilter
    const matchBlood = bloodFilter === "all" || d.bloodGroup === bloodFilter
    const matchSearch =
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchStatus && matchBlood && matchSearch
  })

  function handleAction() {
    if (!dialogState.donor || !dialogState.action) return

    if (dialogState.action === "delete") {
      setDonors((prev) => prev.filter((d) => d.id !== dialogState.donor!.id))
    } else if (dialogState.action === "approve") {
      setDonors((prev) =>
        prev.map((d) =>
          d.id === dialogState.donor!.id ? { ...d, status: "Active" as DonorStatus } : d
        )
      )
    } else if (dialogState.action === "suspend") {
      setDonors((prev) =>
        prev.map((d) =>
          d.id === dialogState.donor!.id ? { ...d, status: "Suspended" as DonorStatus } : d
        )
      )
    }
    setDialogState({ open: false, action: null, donor: null })
  }

  const dialogMessages = {
    approve: {
      title: "Approve Donor",
      description: `Are you sure you want to approve ${dialogState.donor?.name}? This will activate their donor status.`,
      confirm: "Approve",
    },
    suspend: {
      title: "Suspend Donor",
      description: `Are you sure you want to suspend ${dialogState.donor?.name}? They will not be visible in donor searches.`,
      confirm: "Suspend",
    },
    delete: {
      title: "Delete Donor",
      description: `Are you sure you want to permanently delete ${dialogState.donor?.name}? This action cannot be undone.`,
      confirm: "Delete",
    },
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryStats.map((stat) => (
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

      {/* Donor Table */}
      <Card className="border-border">
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <CardTitle className="text-base font-semibold">All Donors</CardTitle>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search name, city, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 sm:w-56"
              />
            </div>
            <Select value={bloodFilter} onValueChange={setBloodFilter}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue placeholder="Blood Group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Groups</SelectItem>
                {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((bg) => (
                  <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-36">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Donor</TableHead>
                <TableHead>Blood Group</TableHead>
                <TableHead className="hidden md:table-cell">City</TableHead>
                <TableHead className="hidden lg:table-cell">Last Donation</TableHead>
                <TableHead className="hidden lg:table-cell">Donations</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-12 text-center text-muted-foreground">
                    No donors found matching your criteria.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((donor) => (
                  <TableRow key={donor.id}>
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                          {donor.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{donor.name}</p>
                          <p className="text-xs text-muted-foreground">{donor.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-primary/30 bg-primary/5 font-mono text-xs font-bold text-primary">
                        {donor.bloodGroup}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">
                      {donor.city}
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground lg:table-cell">
                      {donor.lastDonation}
                    </TableCell>
                    <TableCell className="hidden font-mono text-foreground lg:table-cell">
                      {donor.totalDonations}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn("text-xs", getStatusStyle(donor.status))}>
                        {donor.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open actions for {donor.name}</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {(donor.status === "Pending" || donor.status === "Suspended") && (
                            <DropdownMenuItem
                              onClick={() =>
                                setDialogState({ open: true, action: "approve", donor })
                              }
                              className="gap-2 text-emerald-600 dark:text-emerald-400"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Approve Donor
                            </DropdownMenuItem>
                          )}
                          {donor.status !== "Suspended" && (
                            <DropdownMenuItem
                              onClick={() =>
                                setDialogState({ open: true, action: "suspend", donor })
                              }
                              className="gap-2 text-amber-600 dark:text-amber-400"
                            >
                              <Ban className="h-4 w-4" />
                              Suspend Donor
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() =>
                              setDialogState({ open: true, action: "delete", donor })
                            }
                            className="gap-2 text-red-600 dark:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                            Delete Donor
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <Dialog
        open={dialogState.open}
        onOpenChange={(open) => {
          if (!open) setDialogState({ open: false, action: null, donor: null })
        }}
      >
        {dialogState.action && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{dialogMessages[dialogState.action].title}</DialogTitle>
              <DialogDescription>
                {dialogMessages[dialogState.action].description}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                variant="outline"
                onClick={() => setDialogState({ open: false, action: null, donor: null })}
              >
                Cancel
              </Button>
              <Button
                variant={dialogState.action === "delete" ? "destructive" : "default"}
                onClick={handleAction}
              >
                {dialogMessages[dialogState.action].confirm}
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
