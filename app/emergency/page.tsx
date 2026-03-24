import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { EmergencyRequestsList } from "@/components/emergency/emergency-requests-list"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Plus } from "lucide-react"
import Link from "next/link"

export default function EmergencyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-background py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-3">
              <Badge variant="secondary" className="w-fit gap-1.5 px-3 py-1 text-xs font-medium">
                <AlertTriangle className="h-3.5 w-3.5 text-primary" />
                Live Emergency Feed
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight text-foreground font-mono">
                Emergency Blood Requests
              </h1>
              <p className="text-muted-foreground">
                Active blood requests from hospitals and patients in need. Respond now to save a life.
              </p>
            </div>
            <Button asChild className="gap-2 shrink-0">
              <Link href="/request">
                <Plus className="h-4 w-4" />
                New Request
              </Link>
            </Button>
          </div>

          <EmergencyRequestsList />
        </div>
      </main>
      <Footer />
    </div>
  )
}
