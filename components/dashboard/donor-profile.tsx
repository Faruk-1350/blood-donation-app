import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Droplet, MapPin, Phone, Mail, Calendar } from "lucide-react"

export function DonorProfile() {
  return (
    <Card className="border-border">
      <CardHeader className="flex flex-col items-center gap-4 pb-4 pt-8">
        <div className="relative">
          <Avatar className="h-20 w-20 border-4 border-primary/10">
            <AvatarFallback className="bg-primary/10 text-xl font-bold text-primary">
              JD
            </AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary text-xs font-bold text-primary-foreground">
            O+
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-lg font-bold text-foreground">John Doe</h2>
          <p className="text-sm text-muted-foreground">Donor ID: #BD-2024-0847</p>
        </div>
        <Badge className="bg-primary/10 text-primary hover:bg-primary/15">
          <Droplet className="mr-1 h-3 w-3" />
          Blood Group: O+
        </Badge>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 px-6 pb-6">
        <Separator />
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">New York, USA</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">+1 (555) 123-4567</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">john.doe@example.com</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Member since Jan 2024</span>
          </div>
        </div>

        <Separator />

        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs font-medium text-muted-foreground">Availability</p>
          <div className="mt-1 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm font-medium text-foreground">Available for Donation</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
