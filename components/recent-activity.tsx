import { Card } from "@/components/ui/card"
import { FileText, Users, Award, TrendingUp } from "lucide-react"

const activities = [
  {
    icon: FileText,
    title: "Q4 DEI Survey Completed",
    description: "248 responses collected",
    time: "2 hours ago",
  },
  {
    icon: Users,
    title: "New Mentorship Program Launched",
    description: "52 participants enrolled",
    time: "1 day ago",
  },
  {
    icon: Award,
    title: "Diversity Goal Achieved",
    description: "Engineering team reached 40% target",
    time: "3 days ago",
  },
  {
    icon: TrendingUp,
    title: "Inclusion Score Improved",
    description: "Up 5 points from last quarter",
    time: "1 week ago",
  },
]

export function RecentActivity() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <div key={index} className="flex items-start gap-3">
              <div className="p-2 bg-secondary rounded-lg">
                <Icon className="h-4 w-4 text-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium mb-0.5">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
