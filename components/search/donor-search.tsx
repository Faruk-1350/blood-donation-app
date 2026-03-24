"use client"

import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Droplet,
  MapPin,
  Phone,
  Search,
  Filter,
  RotateCcw,
  Users,
} from "lucide-react"

interface Donor {
  id: string
  name: string
  bloodGroup: string
  city: string
  phone: string
  available: boolean
  lastDonation: string
  totalDonations: number
}

const donors: Donor[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    bloodGroup: "A+",
    city: "New York",
    phone: "+1 (555) 201-1234",
    available: true,
    lastDonation: "2 months ago",
    totalDonations: 12,
  },
  {
    id: "2",
    name: "Michael Chen",
    bloodGroup: "O-",
    city: "Los Angeles",
    phone: "+1 (555) 302-5678",
    available: true,
    lastDonation: "3 months ago",
    totalDonations: 8,
  },
  {
    id: "3",
    name: "Emily Davis",
    bloodGroup: "B+",
    city: "Chicago",
    phone: "+1 (555) 403-9012",
    available: false,
    lastDonation: "1 month ago",
    totalDonations: 5,
  },
  {
    id: "4",
    name: "James Wilson",
    bloodGroup: "AB+",
    city: "Houston",
    phone: "+1 (555) 504-3456",
    available: true,
    lastDonation: "4 months ago",
    totalDonations: 15,
  },
  {
    id: "5",
    name: "Maria Garcia",
    bloodGroup: "O+",
    city: "New York",
    phone: "+1 (555) 605-7890",
    available: true,
    lastDonation: "2 months ago",
    totalDonations: 10,
  },
  {
    id: "6",
    name: "Robert Kim",
    bloodGroup: "A-",
    city: "San Francisco",
    phone: "+1 (555) 706-2345",
    available: true,
    lastDonation: "5 months ago",
    totalDonations: 3,
  },
  {
    id: "7",
    name: "Linda Martinez",
    bloodGroup: "B-",
    city: "Chicago",
    phone: "+1 (555) 807-6789",
    available: false,
    lastDonation: "1 week ago",
    totalDonations: 7,
  },
  {
    id: "8",
    name: "David Brown",
    bloodGroup: "O+",
    city: "Los Angeles",
    phone: "+1 (555) 908-0123",
    available: true,
    lastDonation: "3 months ago",
    totalDonations: 20,
  },
  {
    id: "9",
    name: "Amanda Lee",
    bloodGroup: "AB-",
    city: "Houston",
    phone: "+1 (555) 109-4567",
    available: true,
    lastDonation: "6 months ago",
    totalDonations: 4,
  },
]

const bloodGroups = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
const cities = ["All", "New York", "Los Angeles", "Chicago", "Houston", "San Francisco"]

export function DonorSearch() {
  const [bloodFilter, setBloodFilter] = useState("All")
  const [cityFilter, setCityFilter] = useState("All")
  const [availabilityFilter, setAvailabilityFilter] = useState("All")
  const [nameSearch, setNameSearch] = useState("")

  const filteredDonors = useMemo(() => {
    return donors.filter((donor) => {
      const matchesBlood =
        bloodFilter === "All" || donor.bloodGroup === bloodFilter
      const matchesCity = cityFilter === "All" || donor.city === cityFilter
      const matchesAvailability =
        availabilityFilter === "All" ||
        (availabilityFilter === "Available" && donor.available) ||
        (availabilityFilter === "Not Available" && !donor.available)
      const matchesName = donor.name
        .toLowerCase()
        .includes(nameSearch.toLowerCase())
      return matchesBlood && matchesCity && matchesAvailability && matchesName
    })
  }, [bloodFilter, cityFilter, availabilityFilter, nameSearch])

  function resetFilters() {
    setBloodFilter("All")
    setCityFilter("All")
    setAvailabilityFilter("All")
    setNameSearch("")
  }

  return (
    <div className="flex flex-col gap-6">
      <Card className="border-border">
        <CardContent className="p-4 md:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Filter className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Search Filters</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex flex-col gap-1.5 lg:col-span-1">
              <Label className="text-xs text-muted-foreground">Donor Name</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by name..."
                  value={nameSearch}
                  onChange={(e) => setNameSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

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
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city === "All" ? "All Cities" : city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-muted-foreground">Availability</Label>
              <Select
                value={availabilityFilter}
                onValueChange={setAvailabilityFilter}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Not Available">Not Available</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={resetFilters}
                className="w-full gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{filteredDonors.length}</span>{" "}
            donor{filteredDonors.length !== 1 ? "s" : ""} found
          </p>
        </div>
      </div>

      {filteredDonors.length === 0 ? (
        <Card className="border-border">
          <CardContent className="flex flex-col items-center gap-3 py-16">
            <Search className="h-10 w-10 text-muted-foreground/40" />
            <p className="text-lg font-medium text-foreground">No donors found</p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your filters to find available donors
            </p>
            <Button variant="outline" onClick={resetFilters} className="mt-2 gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDonors.map((donor) => (
            <DonorCard key={donor.id} donor={donor} />
          ))}
        </div>
      )}
    </div>
  )
}

function DonorCard({ donor }: { donor: Donor }) {
  const initials = donor.name
    .split(" ")
    .map((n) => n[0])
    .join("")

  return (
    <Card className="group border-border transition-all hover:border-primary/30 hover:shadow-md">
      <CardContent className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11 border border-border">
              <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-foreground">{donor.name}</h3>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {donor.city}
              </div>
            </div>
          </div>
          <Badge
            variant="outline"
            className="shrink-0 border-primary/30 bg-primary/5 font-mono text-sm font-bold text-primary"
          >
            {donor.bloodGroup}
          </Badge>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>
              <span className="font-medium text-foreground">{donor.totalDonations}</span> donations
            </span>
            <span>Last: {donor.lastDonation}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className={`h-2 w-2 rounded-full ${
                donor.available ? "bg-green-500" : "bg-muted-foreground/40"
              }`}
            />
            <span className={donor.available ? "text-green-700 dark:text-green-400" : ""}>
              {donor.available ? "Available" : "Unavailable"}
            </span>
          </div>
        </div>

        <Button
          variant={donor.available ? "default" : "outline"}
          size="sm"
          className="w-full gap-2"
          disabled={!donor.available}
        >
          <Phone className="h-3.5 w-3.5" />
          {donor.available ? "Contact Donor" : "Currently Unavailable"}
        </Button>
      </CardContent>
    </Card>
  )
}
