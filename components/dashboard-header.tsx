import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Bell, Settings, User } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-bold">
              DEI Platform
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                Dashboard
              </Link>
              <Link href="/surveys" className="text-sm font-medium hover:text-primary transition-colors">
                Surveys
              </Link>
              <Link href="/analytics" className="text-sm font-medium hover:text-primary transition-colors">
                Analytics
              </Link>
              <Link href="/reports" className="text-sm font-medium hover:text-primary transition-colors">
                Reports
              </Link>
              <Link href="/goals" className="text-sm font-medium hover:text-primary transition-colors">
                Goals
              </Link>
              <Link href="/team" className="text-sm font-medium hover:text-primary transition-colors">
                Team
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
