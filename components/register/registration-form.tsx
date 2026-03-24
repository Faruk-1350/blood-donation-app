"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  User,
  Calendar,
  Droplet,
  Phone,
  Mail,
  MapPin,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react"

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]

export function RegistrationForm() {
  const router = useRouter()
  const [isAvailable, setIsAvailable] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      router.push("/dashboard")
    }, 1500)
  }

  if (submitted) {
    return (
      <Card className="border-border">
        <CardContent className="flex flex-col items-center gap-4 py-16">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle2 className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground font-mono">
            Registration Successful!
          </h2>
          <p className="text-center text-muted-foreground">
            Thank you for registering as a blood donor. Redirecting to your dashboard...
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border">
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-6 p-6 md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="fullName" className="flex items-center gap-1.5 text-sm font-medium">
                <User className="h-3.5 w-3.5 text-muted-foreground" />
                Full Name
              </Label>
              <Input
                id="fullName"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="age" className="flex items-center gap-1.5 text-sm font-medium">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                Age
              </Label>
              <Input
                id="age"
                type="number"
                placeholder="25"
                min={18}
                max={65}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="bloodGroup" className="flex items-center gap-1.5 text-sm font-medium">
                <Droplet className="h-3.5 w-3.5 text-muted-foreground" />
                Blood Group
              </Label>
              <Select required>
                <SelectTrigger id="bloodGroup">
                  <SelectValue placeholder="Select blood group" />
                </SelectTrigger>
                <SelectContent>
                  {bloodGroups.map((bg) => (
                    <SelectItem key={bg} value={bg}>
                      {bg}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="phone" className="flex items-center gap-1.5 text-sm font-medium">
                <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email" className="flex items-center gap-1.5 text-sm font-medium">
                <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="city" className="flex items-center gap-1.5 text-sm font-medium">
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                City
              </Label>
              <Input
                id="city"
                placeholder="New York"
                required
              />
            </div>
          </div>

          <Separator />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="lastDonation"
                className="flex items-center gap-1.5 text-sm font-medium"
              >
                <CalendarCheck className="h-3.5 w-3.5 text-muted-foreground" />
                Last Donation Date
              </Label>
              <Input
                id="lastDonation"
                type="date"
              />
            </div>

            <div className="flex flex-col gap-3">
              <Label className="flex items-center gap-1.5 text-sm font-medium">
                Availability Status
              </Label>
              <div className="flex items-center gap-3">
                <Switch
                  checked={isAvailable}
                  onCheckedChange={setIsAvailable}
                  id="availability"
                />
                <Label htmlFor="availability" className="cursor-pointer text-sm">
                  {isAvailable ? (
                    <span className="font-medium text-primary">Available</span>
                  ) : (
                    <span className="text-muted-foreground">Not Available</span>
                  )}
                </Label>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 border-t border-border bg-muted/30 px-6 py-4 md:flex-row md:justify-between md:px-8">
          <p className="text-xs text-muted-foreground">
            By registering, you agree to our privacy policy and terms of service.
          </p>
          <Button type="submit" className="w-full gap-2 md:w-auto">
            <Droplet className="h-4 w-4" />
            Register as Donor
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
