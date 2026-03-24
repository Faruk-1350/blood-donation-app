"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

type DonationStatus = "Completed" | "Pending" | "Cancelled"

interface Donation {
  id: string
  date: string
  hospital: string
  bloodGroup: string
  status: DonationStatus
  units: string
}

const donations: Donation[] = [
  {
    id: "DON-001",
    date: "Jan 15, 2026",
    hospital: "City General Hospital",
    bloodGroup: "O+",
    status: "Completed",
    units: "1 unit",
  },
  {
    id: "DON-002",
    date: "Nov 03, 2025",
    hospital: "St. Mary's Medical Center",
    bloodGroup: "O+",
    status: "Completed",
    units: "1 unit",
  },
  {
    id: "DON-003",
    date: "Aug 20, 2025",
    hospital: "Regional Blood Bank",
    bloodGroup: "O+",
    status: "Completed",
    units: "1 unit",
  },
  {
    id: "DON-004",
    date: "Jun 10, 2025",
    hospital: "City General Hospital",
    bloodGroup: "O+",
    status: "Completed",
    units: "1 unit",
  },
  {
    id: "DON-005",
    date: "Apr 01, 2025",
    hospital: "Memorial Hospital",
    bloodGroup: "O+",
    status: "Completed",
    units: "1 unit",
  },
  {
    id: "DON-006",
    date: "Jan 20, 2025",
    hospital: "St. Mary's Medical Center",
    bloodGroup: "O+",
    status: "Completed",
    units: "1 unit",
  },
  {
    id: "DON-007",
    date: "Oct 15, 2024",
    hospital: "Regional Blood Bank",
    bloodGroup: "O+",
    status: "Completed",
    units: "1 unit",
  },
  {
    id: "DON-008",
    date: "Mar 20, 2026",
    hospital: "City General Hospital",
    bloodGroup: "O+",
    status: "Pending",
    units: "1 unit",
  },
]

function getStatusColor(status: DonationStatus) {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300"
    case "Pending":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300"
    case "Cancelled":
      return "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300"
  }
}

export function DonationHistoryTable() {
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = donations.filter((d) => {
    const matchesStatus = statusFilter === "all" || d.status === statusFilter
    const matchesSearch =
      d.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  return (
    <Card className="border-border">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="text-base font-semibold">Donation Records</CardTitle>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by hospital or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 sm:w-64"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Hospital</TableHead>
                <TableHead>Blood Group</TableHead>
                <TableHead>Units</TableHead>
                <TableHead className="pr-6">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                    No donation records found.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((donation) => (
                  <TableRow key={donation.id}>
                    <TableCell className="pl-6 font-medium text-foreground">
                      {donation.id}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{donation.date}</TableCell>
                    <TableCell className="text-foreground">{donation.hospital}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-xs">
                        {donation.bloodGroup}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{donation.units}</TableCell>
                    <TableCell className="pr-6">
                      <Badge
                        variant="secondary"
                        className={getStatusColor(donation.status)}
                      >
                        {donation.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
      </CardContent>
    </Card>
  )
}
